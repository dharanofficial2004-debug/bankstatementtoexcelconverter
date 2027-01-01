import { NextRequest, NextResponse } from "next/server";
import { authenticate, getUsage } from "@/lib/authServer";
import { supabaseAdmin } from "@/lib/supabaseServer";
import { validAffitorClickId } from "@/lib/affitor-server";
import {
  LIFETIME_PRICE_USD,
  PER_CONVERSION_PRICE_USD,
  LIFETIME_OFFER_LIMIT,
  priceToSmallestUnit,
  calculatePaygPrice,
  currencyFromCountry,
} from "@/lib/pricing";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { plan, textPages, ocrPages } = body as {
      plan?: string;
      textPages?: number;
      ocrPages?: number;
    };

    const isPaygPages = plan === "payg_pages";
    if (!isPaygPages && plan !== "lifetime" && plan !== "per_conversion") {
      return NextResponse.json(
        { success: false, error: "Invalid plan. Use 'payg_pages'." },
        { status: 400 }
      );
    }

    if (!supabaseAdmin) {
      return NextResponse.json(
        { success: false, error: "Server configuration missing." },
        { status: 503 }
      );
    }

    const razorpayKeyId = process.env.RAZORPAY_KEY_ID;
    const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!razorpayKeyId || !razorpayKeySecret) {
      return NextResponse.json(
        { success: false, error: "Razorpay is not configured on the server." },
        { status: 503 }
      );
    }

    const auth = await authenticate(request);
    if (!auth.ok) {
      return NextResponse.json(
        { success: false, error: auth.response.status === 401 ? "Authentication required." : "Invalid session." },
        { status: auth.response.status || 401 }
      );
    }

    if (plan === "lifetime") {
      const usage = await getUsage(auth.ctx.userId);
      if (usage.plan === "monthly" || usage.plan === "monthly_pending") {
        return NextResponse.json(
          { success: false, error: "End your monthly subscription before purchasing Lifetime Access." },
          { status: 409 }
        );
      }
    }

    // ── Server-side geo-pricing & amount calculation ────────────────
    const country =
      request.headers.get("x-vercel-ip-country") ||
      request.headers.get("cf-ipcountry") ||
      "US";
    const paygCalc = isPaygPages
      ? calculatePaygPrice(textPages ?? 0, ocrPages ?? 0, currencyFromCountry(country))
      : null;

    const orderCurrency = paygCalc ? paygCalc.currency : "USD";
    const orderAmountMinor = paygCalc
      ? paygCalc.smallestUnit
      : priceToSmallestUnit(plan === "lifetime" ? LIFETIME_PRICE_USD : PER_CONVERSION_PRICE_USD);
    const orderPrice = paygCalc
      ? paygCalc.total
      : plan === "lifetime"
        ? LIFETIME_PRICE_USD
        : PER_CONVERSION_PRICE_USD;
    const filename = paygCalc
      ? `PAYG Credits (${paygCalc.textPages} text, ${paygCalc.ocrPages} OCR)`
      : plan === "lifetime"
        ? "Lifetime Access"
        : "Per Conversion Credit";
    const documentSize = paygCalc ? "PAYG Pages" : "Plan";
    const dbPlan = isPaygPages ? "per_conversion" : plan;

    // ── Lifetime sold-out check (legacy) ────────────────────────────
    if (plan === "lifetime") {
      const { count, error: countError } = await supabaseAdmin
        .from("payments")
        .select("id", { count: "exact", head: true })
        .eq("plan", "lifetime")
        .eq("payment_status", "paid");

      if (countError) {
        console.error("Failed to count lifetime purchases:", countError);
        return NextResponse.json(
          { success: false, error: "Failed to check offer availability." },
          { status: 500 }
        );
      }

      if (count !== null && count >= LIFETIME_OFFER_LIMIT) {
        return NextResponse.json(
          { success: false, error: "Lifetime offer sold out." },
          { status: 400 }
        );
      }
    }

    // ── Create Razorpay order ───────────────────────────────────────
    const razorpayAuth = Buffer.from(`${razorpayKeyId}:${razorpayKeySecret}`).toString("base64");
    const clickId = validAffitorClickId(request.cookies.get("affitor_click_id")?.value) || "";

    const notesPayload: Record<string, string | number> = {
      plan: isPaygPages ? "payg_pages" : String(plan),
      user_id: auth.ctx.userId,
      affitor_click_id: clickId,
      currency: orderCurrency,
    };
    if (paygCalc) {
      notesPayload.text_pages = paygCalc.textPages;
      notesPayload.ocr_pages = paygCalc.ocrPages;
    }

    const razorpayResponse = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${razorpayAuth}`,
      },
      body: JSON.stringify({
        amount: orderAmountMinor,
        currency: orderCurrency,
        receipt: `receipt_${Date.now()}_${auth.ctx.userId.slice(0, 8)}`,
        notes: notesPayload,
      }),
    });

    if (!razorpayResponse.ok) {
      const errText = await razorpayResponse.text();
      console.error("Razorpay order creation failed:", errText);
      return NextResponse.json(
        { success: false, error: "Failed to create payment order." },
        { status: 500 }
      );
    }

    const razorpayOrder = await razorpayResponse.json();

    // ── Insert payment record ───────────────────────────────────────
    const { data: paymentRecord, error: insertError } = await supabaseAdmin
      .from("payments")
      .insert({
        user_id: auth.ctx.userId,
        filename,
        pages: paygCalc ? paygCalc.textPages + paygCalc.ocrPages : 0,
        words: 0,
        characters: 0,
        size_score: 0,
        document_size: documentSize,
        price: orderPrice,
        currency: orderCurrency,
        payment_status: "created",
        razorpay_order_id: razorpayOrder.id,
        plan: dbPlan,
        affitor_click_id: clickId || null,
        razorpay_raw_notes: notesPayload,
      })
      .select("id")
      .single();

    if (insertError) {
      console.error("Failed to insert payment record:", insertError);
      return NextResponse.json(
        { success: false, error: "Failed to record payment." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      orderId: razorpayOrder.id,
      amount: orderAmountMinor,
      currency: orderCurrency,
      paymentRecordId: paymentRecord.id,
      plan: isPaygPages ? "payg_pages" : plan,
      price: orderPrice,
      priceUSD: orderCurrency === "USD" ? orderPrice : undefined,
      breakdown: paygCalc,
    });
  } catch (error) {
    console.error("Payment create-order error:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
