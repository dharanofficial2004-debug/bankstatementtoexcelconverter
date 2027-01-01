import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import crypto from "crypto";
import { authenticate } from "@/lib/authServer";
import { supabaseAdmin } from "@/lib/supabaseServer";

export const dynamic = "force-dynamic";

const DEFAULT_SUPPORT_EMAIL = "support@bankstatementtoexcelconverter.com";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sendSupportEmail(opts: {
  ticketRef: string;
  name: string;
  email: string;
  category: string;
  subject: string;
  message: string;
  referenceId?: string;
}): Promise<{ sent: boolean; provider: string }> {
  const toEmail = process.env.SUPPORT_TO_EMAIL || DEFAULT_SUPPORT_EMAIL;
  const fromEmail = process.env.SMTP_FROM || process.env.SMTP_USER || toEmail;

  const emailSubject = `[${opts.ticketRef}] [${opts.category}] ${opts.subject}`;
  const textBody = [
    `Ticket Reference: ${opts.ticketRef}`,
    `From: ${opts.name} <${opts.email}>`,
    `Category: ${opts.category}`,
    opts.referenceId ? `Order / Job Ref: ${opts.referenceId}` : null,
    "",
    "Message:",
    opts.message,
  ]
    .filter(Boolean)
    .join("\n");

  const htmlBody = `
    <div style="font-family:system-ui,sans-serif;max-width:600px;color:#0f172a">
      <h2 style="margin:0 0 12px;color:#1d4ed8">New Support Ticket (${escapeHtml(opts.ticketRef)})</h2>
      <p style="margin:4px 0"><strong>From:</strong> ${escapeHtml(opts.name)} (${escapeHtml(opts.email)})</p>
      <p style="margin:4px 0"><strong>Category:</strong> ${escapeHtml(opts.category)}</p>
      ${opts.referenceId ? `<p style="margin:4px 0"><strong>Reference ID:</strong> ${escapeHtml(opts.referenceId)}</p>` : ""}
      <p style="margin:4px 0"><strong>Subject:</strong> ${escapeHtml(opts.subject)}</p>
      <hr style="margin:16px 0;border:none;border-top:1px solid #e2e8f0" />
      <p style="white-space:pre-wrap;line-height:1.6">${escapeHtml(opts.message)}</p>
    </div>
  `;

  // Standard SMTP via nodemailer (server-only)
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpPort = Number(process.env.SMTP_PORT || 465);

  if (smtpHost && smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });
    await transporter.sendMail({
      from: `"StatementToExcel Support" <${fromEmail}>`,
      to: toEmail,
      replyTo: `"${opts.name}" <${opts.email}>`,
      subject: emailSubject,
      text: textBody,
      html: htmlBody,
    });
    return { sent: true, provider: "smtp" };
  }

  console.warn("[support] SMTP credentials not configured. Ticket logged only:", opts.ticketRef);
  return { sent: false, provider: "none" };
}

export async function GET(request: NextRequest) {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json({ ok: true, tickets: [] });
    }

    const authHeader = request.headers.get("authorization");
    let userId: string | null = null;
    let userEmail: string | null = null;
    if (authHeader?.startsWith("Bearer ")) {
      const auth = await authenticate(request);
      if (auth.ok) {
        userId = auth.ctx.userId;
        userEmail = auth.ctx.email ?? null;
      }
    }

    const refParam = request.nextUrl.searchParams.get("ref")?.trim() || "";

    let query = supabaseAdmin
      .from("support_tickets")
      .select("id, ticket_ref, name, email, category, subject, message, reference_id, status, created_at")
      .order("created_at", { ascending: false })
      .limit(20);

    if (userId) {
      query = userEmail
        ? query.or(`user_id.eq.${userId},email.eq.${userEmail}`)
        : query.eq("user_id", userId);
    } else if (refParam) {
      query = query.eq("ticket_ref", refParam);
    } else {
      return NextResponse.json({ ok: true, tickets: [] });
    }

    const { data, error } = await query;
    if (error) {
      console.warn("[support] GET tickets skipped/failed:", error.message);
      return NextResponse.json({ ok: true, tickets: [] });
    }

    return NextResponse.json({ ok: true, tickets: data || [] });
  } catch (err) {
    console.error("[support] GET error:", err);
    return NextResponse.json({ ok: true, tickets: [] });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const category = typeof body.category === "string" ? body.category.trim() : "General";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const referenceId = typeof body.referenceId === "string" ? body.referenceId.trim() : "";

    if (!name || !email || !email.includes("@") || !subject || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in your name, valid email, subject, and message." },
        { status: 400 }
      );
    }

    if (message.length > 4000 || subject.length > 200) {
      return NextResponse.json(
        { ok: false, error: "Subject or message is too long." },
        { status: 400 }
      );
    }

    let userId: string | null = null;
    const authHeader = request.headers.get("authorization");
    if (authHeader?.startsWith("Bearer ")) {
      const auth = await authenticate(request);
      if (auth.ok) userId = auth.ctx.userId;
    }

    // Enforce one active open/in_progress ticket per user/email
    if (supabaseAdmin) {
      let existingQuery = supabaseAdmin
        .from("support_tickets")
        .select("id, ticket_ref, category, subject, message, status, created_at")
        .in("status", ["open", "in_progress"])
        .order("created_at", { ascending: false })
        .limit(1);

      existingQuery = userId
        ? existingQuery.or(`user_id.eq.${userId},email.eq.${email}`)
        : existingQuery.eq("email", email);

      const { data: existingOpen } = await existingQuery;
      if (existingOpen && existingOpen.length > 0) {
        return NextResponse.json(
          {
            ok: false,
            code: "ticket_already_open",
            error: `You already have an active ticket (${existingOpen[0].ticket_ref}). Our team will reply to your email before you can open another.`,
            existingTicket: existingOpen[0],
          },
          { status: 409 }
        );
      }
    }

    const ticketRef = `SUP-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

    let emailResult = { sent: false, provider: "none" };
    try {
      emailResult = await sendSupportEmail({
        ticketRef,
        name,
        email,
        category,
        subject,
        message,
        referenceId: referenceId || undefined,
      });
    } catch (mailErr) {
      console.error("[support] Email send failed:", mailErr);
    }

    // Persist in Supabase if table exists (non-blocking if migration hasn't been run yet)
    if (supabaseAdmin) {
      const { error: dbErr } = await supabaseAdmin.from("support_tickets").insert({
        ticket_ref: ticketRef,
        user_id: userId,
        name,
        email,
        category,
        subject,
        message,
        reference_id: referenceId || null,
        email_sent: emailResult.sent,
      });
      if (dbErr) {
        console.warn("[support] DB insert skipped/failed:", dbErr.message);
      }
    }

    return NextResponse.json({
      ok: true,
      ticketRef,
      emailSent: emailResult.sent,
    });
  } catch (err) {
    console.error("[support] error:", err);
    return NextResponse.json(
      { ok: false, error: "Could not submit your ticket. Please email support@bankstatementtoexcelconverter.com." },
      { status: 500 }
    );
  }
}
