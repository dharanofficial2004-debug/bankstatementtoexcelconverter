import Link from "next/link";
import Script from "next/script";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  TrendingUp,
  Shield,
  Landmark,
  Users,
  Wallet,
  CreditCard,
  Building2,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { singaporeBanks } from "@/lib/singaporeBanks";
import { singaporeBankMetadata } from "@/lib/singaporeSeo";

const slug = "hsbc-bank";
const bank = singaporeBanks[slug];

export const metadata = singaporeBankMetadata(bank.name, slug);

const faqs = [
  {
    question: "How do I convert HSBC Advance account statements to Excel?",
    answer:
      "Download your HSBC Advance statement PDF from HSBC Online Banking or Mobile Banking app. Upload it to the converter, which automatically extracts all transactions including cashback rewards, debit card spending, and bonus interest credits. The Excel export preserves Singapore date format and SGD amounts, perfect for tracking your HSBC Advance cashback tier achievements.",
  },
  {
    question: "Can I consolidate HSBC Global View accounts in Excel?",
    answer:
      "Yes. HSBC Global View allows you to view accounts across multiple countries. Convert each country's statement separately, then consolidate them in Excel. The converter maintains currency codes (SGD, USD, GBP, HKD, etc.) for each transaction, making multi-country financial tracking straightforward.",
  },
  {
    question: "Does it work with HSBC Premier Banking statements?",
    answer:
      "Absolutely. HSBC Premier Banking statements including wealth management activities, investment portfolio transactions, and relationship banking fees are fully supported. The converter handles Premier-specific transaction types and maintains the detailed descriptions essential for high-net-worth wealth tracking.",
  },
  {
    question: "Can I track HSBCnet Business Banking transactions?",
    answer:
      "Yes. HSBCnet Business Banking statements for Singapore SMEs and corporate accounts convert accurately. The converter extracts GIRO collections, batch payments, trade finance activities, and treasury management transactions. Perfect for bookkeeping, GST filing, and financial reporting with Xero, MYOB, or QuickBooks Singapore.",
  },
  {
    question: "How accurate is international transfer extraction from HSBC?",
    answer:
      "The converter achieves 99%+ accuracy on HSBC international wire transfers. It correctly extracts SWIFT codes, beneficiary bank details, correspondent bank information, and transfer fees. Essential for tracking cross-border payments, expatriate remittances, and global business transactions through HSBC Singapore.",
  },
  {
    question: "Is HSBC investment account data secure during conversion?",
    answer:
      "Yes. All HSBC statement uploads use bank-grade 256-bit SSL encryption. Files are automatically deleted within 1 hour and never stored permanently. Your investment portfolio data, brokerage activities, and wealth management transactions are never shared with third parties, ensuring complete confidentiality for Premier Banking clients.",
  },
];

const globalFeatures = [
  {
    icon: Globe,
    title: "Global View Multi-Country Access",
    description:
      "HSBC Global View lets you manage accounts in multiple countries from one platform. Convert statements from Singapore, Hong Kong, UK, USA, and 30+ other countries, maintaining currency codes and exchange rate references.",
  },
  {
    icon: Landmark,
    title: "HSBC Advance Cashback Tracking",
    description:
      "Track HSBC Advance cashback rewards automatically. The converter identifies cashback credits, helping you verify tier achievements based on credit card spending, mortgage payments, and investment activities.",
  },
  {
    icon: Users,
    title: "Premier Banking Wealth Management",
    description:
      "Process HSBC Premier Banking statements including investment purchases, portfolio rebalancing, structured products, and relationship manager fees. Essential for comprehensive wealth tracking and tax reporting.",
  },
  {
    icon: TrendingUp,
    title: "Investment & Brokerage Accounts",
    description:
      "Extract stock trading settlements, unit trust transactions, bond purchases, and dividend credits from HSBC investment accounts. Perfect for portfolio performance analysis and capital gains calculations.",
  },
  {
    icon: CreditCard,
    title: "Credit Card Rewards & Benefits",
    description:
      "Convert HSBC credit card statements with transaction details, reward points tracking, and annual fee waivers. Monitor spending across HSBC Visa, Mastercard, and American Express products.",
  },
  {
    icon: Building2,
    title: "Business & Corporate Banking",
    description:
      "Handle HSBCnet Business Banking statements for Singapore SMEs including GIRO, payroll, vendor payments, and trade finance. Supports multi-entity consolidation for corporate treasuries.",
  },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.bankstatementtoexcelconverter.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Singapore",
      item: "https://www.bankstatementtoexcelconverter.com/singapore",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "HSBC Singapore",
      item: "https://www.bankstatementtoexcelconverter.com/singapore/hsbc-bank-statement-to-excel",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
};

export default function HSBCPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      
      <Navbar />

      <main>
        {/* Centered Hero - Guide Format */}
        <section className="px-4 pt-28 pb-20 sm:pt-32 bg-gradient-to-b from-red-50 via-white to-slate-50">
          <div className="mx-auto max-w-4xl text-center">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-600">
              <ol className="flex justify-center gap-2">
                <li><Link href="/" className="hover:text-primary-700">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/singapore" className="hover:text-primary-700">Singapore</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">HSBC Singapore</li>
              </ol>
            </nav>
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-white text-sm font-semibold mb-6" style={{ backgroundColor: bank.color }}>
              <Globe size={14} />
              The World's Local Bank
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              HSBC Singapore Statement to Excel<br />
              <span style={{ color: bank.color }}>Complete Conversion Guide</span>
            </h1>
            
            <p className="text-xl text-slate-600 leading-9 mb-10">
              Convert HSBC Advance, Premier Banking, Global View, and Business Banking statements to Excel instantly. Comprehensive guide for Singapore customers using HSBC's international banking services.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/app" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all" style={{ backgroundColor: bank.color }}>
                Upload HSBC Statement PDF
                <ArrowRight size={18} />
              </Link>
              <a href="#global-view" className="btn-secondary inline-flex items-center justify-center px-8 py-3.5">
                Global View Guide
              </a>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-600">
              {["HSBC Advance", "Premier Banking", "Global View", "Business Banking"].map((badge) => (
                <span key={badge} className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-red-600" />
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Global Banking Features */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                HSBC Global Banking Features
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Built for international customers who bank across borders
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {globalFeatures.map((feature) => (
                <div key={feature.title} className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-50 to-red-100 flex items-center justify-center mb-5">
                    <feature.icon size={28} className="text-red-700" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-sm text-slate-600 leading-6">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Global View Section */}
        <section id="global-view" className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                HSBC Global View Account Consolidation
              </h2>
              <p className="text-lg text-slate-600">
                Manage accounts across 30+ countries from one platform
              </p>
            </div>
            
            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-6">What is HSBC Global View?</h3>
              <p className="text-slate-600 leading-7 mb-6">
                HSBC Global View allows you to view and manage accounts from multiple countries in one place. For example, you might have an HSBC account in Singapore, another in Hong Kong, and a third in the UK. Global View shows all these accounts together, making international banking simpler.
              </p>
              
              <h4 className="font-bold text-slate-900 mb-4">Converting Multi-Country Statements</h4>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-1">Download Each Country's Statement</h5>
                    <p className="text-sm text-slate-600 leading-6">
                      Log in to HSBC Online Banking and download statements separately for Singapore, Hong Kong, UK, or any other country where you hold accounts. Each statement will be in that country's local format.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-1">Convert Each Statement to Excel</h5>
                    <p className="text-sm text-slate-600 leading-6">
                      Upload each country's statement PDF to the converter. The tool maintains currency codes (SGD, HKD, GBP, USD, etc.) and date formats for each country, ensuring accurate extraction regardless of local statement format.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-1">Consolidate in One Excel Workbook</h5>
                    <p className="text-sm text-slate-600 leading-6">
                      Create separate Excel sheets for each country within one workbook. Use Excel formulas to convert currencies and create a consolidated view of your global HSBC banking activities. Perfect for expat financial planning and international wealth management.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-2xl p-6">
              <Shield size={28} className="text-red-700 mb-3" />
              <h3 className="font-bold text-red-900 mb-2">
                Multi-Country Privacy & Security
              </h3>
              <p className="text-sm text-red-800 leading-6">
                All HSBC statements from any country are processed with the same bank-grade encryption. Files are deleted within 1 hour regardless of which country issued the statement. Your global banking data stays private and secure across all jurisdictions.
              </p>
            </div>
          </div>
        </section>

        {/* HSBC Advance Guide */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                HSBC Advance Account Benefits Tracking
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Cashback Rewards</h3>
                <p className="text-slate-600 mb-4 leading-7">
                  HSBC Advance offers cashback on credit card spending, mortgage payments, and insurance premiums. The Excel export identifies all cashback credits, helping you track rewards and verify tier achievements each month.
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={14} className="text-green-600" />
                    <span>Credit card cashback identification</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={14} className="text-green-600" />
                    <span>Mortgage payment tracking</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={14} className="text-green-600" />
                    <span>Insurance premium records</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Preferential Rates</h3>
                <p className="text-slate-600 mb-4 leading-7">
                  Track your HSBC Advance interest rates, foreign exchange preferential rates, and fee waivers. The converter extracts all rate-related transactions for comprehensive benefit analysis.
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={14} className="text-green-600" />
                    <span>Preferential interest rate credits</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={14} className="text-green-600" />
                    <span>FX rate savings documentation</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={14} className="text-green-600" />
                    <span>Fee waiver tracking</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Download Instructions */}
        <section className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Download HSBC Statements
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {bank.downloadInstructions.map((method, i) => (
                <div key={i} className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm">
                  <h3 className="font-bold text-slate-900 text-lg mb-5 pb-3 border-b border-slate-100">
                    {method.title}
                  </h3>
                  <ol className="space-y-4">
                    {method.steps.map((step, si) => (
                      <li key={si} className="flex gap-3 text-sm text-slate-700 leading-relaxed">
                        <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: bank.color }}>
                          {si + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Who Uses HSBC Excel Exports
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Expatriate Financial Planning",
                  desc: "Expats working in Singapore use Excel exports to consolidate HSBC accounts from multiple countries for comprehensive financial planning and tax reporting across jurisdictions.",
                },
                {
                  title: "Premier Banking Wealth Tracking",
                  desc: "HSBC Premier clients convert statements to monitor investment portfolios, track wealth management fees, and document relationship banking activities for year-end reviews.",
                },
                {
                  title: "International Business Transactions",
                  desc: "Singapore businesses use HSBCnet exports for trade finance documentation, cross-border payments, and multi-currency account reconciliation with international suppliers.",
                },
                {
                  title: "Mortgage & Property Investment",
                  desc: "Property investors track mortgage repayments, rental income deposits, and property-related expenses using HSBC Advance statement exports for loan management and tax filing.",
                },
                {
                  title: "Advance Cashback Optimization",
                  desc: "HSBC Advance customers use Excel to calculate cashback earnings, verify tier achievements, and optimize spending across credit cards, mortgages, and insurance for maximum rewards.",
                },
                {
                  title: "Singapore SME Bookkeeping",
                  desc: "Small businesses export HSBCnet Business Banking statements for GST filing, accounts reconciliation, and financial reporting with Xero, MYOB, or QuickBooks Singapore edition.",
                },
              ].map((useCase) => (
                <div key={useCase.title} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-2">{useCase.title}</h3>
                  <p className="text-sm text-slate-600 leading-6">{useCase.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Example Output */}
        <section className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Example HSBC Excel Export
              </h2>
            </div>
            
            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-md">
              <table className="w-full min-w-[700px] text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    {["Date", "Description", "Debit (SGD)", "Credit (SGD)", "Balance (SGD)"].map((label) => (
                      <th key={label} className="px-4 py-3 font-semibold text-left">{label}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white text-slate-700">
                  {[
                    ["15/12/2024", "HSBC Advance Cashback Credit", "—", "125.00", "15,890.00"],
                    ["16/12/2024", "Global Transfer to UK Account", "2,500.00", "—", "13,390.00"],
                    ["17/12/2024", "Premier Relationship Manager Fee", "50.00", "—", "13,340.00"],
                    ["18/12/2024", "Investment - Unit Trust Purchase", "5,000.00", "—", "8,340.00"],
                    ["19/12/2024", "GIRO - Mortgage Repayment", "2,800.00", "—", "5,540.00"],
                  ].map((row, i) => (
                    <tr key={i} className="border-t border-slate-200">
                      {row.map((cell, j) => (
                        <td key={j} className={`px-4 py-3 ${j > 1 ? "tabular-nums" : ""}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                HSBC Conversion FAQ
              </h2>
            </div>
            
            <div className="space-y-5">
              {faqs.map((faq) => (
                <div key={faq.question} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 mb-3">{faq.question}</h3>
                  <p className="text-slate-600 leading-7">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-br from-red-900 to-red-800 px-4 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <Wallet size={48} className="mx-auto mb-5 text-white" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Global Banking Made Simple
            </h2>
            <p className="text-lg text-red-100 mb-8 max-w-2xl mx-auto">
              Convert your HSBC Singapore statements now. Advance, Premier, Global View, and Business Banking all supported.
            </p>
            <Link href="/app" className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-red-900 font-semibold rounded-xl shadow-lg hover:bg-slate-50 transition-all">
              Upload HSBC Statement
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Related Banks */}
        <section className="px-4 py-16">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-slate-600 mb-4">Also convert from:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {["dbs-bank", "ocbc-bank", "uob-bank", "standard-chartered-bank", "citibank-bank", "maybank-bank"].map((otherSlug) => {
                const otherBank = singaporeBanks[otherSlug];
                return (
                  <Link key={otherSlug} href={`/singapore/${otherSlug}-statement-to-excel`} className="px-5 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm font-medium hover:border-primary-300 transition-all">
                    {otherBank.name}
                  </Link>
                );
              })}
            </div>
            <p className="mt-6">
              <Link href="/singapore" className="text-primary-600 hover:underline font-medium">
                View all Singapore banks →
              </Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
