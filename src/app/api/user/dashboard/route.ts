import { NextRequest, NextResponse } from "next/server";
import { authenticate } from "@/lib/authServer";
import { supabaseAdmin } from "@/lib/supabaseServer";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const auth = await authenticate(request);
  if (!auth.ok) return auth.response;
  if (!supabaseAdmin) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const userId = auth.ctx.userId;

  try {
    const [{ data: usage }, { data: payments }] = await Promise.all([
      supabaseAdmin
        .from("user_usage")
        .select("conversions_used, plan, paid_credits, trial_consumed_at")
        .eq("user_id", userId)
        .maybeSingle(),
      supabaseAdmin
        .from("payments")
        .select("id, filename, pages, price, currency, payment_status, plan, created_at")
        .eq("user_id", userId)
        .eq("payment_status", "paid")
        .order("created_at", { ascending: false })
        .limit(30),
    ]);

    return NextResponse.json({
      success: true,
      email: auth.ctx.email || "",
      usage: {
        plan: usage?.plan || "free",
        paidCredits: Number(usage?.paid_credits) || 0,
        conversionsUsed: Number(usage?.conversions_used) || 0,
        trialConsumed: Boolean(usage?.trial_consumed_at),
      },
      payments: (payments || []).map((p) => ({
        id: p.id,
        description: p.filename || "PAYG Credits",
        pages: Number(p.pages) || 0,
        amount: Number(p.price) || 0,
        currency: p.currency || "USD",
        status: p.payment_status,
        plan: p.plan,
        createdAt: p.created_at,
      })),
    });
  } catch (err) {
    console.error("[user/dashboard] error:", err);
    return NextResponse.json({ error: "Failed to load dashboard." }, { status: 500 });
  }
}
