export type PlanType = "free" | "lifetime" | "monthly" | "payg";
export type SupportedCurrency = "INR" | "USD";

// ── New Interactive PAYG Page Pricing (single source of truth) ────────────────
export interface PaygCurrencyConfig {
  currency: SupportedCurrency;
  symbol: string;
  textPageRate: number;   // Normal PDF (text) page
  ocrPageRate: number;    // Scanned / OCR page
  minPurchase: number;    // Minimum checkout amount
  maxTextPages: number;
  maxOcrPages: number;
}

export const PAYG_PRICING: Record<SupportedCurrency, PaygCurrencyConfig> = {
  USD: {
    currency: "USD",
    symbol: "$",
    textPageRate: 0.1,
    ocrPageRate: 0.25,
    minPurchase: 2,
    maxTextPages: 500,
    maxOcrPages: 200,
  },
  INR: {
    currency: "INR",
    symbol: "₹",
    textPageRate: 5,
    ocrPageRate: 10,
    minPurchase: 100,
    maxTextPages: 500,
    maxOcrPages: 200,
  },
};

export interface PaygPriceBreakdown {
  currency: SupportedCurrency;
  symbol: string;
  textPages: number;
  ocrPages: number;
  textPageRate: number;
  ocrPageRate: number;
  textSubtotal: number;
  ocrSubtotal: number;
  rawSubtotal: number;
  minPurchase: number;
  minApplied: boolean;
  minAdjustment: number;
  total: number;
  /** Razorpay smallest currency unit (paise for INR, cents for USD) */
  smallestUnit: number;
}

function roundMoney(amount: number, currency: SupportedCurrency): number {
  return currency === "INR" ? Math.round(amount) : Math.round(amount * 100) / 100;
}

export function currencyFromCountry(countryCode: string | null | undefined): SupportedCurrency {
  return countryCode?.trim().toUpperCase() === "IN" ? "INR" : "USD";
}

export function calculatePaygPrice(
  rawTextPages: number,
  rawOcrPages: number,
  currency: SupportedCurrency
): PaygPriceBreakdown {
  const cfg = PAYG_PRICING[currency];
  const textPages = Math.max(0, Math.min(cfg.maxTextPages, Math.floor(Number(rawTextPages) || 0)));
  const ocrPages = Math.max(0, Math.min(cfg.maxOcrPages, Math.floor(Number(rawOcrPages) || 0)));

  const textSubtotal = roundMoney(textPages * cfg.textPageRate, currency);
  const ocrSubtotal = roundMoney(ocrPages * cfg.ocrPageRate, currency);
  const rawSubtotal = roundMoney(textSubtotal + ocrSubtotal, currency);

  const minApplied = rawSubtotal < cfg.minPurchase;
  const total = minApplied ? cfg.minPurchase : rawSubtotal;
  const minAdjustment = minApplied ? roundMoney(cfg.minPurchase - rawSubtotal, currency) : 0;
  const smallestUnit = Math.round(total * 100);

  return {
    currency,
    symbol: cfg.symbol,
    textPages,
    ocrPages,
    textPageRate: cfg.textPageRate,
    ocrPageRate: cfg.ocrPageRate,
    textSubtotal,
    ocrSubtotal,
    rawSubtotal,
    minPurchase: cfg.minPurchase,
    minApplied,
    minAdjustment,
    total,
    smallestUnit,
  };
}

export function formatCurrencyAmount(amount: number, currency: SupportedCurrency): string {
  if (currency === "INR") {
    return `₹${Math.round(amount).toLocaleString("en-IN")}`;
  }
  return `$${amount.toLocaleString("en-US", {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatRate(amount: number, currency: SupportedCurrency): string {
  if (currency === "INR") return `₹${amount}`;
  return `$${amount.toFixed(2)}`;
}

// ── Legacy exports kept for backwards compatibility with existing DB/routes ───
export const LIFETIME_PRICE_USD = 109;
export const MONTHLY_PRICE_USD = 59;
export const MONTHLY_SUBSCRIPTION_TOTAL_CYCLES = 120;
export const PER_CONVERSION_PRICE_USD = 2;
export const LIFETIME_OFFER_LIMIT = 40;

export const PLAN_NAMES: Record<PlanType, string> = {
  free: "Free",
  lifetime: "Lifetime",
  monthly: "Monthly",
  payg: "Pay As You Go",
};

export function formatINR(amountINR: number): string {
  return `₹${amountINR.toLocaleString("en-IN")}`;
}

export function formatUSD(amountUSD: number): string {
  return `$${amountUSD.toLocaleString("en-US")}`;
}

export interface DocumentMetrics {
  pages: number;
  words: number;
  characters: number;
}

export interface PricingTier {
  minScore: number;
  maxScore: number;
  priceUSD: number;
}

export interface PricingResult {
  pageScore: number;
  wordScore: number;
  characterScore: number;
  sizeScore: number;
  documentSize: string;
  priceUSD: number;
}

export const PRICING_TABLE: PricingTier[] = [
  { minScore: 1, maxScore: 10, priceUSD: 2 },
  { minScore: 11, maxScore: 20, priceUSD: 3 },
  { minScore: 21, maxScore: 30, priceUSD: 4 },
  { minScore: 31, maxScore: 40, priceUSD: 5 },
  { minScore: 41, maxScore: 50, priceUSD: 6 },
  { minScore: 51, maxScore: 60, priceUSD: 7 },
  { minScore: 61, maxScore: 80, priceUSD: 9 },
  { minScore: 81, maxScore: Infinity, priceUSD: 12 },
];

export function calculateSizeScore(metrics: DocumentMetrics) {
  const pageScore = metrics.pages;
  const wordScore = Math.ceil(metrics.words / 300);
  const characterScore = Math.ceil(metrics.characters / 1500);
  const sizeScore = Math.max(pageScore, wordScore, characterScore);
  return { pageScore, wordScore, characterScore, sizeScore };
}

export function getDocumentSizeLabel(sizeScore: number): string {
  if (sizeScore <= 5) return "Small Document";
  if (sizeScore <= 15) return "Medium Document";
  if (sizeScore <= 30) return "Large Document";
  if (sizeScore <= 50) return "Very Large Document";
  return "Extra Large Document";
}

export function getPrice(metrics: DocumentMetrics): PricingResult {
  const scores = calculateSizeScore(metrics);
  const tier = PRICING_TABLE.find(
    (t) => scores.sizeScore >= t.minScore && scores.sizeScore <= t.maxScore
  );
  const priceUSD = tier ? tier.priceUSD : PRICING_TABLE[PRICING_TABLE.length - 1].priceUSD;
  const documentSize = getDocumentSizeLabel(scores.sizeScore);
  return { ...scores, documentSize, priceUSD };
}

export function priceToSmallestUnit(priceUSD: number): number {
  return Math.round(priceUSD * 100);
}
