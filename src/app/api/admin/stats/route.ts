import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/authServer";
import { getAdminSession } from "@/lib/adminSession";
import { supabaseAdmin } from "@/lib/supabaseServer";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const cookieSession = await getAdminSession();
  if (!cookieSession) {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;
  }
  if (!supabaseAdmin) {
    return NextResponse.json({ error: "Supabase not configured." }, { status: 503 });
  }

  try {
    // ── 1. Auth users ────────────────────────────────────────────────────────
    const { data: usersData } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 });
    const authUsers = usersData?.users || [];

    // ── 2. user_usage ─────────────────────────────────────────────────────────
    const { data: usageData } = await supabaseAdmin
      .from("user_usage")
      .select("user_id, conversions_used, plan, profession, paid_credits, trial_consumed_at");

    // ── Signup country attribution (+ guest -> user link fallback) ───────────
    const { data: attributionData } = await supabaseAdmin
      .from("user_attribution")
      .select("user_id, acquisition_country, guest_session_id");

    // ── 3. gemini_attempts — real AI usage per job ────────────────────────────
    const { data: attemptData, error: attemptErr } = await supabaseAdmin
      .from("gemini_attempts")
      .select("job_id, owner_type, owner_id, input_tokens, output_tokens, total_tokens, estimated_cost_usd, started_at, ended_at, duration_ms, status, model")
      .in("status", ["succeeded", "invalid_json"])
      .order("started_at", { ascending: false })
      .limit(5000);
    if (attemptErr) {
      console.error("[admin/stats] gemini_attempts query failed:", attemptErr.code, attemptErr.message);
    } else {
      console.log("[admin/stats] loaded gemini_attempts:", attemptData?.length ?? 0);
    }

    // ── 4. conversion_jobs — real conversions ────────────────────────────────
    const { data: jobData, error: jobErr } = await supabaseAdmin
      .from("conversion_jobs")
      .select("id, owner_type, owner_id, user_id, guest_session_id, status, created_at, filename, extraction_kind, chunks_total")
      .order("created_at", { ascending: false })
      .limit(2000);
    if (jobErr) {
      console.error("[admin/stats] conversion_jobs query failed:", jobErr.code, jobErr.message);
    }

    // ── 5. payments ──────────────────────────────────────────────────────────
    const { data: paymentData } = await supabaseAdmin
      .from("payments")
      .select("user_id, plan, payment_status, price, currency, created_at, entitlements_applied_at")
      .eq("payment_status", "paid");

    // ── 6. guest_sessions — for guest AI usage attribution ───────────────────
    const { data: guestData } = await supabaseAdmin
      .from("guest_sessions")
      .select("id, linked_user_id, trial_used, created_at, country_code, city, region");

    // ── 7. analytics_events — funnel + geo + page views ──────────────────────
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60_000).toISOString();
    const { data: analyticsData } = await supabaseAdmin
      .from("analytics_events")
      .select("event_type, page, country_code, city, created_at, owner_type, metadata")
      .gte("created_at", sevenDaysAgo)
      .order("created_at", { ascending: false })
      .limit(10000);

    const usageMap: Record<string, { conversionsUsed: number; plan: string; profession: string | null; paidCredits: number; trialConsumed: boolean }> = {};
    for (const u of usageData || []) {
      usageMap[u.user_id] = {
        conversionsUsed: Number(u.conversions_used) || 0,
        plan: (u.plan as string) || "free",
        profession: (u.profession as string) || null,
        paidCredits: Number(u.paid_credits) || 0,
        trialConsumed: Boolean(u.trial_consumed_at),
      };
    }

    const countryByUser: Record<string, string | null> = {};
    const userByGuestAttribution: Record<string, string> = {};
    for (const attribution of attributionData || []) {
      countryByUser[attribution.user_id] = attribution.acquisition_country;
      if (attribution.guest_session_id) {
        userByGuestAttribution[attribution.guest_session_id as string] = attribution.user_id as string;
      }
    }

    // Guest lookup by id
    const guestMap: Record<string, {
      linkedUserId: string | null;
      trialUsed: boolean;
      country: string | null;
      city: string | null;
      region: string | null;
    }> = {};
    const locationByLinkedUser: Record<string, { country: string | null; city: string | null }> = {};
    for (const g of guestData || []) {
      const linkedUser = (g.linked_user_id as string | null) || userByGuestAttribution[g.id as string] || null;
      guestMap[g.id] = {
        linkedUserId: linkedUser,
        trialUsed: g.trial_used,
        country: g.country_code,
        city: g.city,
        region: g.region,
      };
      if (linkedUser && !locationByLinkedUser[linkedUser]) {
        locationByLinkedUser[linkedUser] = { country: g.country_code, city: g.city };
      }
    }
    // Build guest-session token usage directly by guest_session_id (even if never signed up)
    const aiByGuest: Record<string, { input: number; output: number; total: number; cost: number; calls: number }> = {};
    const jobsByGuest: Record<string, number> = {};
    const jobGuestMap: Record<string, string> = {};
    for (const j of jobData || []) {
      const gid = (j.guest_session_id as string | null) || (j.owner_type === "guest" ? (j.owner_id as string) : null);
      if (gid) {
        jobGuestMap[j.id] = gid;
        if (j.status === "ready") {
          jobsByGuest[gid] = (jobsByGuest[gid] || 0) + 1;
        }
      }
    }
    for (const a of attemptData || []) {
      const inp = Number(a.input_tokens) || 0;
      const out = Number(a.output_tokens) || 0;
      const tot = Number(a.total_tokens) || inp + out;
      const cost = Number(a.estimated_cost_usd) || 0;
      const gid =
        a.owner_type === "guest"
          ? (a.owner_id as string)
          : a.job_id && jobGuestMap[a.job_id as string]
            ? jobGuestMap[a.job_id as string]
            : null;
      if (gid) {
        if (!aiByGuest[gid]) aiByGuest[gid] = { input: 0, output: 0, total: 0, cost: 0, calls: 0 };
        aiByGuest[gid].input += inp;
        aiByGuest[gid].output += out;
        aiByGuest[gid].total += tot;
        aiByGuest[gid].cost += cost;
        aiByGuest[gid].calls += 1;
      }
    }

    const guestSessions = (guestData || [])
      .map(g => {
        const ai = aiByGuest[g.id as string] || { input: 0, output: 0, total: 0, cost: 0, calls: 0 };
        return {
          id: g.id,
          country: g.country_code,
          city: g.city,
          region: g.region,
          createdAt: g.created_at,
          trialUsed: Boolean(g.trial_used),
          linked: Boolean(g.linked_user_id || userByGuestAttribution[g.id as string]),
          conversions: jobsByGuest[g.id as string] || 0,
          inputTokens: ai.input,
          outputTokens: ai.output,
          totalTokens: ai.total,
          estimatedCostUsd: ai.cost,
          aiCalls: ai.calls,
        };
      })
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

    // Payments per user
    const paymentMap: Record<string, { totalPaid: number; plan: string; lastPayment: string }> = {};
    for (const p of paymentData || []) {
      if (!paymentMap[p.user_id]) {
        paymentMap[p.user_id] = { totalPaid: 0, plan: p.plan || "", lastPayment: p.created_at };
      }
      paymentMap[p.user_id].totalPaid += Number(p.price) || 0;
      if (p.plan === "lifetime") paymentMap[p.user_id].plan = "lifetime";
    }

    // Build job lookup for fallback user attribution
    const jobUserMap: Record<string, string> = {};
    for (const j of jobData || []) {
      if (j.user_id) jobUserMap[j.id] = j.user_id as string;
    }

    // Gemini usage aggregated per owner
    let globalInput = 0, globalOutput = 0, globalTotal = 0, globalCost = 0;
    const aiByOwner: Record<string, { input: number; output: number; total: number; cost: number; calls: number }> = {};

    for (const a of attemptData || []) {
      const inp = Number(a.input_tokens) || 0;
      const out = Number(a.output_tokens) || 0;
      const tot = Number(a.total_tokens) || inp + out;
      const cost = Number(a.estimated_cost_usd) || 0;
      globalInput += inp; globalOutput += out; globalTotal += tot; globalCost += cost;

      // Resolve owner: prefer user owner_id, then linked guest, then conversion_jobs.user_id
      let resolvedOwnerId = a.owner_id as string;
      if (a.owner_type === "guest") {
        const guest = guestMap[a.owner_id as string];
        if (guest?.linkedUserId) {
          resolvedOwnerId = guest.linkedUserId;
        } else if (a.job_id && jobUserMap[a.job_id as string]) {
          resolvedOwnerId = jobUserMap[a.job_id as string];
        }
      } else if (!resolvedOwnerId && a.job_id && jobUserMap[a.job_id as string]) {
        resolvedOwnerId = jobUserMap[a.job_id as string];
      }

      if (!aiByOwner[resolvedOwnerId]) aiByOwner[resolvedOwnerId] = { input: 0, output: 0, total: 0, cost: 0, calls: 0 };
      aiByOwner[resolvedOwnerId].input += inp;
      aiByOwner[resolvedOwnerId].output += out;
      aiByOwner[resolvedOwnerId].total += tot;
      aiByOwner[resolvedOwnerId].cost += cost;
      aiByOwner[resolvedOwnerId].calls += 1;
    }

    // Conversions per user (also credit guest jobs linked via guestMap / user_attribution)
    const jobsByUser: Record<string, number> = {};
    const successfulJobsCount = (jobData || []).filter(j => j.status === "ready").length;
    for (const j of jobData || []) {
      if (j.status !== "ready") continue;
      const uid =
        (j.user_id as string | null) ||
        (j.guest_session_id ? guestMap[j.guest_session_id as string]?.linkedUserId : null) ||
        (j.owner_type === "guest" ? guestMap[j.owner_id as string]?.linkedUserId : null);
      if (uid) {
        jobsByUser[uid] = (jobsByUser[uid] || 0) + 1;
      }
    }

    // Build user list
    const userList = authUsers.map((u, idx) => {
      const usage = usageMap[u.id] || { conversionsUsed: 0, plan: "free", profession: null, paidCredits: 0, trialConsumed: false };
      const ai = aiByOwner[u.id] || { input: 0, output: 0, total: 0, cost: 0, calls: 0 };
      const pay = paymentMap[u.id];
      const actualConversions = jobsByUser[u.id] || usage.conversionsUsed;
      return {
        sno: idx + 1,
        userId: u.id,
        email: u.email || "No Email",
        country: countryByUser[u.id] || locationByLinkedUser[u.id]?.country || null,
        createdAt: u.created_at,
        lastSignInAt: u.last_sign_in_at || null,
        conversionsUsed: actualConversions,
        plan: usage.plan,
        profession: usage.profession,
        paidCredits: usage.paidCredits,
        trialConsumed: usage.trialConsumed,
        hasPaid: !!pay,
        totalPaidAmount: pay?.totalPaid || 0,
        inputTokens: ai.input,
        outputTokens: ai.output,
        totalTokens: ai.total,
        estimatedCostUsd: ai.cost,
        aiCalls: ai.calls,
      };
    });

    // Gemini attempts for AI usage tab (last 100)
    const aiUsageLogs = (attemptData || []).slice(0, 100).map(a => {
      // Resolve email
      let email = "Guest";
      if (a.owner_type === "user") {
        const u = authUsers.find(x => x.id === a.owner_id);
        email = u?.email || a.owner_id as string;
      } else {
        const g = guestMap[a.owner_id as string];
        if (g?.linkedUserId) {
          const u = authUsers.find(x => x.id === g.linkedUserId);
          email = u?.email || "Guest (linked)";
        }
      }
      return {
        jobId: a.job_id,
        ownerType: a.owner_type,
        email,
        inputTokens: Number(a.input_tokens) || 0,
        outputTokens: Number(a.output_tokens) || 0,
        totalTokens: Number(a.total_tokens) || 0,
        estimatedCostUsd: Number(a.estimated_cost_usd) || 0,
        durationMs: Number(a.duration_ms) || 0,
        model: a.model || "gemini-2.5-flash-lite",
        startedAt: a.started_at,
        status: a.status,
      };
    });

    // Recent conversions
    const recentJobs = (jobData || []).slice(0, 50).map(j => {
      let email = "Guest";
      if (j.user_id) {
        const u = authUsers.find(x => x.id === j.user_id);
        email = u?.email || j.user_id;
      }
      const guest = j.guest_session_id
        ? guestMap[j.guest_session_id as string]
        : j.owner_type === "guest"
          ? guestMap[j.owner_id as string]
          : null;
      const linkedUserLocation = j.user_id ? locationByLinkedUser[j.user_id] : null;
      return {
        id: j.id,
        email,
        status: j.status,
        filename: j.filename,
        extractionKind: j.extraction_kind,
        createdAt: j.created_at,
        country: guest?.country || (j.user_id ? countryByUser[j.user_id] : null) || linkedUserLocation?.country || null,
        city: guest?.city || linkedUserLocation?.city || null,
      };
    });

    // ── Analytics funnel (last 7 days) ────────────────────────────────────────
    const events = analyticsData || [];
    const funnelCounts = {
      page_view: events.filter(e => e.event_type === "page_view").length,
      extract: events.filter(e => e.event_type === "extract").length,
      convert: events.filter(e => e.event_type === "convert").length,
      export: events.filter(e => e.event_type === "export").length,
      signup: events.filter(e => e.event_type === "signup").length,
    };

    // Top countries from analytics
    const countryMap: Record<string, number> = {};
    for (const e of events) {
      if (e.country_code) countryMap[e.country_code] = (countryMap[e.country_code] || 0) + 1;
    }
    const topCountries = Object.entries(countryMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([country, count]) => ({ country, count }));

    // Events per day (last 7 days)
    const dayMap: Record<string, number> = {};
    for (const e of events) {
      const day = e.created_at.slice(0, 10);
      dayMap[day] = (dayMap[day] || 0) + 1;
    }
    const eventsPerDay = Object.entries(dayMap)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, count]) => ({ date, count }));

    // Top CTA source pages & button slots (last 7 days)
    const ctaMap: Record<string, { page: string; ctaSlot: string; clicks: number }> = {};
    for (const e of events) {
      if (e.event_type !== "cta_click") continue;
      const page = (e.page as string) || "/";
      const meta = (e.metadata as { ctaSlot?: string } | null) || {};
      const ctaSlot = meta.ctaSlot || "unknown";
      const key = `${page}::${ctaSlot}`;
      if (!ctaMap[key]) ctaMap[key] = { page, ctaSlot, clicks: 0 };
      ctaMap[key].clicks += 1;
    }
    const topCtaPages = Object.values(ctaMap)
      .sort((a, b) => b.clicks - a.clicks)
      .slice(0, 25);

    return NextResponse.json({
      success: true,
      summary: {
        totalUsers: authUsers.length,
        totalConversions: successfulJobsCount,
        totalInputTokens: globalInput,
        totalOutputTokens: globalOutput,
        totalTokens: globalTotal,
        estimatedCostUsd: globalCost,
        paidUsers: Object.keys(paymentMap).length,
        freeUsers: authUsers.length - Object.keys(paymentMap).length,
      },
      users: userList,
      guestSessions,
      aiUsageLogs,
      recentJobs,
      analytics: {
        funnel: funnelCounts,
        topCountries,
        eventsPerDay,
        topCtaPages,
      },
    });
  } catch (err) {
    console.error("admin/stats error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
