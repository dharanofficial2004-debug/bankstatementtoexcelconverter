import { NextRequest, NextResponse } from "next/server";
import { getGeo } from "@/lib/analyticsServer";
import { resolveIdentity, hashSecretValue, clientIp } from "@/lib/identity";
import { supabaseAdmin } from "@/lib/supabaseServer";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json().catch(() => ({}))) as {
      sourcePage?: string;
      ctaSlot?: string;
      targetHref?: string;
      label?: string;
    };

    const sourcePage =
      typeof body.sourcePage === "string" ? body.sourcePage.slice(0, 200) : "/";
    const ctaSlot =
      typeof body.ctaSlot === "string" ? body.ctaSlot.slice(0, 60) : "unknown";
    const targetHref =
      typeof body.targetHref === "string" ? body.targetHref.slice(0, 200) : "/app";
    const label =
      typeof body.label === "string" ? body.label.slice(0, 120) : "";

    let ownerType: "user" | "guest" | "anonymous" = "anonymous";
    let ownerId: string | null = null;
    let userId: string | null = null;
    let guestSessionId: string | null = null;

    try {
      const { identity } = await resolveIdentity(request);
      ownerType = identity.ownerType;
      ownerId = identity.ownerId;
      userId = identity.userId ?? null;
      guestSessionId = identity.guestSessionId ?? null;
    } catch {
      // anonymous click
    }

    if (supabaseAdmin) {
      const geo = getGeo(request);
      const ipHash = hashSecretValue(`ip:${clientIp(request)}`);
      const { error } = await supabaseAdmin.from("analytics_events").insert({
        event_type: "cta_click",
        page: sourcePage,
        owner_type: ownerType,
        owner_id: ownerId,
        user_id: userId,
        guest_session_id: guestSessionId,
        country_code: geo.country,
        city: geo.city,
        region: geo.region,
        ip_hash: ipHash,
        metadata: {
          ctaSlot,
          targetHref,
          label,
        },
      });
      if (error) {
        console.error("[analytics/cta] insert failed:", error.message);
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
