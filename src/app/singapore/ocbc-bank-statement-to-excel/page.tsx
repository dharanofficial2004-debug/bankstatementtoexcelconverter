import Link from "next/link";
import Script from "next/script";
import {
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Building2,
  CreditCard,
  Globe,
  PiggyBank,
  Repeat,
  Smartphone,
  Shield,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { singaporeBanks } from "@/lib/singaporeBanks";
import { singaporeBankMetadata } from "@/lib/singaporeSeo";

const slug = "ocbc-bank";
const bank = singaporeBanks[slug];

export const metadata = singaporeBankMetadata(bank.name, slug);

const faqs = [
  {
    question: "How do I convert my OCBC 360 Account statement to Excel?",
    answer:
      "Download your OCBC statement PDF from OCBC Internet Banking or Mobile Banking app. Upload it to our converter, and it will automatically extract all transactions including OCBC 360 bonus interest credits. The Excel export preserves Singapore date format and SGD amounts, making it easy to track your bonus interest earnings.",
  },
  {
    question: "Can I convert OCBC Premier Banking statements?",
    answer:
      "Yes. OCBC Premier Banking statements convert perfectly, including investment transactions, multi-currency accounts, and wealth management activities. The converter handles complex OCBC Premier statement layouts with accurate extraction of dates, descriptions, and amounts.",
  },
  {
    question: "Does it work with OCBC business banking statements?",
    answer:
      "Absolutely. OCBC Business Banking and SME account statements are fully supported. The converter extracts GIRO payments, bill payments, PayNow for Business transactions, and trade finance activities. Perfect for Singapore SMEs using OCBC for business banking.",
  },
  {
    question: "How accurate is OCBC Pay Anyone transaction extraction?",
    answer:
      "The converter achieves 99%+ accuracy on OCBC Pay Anyone transfers. It correctly extracts recipient details, reference numbers, and transaction amounts. The live preview allows you to verify all OCBC Pay Anyone transactions before exporting to Excel.",
  },
  {
    question: "Can I track OCBC 360 bonus interest with the Excel export?",
    answer:
      "Yes. The converter identifies OCBC 360 bonus interest credits as separate line items in your Excel export. This makes it easy to calculate your monthly bonus earnings, verify bonus tiers, and track how salary crediting, credit card spending, and insurance premium payments contribute to your bonus interest.",
  },
  {
    question: "Is my OCBC statement data secure during conversion?",
    answer:
      "Yes. All OCBC statement uploads use 256-bit SSL encryption. Files are automatically deleted within 1 hour and never stored permanently. Your OCBC banking data is never shared with third parties or used to train AI models. We comply with Singapore data protection standards.",
  },
];

const transactionFeatures = [
  {
    icon: Repeat,
    title: "OCBC Pay Anyone Transfers",
    description:
      "Extracts OCBC Pay Anyone transactions with recipient names, account numbers, and reference details. Perfect for tracking P2P transfers, bill splits, and instant fund transfers to other Singapore banks.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: PiggyBank,
    title: "OCBC 360 Bonus Interest",
    description:
      "Automatically identifies OCBC 360 bonus interest credits. Track monthly bonus earnings from salary crediting, credit card spending, insurance premiums, and investment purchases. Verify your bonus tier calculations.",
    color: "from-green-500 to-emerald-600",
  },
  {
    icon: Building2,
    title: "Business & Corporate Transactions",
    description:
      "Handles OCBC Business Banking statements including GIRO collections, batch payments, trade finance settlements, and corporate account activities. Essential for Singapore SMEs and corporate treasury management.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Globe,
    title: "Multi-Currency Accounts",
    description:
      "Supports OCBC multi-currency account statements with USD, EUR, GBP, AUD, and other currencies. Extracts foreign exchange transactions, wire transfers, and cross-border payments accurately.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: CreditCard,
    title: "Credit Card Payments",
    description:
      "Recognizes OCBC credit card payment transactions, minimum payment due, and statement balances. Useful for tracking card spend that contributes to OCBC 360 bonus interest calculations.",
    color: "from-rose-500 to-red-600",
  },
  {
    icon: TrendingUp,
    title: "Investment & Savings Activities",
    description:
      "Extracts investment purchases, savings plan contributions, unit trust transactions, and wealth management activities. Tracks how investment activities contribute to OCBC 360 bonus tiers.",
    color: "from-teal-500 to-cyan-600",
  },
];

const useCases = [
  {
    title: "Track OCBC 360 Bonus Earnings",
    description:
      "Monitor your monthly OCBC 360 bonus interest by exporting statements to Excel. Verify salary crediting, credit card spending, insurance premiums, and investment purchases. Calculate your effective interest rate based on bonus tier achievements.",
  },
  {
    title: "SME Business Bookkeeping",
    description:
      "Singapore SMEs using OCBC Business Banking can export statements directly to Excel for bookkeeping. Compatible with Xero, MYOB, and QuickBooks Singapore edition. Track GIRO collections, vendor payments, and business expenses.",
  },
  {
    title: "Investment Portfolio Tracking",
    description:
      "Export OCBC investment account statements to track unit trust purchases, stock trading settlements, and dividend credits. Maintain comprehensive investment records for tax filing and portfolio performance analysis.",
  },
  {
    title: "Multi-Account Consolidation",
    description:
      "Consolidate transactions from multiple OCBC accounts (360, Premier, Business) into one Excel workbook. Perfect for comprehensive financial planning, cash flow analysis, and family budget management.",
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
      name: "OCBC Bank",
      item: "https://www.bankstatementtoexcelconverter.com/singapore/ocbc-bank-statement-to-excel",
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

export default function OCBCBankPage() {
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
        {/* Hero - Feature-Focused */}
        <section className="relative overflow-hidden bg-gradient-to-br from-red-50 via-white to-slate-50 px-4 pb-20 pt-28 sm:pt-32">
          <div className="mx-auto max-w-6xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-600">
              <ol className="flex gap-2">
                <li>
                  <Link href="/" className="hover:text-primary-700">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/singapore" className="hover:text-primary-700">
                    Singapore
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">OCBC Bank</li>
              </ol>
            </nav>
            
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-white text-sm font-semibold mb-6" style={{ backgroundColor: bank.color }}>
                <Building2 size={14} />
                Singapore's Second Largest Bank
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                OCBC Bank Statement to Excel
                <br />
                <span style={{ color: bank.color }}>Feature-Rich Conversion</span>
              </h1>
              
              <p className="text-lg text-slate-600 leading-8 max-w-3xl mx-auto mb-10">
                Convert OCBC 360, Premier Banking, and Business Banking statements to Excel instantly. Advanced AI extracts OCBC Pay Anyone transfers, bonus interest credits, investment transactions, and multi-currency activities with 99%+ accuracy.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Link
                  href="/app"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                  style={{ backgroundColor: bank.color }}
                >
                  Convert OCBC Statement Now
                  <ArrowRight size={18} />
                </Link>
                <a
                  href="#transaction-types"
                  className="btn-secondary inline-flex items-center justify-center px-8 py-3.5"
                >
                  View Transaction Types
                </a>
              </div>
              
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-slate-600">
                {[
                  "OCBC 360 bonus tracking",
                  "Premier Banking support",
                  "Business accounts",
                  "Multi-currency",
                ].map((badge) => (
                  <span key={badge} className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-green-600" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Transaction Types - Feature Grid */}
        <section id="transaction-types" className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                OCBC Transaction Types We Extract
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Purpose-built to recognize OCBC-specific transaction formats
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {transactionFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className={`absolute top-0 left-0 w-full h-1 rounded-t-2xl bg-gradient-to-r ${feature.color}`} />
                  <feature.icon size={36} className="text-slate-700 mb-4" />
                  <h3 className="text-lg font-bold text-slate-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-6">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Download Instructions */}
        <section className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Download Your OCBC Statement
              </h2>
              <p className="text-lg text-slate-600">
                Available from OCBC Internet Banking and Mobile Banking app
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              {bank.downloadInstructions.map((method, i) => (
                <div key={i} className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm">
                  <h3 className="font-bold text-slate-900 text-lg mb-5 pb-3 border-b border-slate-100">
                    {method.title}
                  </h3>
                  <ol className="space-y-4">
                    {method.steps.map((step, si) => (
                      <li key={si} className="flex gap-3 text-sm text-slate-700 leading-relaxed">
                        <span
                          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                          style={{ backgroundColor: bank.color }}
                        >
                          {si + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <Smartphone size={32} className="text-blue-600 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-blue-900 mb-3">
                    Supported OCBC Account Types
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-2 text-sm text-blue-800">
                    {bank.statementFormats.map((format) => (
                      <div key={format} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-blue-600 flex-shrink-0 mt-0.5" />
                        <span>{format}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                How Singapore Users Convert OCBC Statements
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {useCases.map((useCase) => (
                <div key={useCase.title} className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {useCase.title}
                  </h3>
                  <p className="text-slate-600 leading-7">
                    {useCase.description}
                  </p>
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
                Example OCBC Statement Output
              </h2>
              <p className="text-lg text-slate-600">
                Clean Excel format with SGD amounts and Singapore dates
              </p>
            </div>
            
            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-md">
              <table className="w-full min-w-[700px] text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    {["Date", "Description", "Debit (SGD)", "Credit (SGD)", "Balance (SGD)"].map((label) => (
                      <th key={label} className="px-4 py-3 font-semibold text-left">
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white text-slate-700">
                  {[
                    ["15/12/2024", "OCBC Pay Anyone to Jane Doe", "500.00", "—", "8,350.00"],
                    ["16/12/2024", "OCBC 360 Bonus Interest", "—", "75.00", "8,425.00"],
                    ["17/12/2024", "GIRO - ABC Insurance Premium", "280.00", "—", "8,145.00"],
                    ["18/12/2024", "Investment Purchase - Unit Trust", "2,000.00", "—", "6,145.00"],
                    ["19/12/2024", "Salary Credit - XYZ Company", "—", "6,500.00", "12,645.00"],
                  ].map((row, i) => (
                    <tr key={i} className="border-t border-slate-200">
                      {row.map((cell, j) => (
                        <td key={j} className={`px-4 py-3 ${j > 1 ? "tabular-nums" : ""}`}>
                          {cell}
                        </td>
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
                OCBC Statement Conversion FAQ
              </h2>
            </div>
            
            <div className="space-y-5">
              {faqs.map((faq) => (
                <div key={faq.question} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-slate-600 leading-7">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Security Callout */}
        <section className="px-4 py-16 bg-gradient-to-br from-slate-900 to-slate-800">
          <div className="mx-auto max-w-4xl text-center">
            <Shield size={48} className="mx-auto mb-5 text-white" />
            <h2 className="text-3xl font-bold text-white mb-4">
              Bank-Grade Security for Your OCBC Statements
            </h2>
            <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
              256-bit SSL encryption. Files deleted within 1 hour. Never shared with third parties. Complies with Singapore PDPA.
            </p>
            <Link
              href="/app"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-slate-900 font-semibold rounded-xl shadow-lg hover:bg-slate-50 transition-all"
            >
              Upload OCBC Statement Securely
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Related Banks */}
        <section className="px-4 py-16">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-slate-600 mb-4">Also convert from these Singapore banks:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {["dbs-bank", "posb-bank", "uob-bank", "standard-chartered-bank", "hsbc-bank", "maybank-bank"].map(
                (otherSlug) => {
                  const otherBank = singaporeBanks[otherSlug];
                  return (
                    <Link
                      key={otherSlug}
                      href={`/singapore/${otherSlug}`}
                      className="px-5 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm font-medium hover:border-primary-300 transition-all"
                    >
                      {otherBank.name}
                    </Link>
                  );
                }
              )}
            </div>
            <p className="mt-6">
              <Link href="/singapore" className="text-primary-600 hover:underline font-medium">
                View all 12 Singapore banks →
              </Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
