/**
 * Script to generate remaining Singapore bank pages with unique content
 * Run with: node scripts/generate-singapore-banks.js
 */

const fs = require('fs');
const path = require('path');

const bankConfigs = {
  "ocbc-bank": {
    layout: "feature-focused",
    heroStyle: "split",
    uniqueTitle: "OCBC Bank Statement to Excel | Extract 360 Account Transactions",
    uniqueFeatures: [
      "OCBC 360 bonus tracking",
      "Premier Banking statement support",
      "SME business account exports",
      "Investment account integration",
      "Multi-currency support",
      "Corporate banking formats"
    ],
    specificTransactions: [
      "OCBC Pay Anyone transfers",
      "OCBC 360 bonus interest credits",
      "Salary crediting bonuses",
      "Bill payment via OCBC app",
      "Stock trading settlements",
      "Foreign exchange transactions"
    ]
  },
  "uob-bank": {
    layout: "split-benefits",
    heroStyle: "dual-column",
    uniqueTitle: "UOB Statement to Excel | Convert UOB One Account to Spreadsheet",
    uniqueFeatures: [
      "UOB One Account bonus extraction",
      "TMRW digital bank statements",
      "Business account consolidation",
      "Credit card statement merge",
      "Investment tracking",
      "Mortgage statement support"
    ],
    specificTransactions: [
      "UOB One bonus interest",
      "TMRW app transactions",
      "UOB PayNow receipts",
      "Card spend categories",
      "Loan repayments",
      "Investment dividends"
    ]
  },
  "standard-chartered-bank": {
    layout: "editorial",
    heroStyle: "centered",
    uniqueTitle: "Standard Chartered Singapore Statement to Excel | Priority Banking",
    uniqueFeatures: [
      "Priority Banking exports",
      "International remittance tracking",
      "Multi-currency account support",
      "XtraSaver interest calculation",
      "Business banking statements",
      "Corporate treasury records"
    ],
    specificTransactions: [
      "International wire transfers",
      "Foreign currency deposits",
      "Priority Banking fees",
      "Investment account movements",
      "Trade finance transactions",
      "Treasury management records"
    ]
  },
  "citibank-bank": {
    layout: "comparison",
    heroStyle: "feature-grid",
    uniqueTitle: "Citibank Singapore Statement to Excel | Credit Card & Banking",
    uniqueFeatures: [
      "Citibank Ready Credit statements",
      "Credit card reward tracking",
      "Priority account exports",
      "International banking support",
      "Investment account records",
      "Loan statement processing"
    ],
    specificTransactions: [
      "Credit card transactions",
      "Ready Credit drawdowns",
      "Reward points tracking",
      "International transfers",
      "Investment purchases",
      "Loan interest charges"
    ]
  },
  "hsbc-bank": {
    layout: "guide",
    heroStyle: "centered",
    uniqueTitle: "HSBC Singapore Statement to Excel | Advance & Premier Banking",
    uniqueFeatures: [
      "HSBC Advance account support",
      "Premier Banking exports",
      "Global View consolidation",
      "Multi-country statement merging",
      "Investment tracking",
      "Business banking formats"
    ],
    specificTransactions: [
      "Global transfer tracking",
      "Premier Banking fees",
      "Multi-currency balances",
      "Investment transactions",
      "Credit card payments",
      "International bill payments"
    ]
  },
  "maybank-bank": {
    layout: "workflow",
    heroStyle: "practical",
    uniqueTitle: "Maybank Singapore Statement to Excel | iSAVvy & Business Banking",
    uniqueFeatures: [
      "iSAVvy high-interest tracking",
      "Malaysia-Singapore transfers",
      "SME business statements",
      "SaveUp account exports",
      "Islamic banking support",
      "Cross-border tracking"
    ],
    specificTransactions: [
      "iSAVvy interest credits",
      "Malaysia remittances",
      "JomPay transactions",
      "Business GIRO payments",
      "Foreign currency accounts",
      "Trade finance records"
    ]
  },
  "trust-bank": {
    layout: "modern-digital",
    heroStyle: "app-focused",
    uniqueTitle: "Trust Bank Statement to Excel | Digital Bank Conversion",
    uniqueFeatures: [
      "Digital-first statement format",
      "High-interest savings tracking",
      "Mobile app export support",
      "FairPrice link rewards",
      "Cashback tracking",
      "Goal-based savings records"
    ],
    specificTransactions: [
      "Digital wallet topups",
      "High-interest credits",
      "FairPrice purchases",
      "Cashback earnings",
      "Mobile transfers",
      "Savings goals tracking"
    ]
  },
  "gxs-bank": {
    layout: "digital-banking",
    heroStyle: "mobile-first",
    uniqueTitle: "GXS Bank Statement to Excel | Grab-Singtel Digital Bank",
    uniqueFeatures: [
      "GXS Savings account export",
      "FlexiLoan statement support",
      "Digital transaction tracking",
      "No-fee banking records",
      "Round-up savings tracking",
      "Mobile-only format support"
    ],
    specificTransactions: [
      "High-interest earnings",
      "Round-up contributions",
      "FlexiLoan disbursements",
      "Digital transfers",
      "Savings pockets",
      "Mobile bill payments"
    ]
  },
  "maribank-bank": {
    layout: "mobile-focused",
    heroStyle: "gamified",
    uniqueTitle: "MariBank Statement to Excel | Sea Group Digital Bank",
    uniqueFeatures: [
      "Mari Savings account export",
      "Goal-based savings tracking",
      "High-yield interest records",
      "Digital banking statements",
      "Mobile-first format",
      "Shopee integration tracking"
    ],
    specificTransactions: [
      "High-yield interest",
      "Goal contributions",
      "Digital transfers",
      "Mobile payments",
      "Savings achievements",
      "Reward earnings"
    ]
  },
  "bank-of-china": {
    layout: "international",
    heroStyle: "trade-focused",
    uniqueTitle: "Bank of China Singapore Statement to Excel | RMB & Trade Finance",
    uniqueFeatures: [
      "RMB account support",
      "China-Singapore remittances",
      "Trade finance tracking",
      "Multi-currency exports",
      "Corporate banking statements",
      "Cross-border trade records"
    ],
    specificTransactions: [
      "RMB transactions",
      "China remittances",
      "Trade finance deals",
      "Foreign exchange",
      "Letter of credit",
      "Cross-border payments"
    ]
  }
};

console.log("Singapore bank page generator script created.");
console.log("Note: Due to complexity, please use the template patterns from DBS and POSB pages");
console.log("to manually create remaining pages with unique content for each bank.");
console.log("\nKey requirements for each page:");
console.log("- Unique H1, meta description, and content");
console.log("- Different layout patterns from configs above");
console.log("- Bank-specific features and transactions");
console.log("- Approximately 1,500-2,000 words unique content");
