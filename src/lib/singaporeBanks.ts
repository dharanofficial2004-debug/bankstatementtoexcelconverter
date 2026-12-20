export type SingaporeBankInfo = {
  name: string;
  fullName: string;
  type: string;
  founded: string;
  customers: string;
  color: string;
  statementFormats: string[];
  popularFor: string[];
  downloadInstructions: { title: string; steps: string[] }[];
  uniqueFeatures?: string[];
};

export const singaporeBanks: Record<string, SingaporeBankInfo> = {
  "dbs-bank": {
    name: "DBS Bank",
    fullName: "DBS Bank Ltd.",
    type: "Full Bank",
    founded: "1968",
    customers: "5 million+ in Singapore",
    color: "#D2232A",
    statementFormats: [
      "DBS digibank PDF",
      "DBS Business Banking Statement",
      "DBS PayLah! Wallet Statement",
      "DBS Treasures Statement",
    ],
    popularFor: [
      "DBS Multiplier account exports",
      "Business banking for SMEs",
      "DBS PayLah! transaction history",
      "Tax filing documentation",
    ],
    downloadInstructions: [
      {
        title: "DBS digibank (Online)",
        steps: [
          "Log in to digibank.dbs.com.sg",
          "Select your account from dashboard",
          "Click 'View e-Statement'",
          "Choose statement period and download PDF",
        ],
      },
      {
        title: "DBS digibank Mobile App",
        steps: [
          "Open DBS digibank app",
          "Tap on account",
          "Select 'View e-Statement'",
          "Download PDF for selected period",
        ],
      },
    ],
    uniqueFeatures: [
      "Singapore's largest bank by assets",
      "Supports both SGD and multi-currency accounts",
      "Common for GIRO and recurring payment tracking",
    ],
  },
  "posb-bank": {
    name: "POSB",
    fullName: "Post Office Savings Bank (DBS POSB)",
    type: "Retail Bank",
    founded: "1877",
    customers: "4 million+ accounts",
    color: "#E22A2D",
    statementFormats: [
      "POSB digibank PDF",
      "POSB Everyday Savings Statement",
      "POSB eMadness Statement",
      "POSB Cashback Bonus Statement",
    ],
    popularFor: [
      "POSB Everyday Savings account",
      "Student and youth account exports",
      "CPF investment tracking",
      "Bill payment history",
    ],
    downloadInstructions: [
      {
        title: "POSB digibank Online",
        steps: [
          "Log in to digibank.dbs.com.sg",
          "Select your POSB account",
          "Click 'View e-Statement'",
          "Download PDF statement",
        ],
      },
      {
        title: "POSB digibank Mobile",
        steps: [
          "Open digibank app (same as DBS)",
          "Select POSB account",
          "Tap 'View e-Statement'",
          "Download statement PDF",
        ],
      },
    ],
    uniqueFeatures: [
      "Singapore's oldest local bank (since 1877)",
      "Popular for everyday retail banking",
      "Owned by DBS, shares same digital platform",
    ],
  },
  "ocbc-bank": {
    name: "OCBC Bank",
    fullName: "Oversea-Chinese Banking Corporation Limited",
    type: "Full Bank",
    founded: "1932",
    customers: "12 million+ across ASEAN",
    color: "#D71920",
    statementFormats: [
      "OCBC Online Banking PDF",
      "OCBC 360 Account Statement",
      "OCBC Business Banking Statement",
      "OCBC Premier Banking Statement",
    ],
    popularFor: [
      "OCBC 360 Account exports",
      "Business transaction tracking",
      "Investment and savings account exports",
      "Mortgage statement downloads",
    ],
    downloadInstructions: [
      {
        title: "OCBC Internet Banking",
        steps: [
          "Log in to internet.ocbc.com",
          "Go to Accounts → Select account",
          "Click 'View Statement'",
          "Select period and download PDF",
        ],
      },
      {
        title: "OCBC Mobile Banking App",
        steps: [
          "Open OCBC Mobile Banking app",
          "Tap on account",
          "Select 'Statements'",
          "Download PDF for chosen month",
        ],
      },
    ],
    uniqueFeatures: [
      "Second largest bank in Southeast Asia",
      "Known for OCBC 360 bonus interest tracking",
      "Strong SME and business banking presence",
    ],
  },
  "uob-bank": {
    name: "UOB",
    fullName: "United Overseas Bank Limited",
    type: "Full Bank",
    founded: "1935",
    customers: "6 million+ in ASEAN",
    color: "#0C2074",
    statementFormats: [
      "UOB Personal Internet Banking PDF",
      "UOB One Account Statement",
      "UOB Business Internet Banking PDF",
      "UOB Preferred Banking Statement",
    ],
    popularFor: [
      "UOB One Account bonus tracking",
      "Credit card and debit consolidation",
      "SME business banking exports",
      "GIRO and bill payment records",
    ],
    downloadInstructions: [
      {
        title: "UOB Personal Internet Banking",
        steps: [
          "Log in to pib.uob.com.sg",
          "Navigate to 'Service Centre'",
          "Select 'View/Download Statement'",
          "Choose account and download PDF",
        ],
      },
      {
        title: "UOB Mighty Mobile App",
        steps: [
          "Open UOB Mighty app",
          "Select account from dashboard",
          "Tap 'Statements'",
          "Download PDF statement",
        ],
      },
    ],
    uniqueFeatures: [
      "Singapore's third largest local bank",
      "Popular among small business owners",
      "Known for UOB One bonus interest scheme",
    ],
  },
  "standard-chartered-bank": {
    name: "Standard Chartered",
    fullName: "Standard Chartered Bank (Singapore) Limited",
    type: "Foreign Bank",
    founded: "1859 (Global), Present in Singapore since 1859",
    customers: "1 million+ in Singapore",
    color: "#006450",
    statementFormats: [
      "SC Online Banking PDF",
      "SC Priority Banking Statement",
      "SC XtraSaver Statement",
      "SC Business Banking Statement",
    ],
    popularFor: [
      "International banking and remittances",
      "Priority Banking exports",
      "Business and corporate accounts",
      "Multi-currency account tracking",
    ],
    downloadInstructions: [
      {
        title: "Standard Chartered Online Banking",
        steps: [
          "Log in to www.sc.com/sg",
          "Select account from dashboard",
          "Click 'Statements'",
          "Download PDF for selected period",
        ],
      },
      {
        title: "SC Mobile App",
        steps: [
          "Open Standard Chartered Mobile app",
          "Tap on account",
          "Select 'Statements & Documents'",
          "Download PDF statement",
        ],
      },
    ],
    uniqueFeatures: [
      "Strong presence in Asia and Africa",
      "Popular for expat and international banking",
      "Extensive foreign exchange services",
    ],
  },
  "citibank-bank": {
    name: "Citibank Singapore",
    fullName: "Citibank Singapore Limited",
    type: "Foreign Bank",
    founded: "1902 (In Singapore)",
    customers: "500,000+ in Singapore",
    color: "#003B8E",
    statementFormats: [
      "Citibank Online Statement PDF",
      "Citi Priority Statement",
      "Citi Business Banking Statement",
      "Citi Credit Card Statement",
    ],
    popularFor: [
      "Citibank Ready Credit statements",
      "Citi Priority banking exports",
      "Credit card transaction tracking",
      "International account consolidation",
    ],
    downloadInstructions: [
      {
        title: "Citibank Online",
        steps: [
          "Log in to www.citibank.com.sg",
          "Select your account",
          "Click 'Statements'",
          "Choose period and download PDF",
        ],
      },
      {
        title: "Citi Mobile App",
        steps: [
          "Open Citi Mobile app",
          "Tap account",
          "Select 'View Statements'",
          "Download PDF",
        ],
      },
    ],
    uniqueFeatures: [
      "Long-standing presence in Singapore",
      "Known for credit card rewards tracking",
      "Popular among expatriates",
    ],
  },
  "hsbc-bank": {
    name: "HSBC Singapore",
    fullName: "The Hongkong and Shanghai Banking Corporation Limited",
    type: "Foreign Bank",
    founded: "1877 (In Singapore)",
    customers: "500,000+ in Singapore",
    color: "#DB0011",
    statementFormats: [
      "HSBC Online Banking PDF",
      "HSBC Advance Statement",
      "HSBC Premier Statement",
      "HSBC Business Banking Statement",
    ],
    popularFor: [
      "HSBC Advance account exports",
      "Global View multi-country statements",
      "Premier banking documentation",
      "International transfer tracking",
    ],
    downloadInstructions: [
      {
        title: "HSBC Online Banking",
        steps: [
          "Log in to www.hsbc.com.sg",
          "Navigate to 'Accounts'",
          "Select 'Statements & Documents'",
          "Download PDF for selected account",
        ],
      },
      {
        title: "HSBC Mobile Banking App",
        steps: [
          "Open HSBC Singapore app",
          "Select account",
          "Tap 'Statements'",
          "Download PDF statement",
        ],
      },
    ],
    uniqueFeatures: [
      "Global banking with Singapore presence",
      "Strong international banking capabilities",
      "Popular among internationally mobile professionals",
    ],
  },
  "maybank-bank": {
    name: "Maybank Singapore",
    fullName: "Malayan Banking Berhad",
    type: "Foreign Bank",
    founded: "1960 (Global), 1960 in Singapore",
    customers: "250,000+ in Singapore",
    color: "#F3C622",
    statementFormats: [
      "Maybank2u Online Statement",
      "Maybank SaveUp Account Statement",
      "Maybank Business Banking Statement",
      "Maybank iSAVvy Statement",
    ],
    popularFor: [
      "iSAVvy high-interest account exports",
      "Cross-border Malaysia-Singapore banking",
      "SME business banking",
      "Remittance tracking to Malaysia",
    ],
    downloadInstructions: [
      {
        title: "Maybank2u SG",
        steps: [
          "Log in to www.maybank2u.com.sg",
          "Select account",
          "Click 'View e-Statement'",
          "Download PDF statement",
        ],
      },
      {
        title: "Maybank SG Mobile App",
        steps: [
          "Open Maybank SG app",
          "Tap on account",
          "Select 'Statements'",
          "Download PDF",
        ],
      },
    ],
    uniqueFeatures: [
      "Largest bank in Malaysia with Singapore operations",
      "Popular for Singapore-Malaysia cross-border banking",
      "Known for competitive savings rates",
    ],
  },
  "trust-bank": {
    name: "Trust Bank",
    fullName: "Trust Bank Singapore Limited",
    type: "Digital Bank",
    founded: "2022",
    customers: "500,000+ (rapidly growing)",
    color: "#FF6B00",
    statementFormats: [
      "Trust Bank App Statement PDF",
      "Trust Savings Account Statement",
      "Trust Payment Account Statement",
    ],
    popularFor: [
      "High-interest digital savings exports",
      "Mobile-first banking statements",
      "No minimum balance account tracking",
      "Cashback and rewards documentation",
    ],
    downloadInstructions: [
      {
        title: "Trust Bank Mobile App",
        steps: [
          "Open Trust Bank app",
          "Tap 'Profile' icon",
          "Select 'Statements & Documents'",
          "Download PDF for selected period",
        ],
      },
    ],
    uniqueFeatures: [
      "Singapore's first digital bank (partnership with FairPrice Group)",
      "Mobile-only, no physical branches",
      "Competitive interest rates with no conditions",
    ],
  },
  "gxs-bank": {
    name: "GXS Bank",
    fullName: "GXS Bank Pte. Ltd.",
    type: "Digital Bank",
    founded: "2022",
    customers: "300,000+ (growing)",
    color: "#00C389",
    statementFormats: [
      "GXS Mobile App Statement",
      "GXS Savings Account Statement",
      "GXS FlexiLoan Statement",
    ],
    popularFor: [
      "GXS Savings Account interest tracking",
      "Digital-first transaction exports",
      "FlexiLoan statement downloads",
      "Round-up savings tracking",
    ],
    downloadInstructions: [
      {
        title: "GXS Bank Mobile App",
        steps: [
          "Open GXS Bank app",
          "Go to 'Account' tab",
          "Tap 'View Statement'",
          "Download PDF for selected month",
        ],
      },
    ],
    uniqueFeatures: [
      "Digital bank backed by Grab and Singtel",
      "Mobile-only banking platform",
      "Known for high interest rates and no fees",
    ],
  },
  "maribank-bank": {
    name: "MariBank",
    fullName: "MariBank Singapore Private Limited",
    type: "Digital Bank",
    founded: "2021",
    customers: "200,000+ accounts",
    color: "#8B4EFF",
    statementFormats: [
      "MariBank App Statement PDF",
      "Mari Savings Account Statement",
      "Mari Spend Account Statement",
    ],
    popularFor: [
      "High-yield savings account exports",
      "Digital banking transaction history",
      "No-fee banking statements",
      "Goal-based savings tracking",
    ],
    downloadInstructions: [
      {
        title: "MariBank Mobile App",
        steps: [
          "Open MariBank app",
          "Tap on 'Profile'",
          "Select 'Documents & Statements'",
          "Download PDF statement",
        ],
      },
    ],
    uniqueFeatures: [
      "Digital bank backed by Sea Group (parent of Shopee)",
      "Mobile-first banking experience",
      "Competitive interest rates with gamified savings",
    ],
  },
  "bank-of-china": {
    name: "Bank of China",
    fullName: "Bank of China Limited, Singapore Branch",
    type: "Foreign Bank",
    founded: "1936 (In Singapore)",
    customers: "150,000+ in Singapore",
    color: "#C8102E",
    statementFormats: [
      "BOC Online Banking Statement",
      "BOC SmartBanking Statement",
      "BOC Business Banking Statement",
      "BOC Multi-Currency Statement",
    ],
    popularFor: [
      "China-Singapore remittance tracking",
      "Multi-currency account exports",
      "Business banking for China trade",
      "RMB account statement downloads",
    ],
    downloadInstructions: [
      {
        title: "BOC Online Banking",
        steps: [
          "Log in to www.bankofchina.com/sg/",
          "Select 'e-Statement'",
          "Choose account and period",
          "Download PDF statement",
        ],
      },
      {
        title: "BOC SmartBanking App",
        steps: [
          "Open BOC SmartBanking app",
          "Tap on account",
          "Select 'e-Statement'",
          "Download PDF",
        ],
      },
    ],
    uniqueFeatures: [
      "Strong presence in Singapore since 1936",
      "Specializes in China-Singapore banking",
      "Popular for RMB and cross-border trade financing",
    ],
  },
};
