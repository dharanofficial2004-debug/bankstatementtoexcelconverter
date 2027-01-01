import { NextRequest, NextResponse } from "next/server";
import { currencyFromCountry, PAYG_PRICING } from "@/lib/pricing";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const country =
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    "US";
  const currency = currencyFromCountry(country);

  return NextResponse.json({
    country: country.toUpperCase(),
    currency,
    rates: PAYG_PRICING[currency],
  });
}
