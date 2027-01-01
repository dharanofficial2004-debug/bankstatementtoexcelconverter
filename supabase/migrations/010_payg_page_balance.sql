-- ============================================================
-- Migration 010: Pay-As-You-Go page value balance (INR / USD)
-- Tracks upfront purchased page quantities and unused balance
-- so unused purchased value carries forward across conversions.
-- ============================================================

ALTER TABLE payments
  ADD COLUMN IF NOT EXISTS text_pages integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS ocr_pages integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS amount_minor integer;

ALTER TABLE user_usage
  ADD COLUMN IF NOT EXISTS page_balance_currency text CHECK (page_balance_currency IN ('INR', 'USD')),
  ADD COLUMN IF NOT EXISTS page_balance_minor integer NOT NULL DEFAULT 0;

COMMENT ON COLUMN user_usage.page_balance_minor IS
  'Unused upfront PAYG value stored in smallest currency unit (paise for INR, cents for USD). Never expires.';
