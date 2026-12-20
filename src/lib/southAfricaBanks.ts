export type SABankInfo = {
  name: string;
  fullName: string;
  website: string;
  appName: string;
  hotline: string;
  statementTypes: string[];
  accountTypes: string[];
  pdfAvailable: boolean;
  downloadNote: string;
  researchStatus: "verified" | "partial" | "insufficient";
  sourceUrls: string[];
};

export const southAfricaBanks: Record<string, SABankInfo> = {
  "standard-bank-statement-to-excel": {
    name: "Standard Bank",
    fullName: "Standard Bank of South Africa Limited",
    website: "https://www.standardbank.co.za",
    appName: "Standard Bank Mobile Banking App",
    hotline: "0860 123 000",
    statementTypes: [
      "Monthly eStatement (PDF)",
      "Stamped statement (branch only)",
      "Transaction history (online viewing)",
    ],
    accountTypes: [
      "Cheque account",
      "Savings account",
      "Credit card (separate workflow)",
      "Business banking (separate portal)",
    ],
    pdfAvailable: true,
    downloadNote:
      "eStatements are available free via the Standard Bank Mobile Banking App and Online Banking. Stamped statements require a branch visit and may incur a service fee. Credit card and business banking statements use separate portals not covered here. Menu paths may vary by app version — contact Standard Bank on 0860 123 000 if you cannot locate statements.",
    researchStatus: "partial",
    sourceUrls: [
      "https://www.standardbank.co.za/southafrica/personal/ways-to-bank/online-banking",
    ],
  },
  "fnb-bank-statement-to-excel": {
    name: "FNB",
    fullName: "FirstRand Bank Limited, trading as First National Bank (FNB)",
    website: "https://www.fnb.co.za",
    appName: "FNB App",
    hotline: "087 575 9404",
    statementTypes: [
      "Monthly eStatement (PDF)",
      "Transaction history (online viewing)",
      "Proof of payment (per transaction)",
    ],
    accountTypes: [
      "Cheque/current account",
      "Savings account",
      "Credit card (separate)",
      "Business banking (separate)",
    ],
    pdfAvailable: true,
    downloadNote:
      "eStatements are downloadable as PDF via the FNB App and FNB Online Banking. Historical statement availability — commonly cited as up to 24 months — has not been confirmed from official FNB documentation and may vary by account type. Contact FNB on 087 575 9404 to confirm your specific account's retention period.",
    researchStatus: "partial",
    sourceUrls: ["https://www.fnb.co.za/ways-to-bank"],
  },
  "absa-bank-statement-to-excel": {
    name: "Absa",
    fullName: "Absa Bank Limited",
    website: "https://www.absa.co.za",
    appName: "Absa Banking App",
    hotline: "0860 008 600",
    statementTypes: [
      "eStatement (PDF)",
      "Stamped statement (branch only)",
      "Transaction history (online viewing)",
    ],
    accountTypes: [
      "Cheque account",
      "Savings account",
      "Credit card (separate)",
      "Business banking (separate)",
    ],
    pdfAvailable: true,
    downloadNote:
      "eStatements are available free via the Absa Banking App and Absa Online Banking. Stamped statements are available from Absa branches at a service fee — the exact fee has not been confirmed from official documentation. Business banking uses a separate portal. Contact Absa on 0860 008 600 for stamped statement pricing.",
    researchStatus: "partial",
    sourceUrls: ["https://www.absa.co.za/ways-to-bank"],
  },
  "nedbank-statement-to-excel": {
    name: "Nedbank",
    fullName: "Nedbank Limited",
    website: "https://www.nedbank.co.za",
    appName: "Nedbank Money app",
    hotline: "0860 555 111",
    statementTypes: [
      "eStatement (PDF)",
      "Transaction history (online viewing)",
      "Proof of payment (per transaction)",
    ],
    accountTypes: [
      "Cheque account",
      "Savings account",
      "Credit card (separate)",
      "Business banking (separate)",
    ],
    pdfAvailable: true,
    downloadNote:
      "eStatements are available free via the Nedbank Money app and Nedbank Online Banking. The statement retention period — commonly cited as up to 12 months — has not been confirmed from official Nedbank documentation. Contact Nedbank on 0860 555 111 to confirm your account's statement history.",
    researchStatus: "partial",
    sourceUrls: [
      "https://www.nedbank.co.za/content/nedbank/desktop/gt/en/personal/ways-to-bank.html",
    ],
  },
  "capitec-bank-statement-to-excel": {
    name: "Capitec",
    fullName: "Capitec Bank Limited",
    website: "https://www.capitecbank.co.za",
    appName: "Capitec Bank App",
    hotline: "0860 10 20 43",
    statementTypes: [
      "PDF statement (via app or email)",
      "Transaction history (app viewing)",
      "Proof of payment (per transaction)",
    ],
    accountTypes: [
      "Global One account (combined savings and transactional — not a traditional cheque account)",
      "Credit facility (separate product — separate statement)",
    ],
    pdfAvailable: true,
    downloadNote:
      "Capitec's Global One account is a combined savings and transactional account — it is not a traditional cheque or current account. PDF statements are available via the Capitec Bank App or by email. The credit facility is a completely separate product with its own statement. Do not combine the two. Contact Capitec on 0860 10 20 43 for statement assistance.",
    researchStatus: "partial",
    sourceUrls: ["https://www.capitecbank.co.za/bank-with-us/app"],
  },
  "discovery-bank-statement-to-excel": {
    name: "Discovery Bank",
    fullName: "Discovery Bank Limited",
    website: "https://www.discovery.co.za/bank",
    appName: "Discovery Bank App",
    hotline: "0860 07 46 357",
    statementTypes: [
      "Monthly statement (PDF)",
      "Transaction history (app viewing)",
      "Credit card statement (separate)",
    ],
    accountTypes: [
      "Transaction account",
      "Save account (savings)",
      "Credit card (separate product)",
    ],
    pdfAvailable: true,
    downloadNote:
      "Discovery Bank is a fully digital bank. Monthly PDF statements are available via the Discovery Bank App. The Vitality rewards programme is integrated — rewards activity may appear in statements. Credit card and transaction account statements are separate. Contact Discovery Bank on 0860 07 46 357 for statement queries.",
    researchStatus: "partial",
    sourceUrls: ["https://www.discovery.co.za/bank/features"],
  },
  "investec-bank-statement-to-excel": {
    name: "Investec",
    fullName: "Investec Bank Limited",
    website: "https://www.investec.com/en_za",
    appName: "Investec App / Investec Online",
    hotline: "+27 11 286 7000",
    statementTypes: [
      "Account statement (PDF)",
      "Transaction history (online viewing)",
      "Notice of interest",
    ],
    accountTypes: [
      "Private Client cheque account",
      "Private Client savings / notice deposits",
      "Corporate/Business banking (separate portal — NOT covered here)",
    ],
    pdfAvailable: true,
    downloadNote:
      "This page covers Investec PRIVATE CLIENT banking only. Investec primarily serves high-net-worth private clients and corporate clients. Corporate and Business banking uses a completely separate platform and is not documented here. PDF statements for private clients are available via Investec Online and the Investec App. Contact Investec on +27 11 286 7000 for statement assistance.",
    researchStatus: "partial",
    sourceUrls: ["https://www.investec.com/en_za/banking/private-clients.html"],
  },
};

export const southAfricaBankSlugs = Object.keys(southAfricaBanks);
