import Link from "next/link";
import Script from "next/script";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  TrendingUp,
  Shield,
  Landmark,
  CreditCard,
  Wallet,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { singaporeBanks } from "@/lib/singaporeBanks";
import { singaporeBankMetadata } from "@/lib/singaporeSeo";

const slug = "standard-chartered-bank";
const bank = singaporeBanks[slug];

export const metadata = singaporeBankMetadata(bank.name, slug);

const faqs = [
  {
    question: "Can I convert Standard Chartered Priority Banking statements?",
    answer:
      "Yes. Standard Chartered Priority Banking statements convert perfectly with all wealth management activities, investment transactions, and multi-currency account details accurately extracted. The converter handles complex Priority Banking layouts and preserves all transaction categories essential for high-net-worth individuals.",
  },
  {
    question: "How does the converter handle multi-currency Standard Chartered accounts?",
    answer:
      "The converter automatically extracts transactions in multiple currencies (SGD, USD, EUR, GBP, AUD, etc.) from Standard Chartered statements. Each transaction retains its original currency code, making it easy to track foreign exchange movements and international transfers in Excel.",
  },
  {
    question: "Can I track international wire transfers from Standard Chartered?",
    answer:
      "Absolutely. International wire transfers including SWIFT codes, correspondent bank details, and beneficiary information are extracted accurately. Perfect for tracking cross-border payments, expatriate remittances, and global business transactions through Standard Chartered Singapore.",
  },
  {
    question: "Does it work with Standard Chartered XtraSaver accounts?",
    answer:
      "Yes. Standard Chartered XtraSaver account statements convert seamlessly. The converter identifies base interest and bonus interest credits separately, helping you track your savings growth and verify interest calculations on your high-yield savings account.",
  },
  {
    question: "Can I convert Standard Chartered business banking statements?",
    answer:
      "Definitely. Standard Chartered Business Banking and corporate account statements are fully supported. Extract GIRO collections, batch payments, trade finance transactions, and treasury management activities for Singapore SMEs and multinational corporations.",
  },
  {
    question: "Is Standard Chartered statement data secure during conversion?",
    answer:
      "Yes. All Standard Chartered statement uploads use bank-grade 256-bit SSL encryption. Files are automatically deleted within 1 hour and never stored permanently. Your international banking data is never shared with third parties or used for AI training, ensuring complete confidentiality.",
  },
];

const internationalFeatures = [
  {
    icon: Globe,
    title: "Multi-Currency Account Support",
    description:
      "Handles Standard Chartered accounts in SGD, USD, EUR, GBP, AUD, and 10+ other currencies. Maintains currency codes and exchange rate references for comprehensive international banking records.",
  },
  {
    icon: TrendingUp,
    title: "International Wire Transfers",
    description:
      "Extracts SWIFT transfers with complete beneficiary details, correspondent bank information, and fees breakdown. Essential for tracking cross-border payments and global remittances.",
  },
  {
    icon: Landmark,
    title: "Priority Banking Transactions",
    description:
      "Processes Priority Banking wealth management activities including investment purchases, portfolio rebalancing, and relationship manager fee tracking with accuracy.",
  },
  {
    icon: CreditCard,
    title: "Credit Card & Loan Statements",
    description:
      "Converts Standard Chartered credit card and loan statements with payment histories, interest charges, and reward points tracking for comprehensive financial management.",
  },
  {
    icon: Wallet,
    title: "XtraSaver Interest Tracking",
    description:
      "Identifies XtraSaver bonus interest credits separately from base interest. Perfect for monitoring high-yield savings performance and verifying bonus tier achievements.",
  },
  {
    icon: Shield,
    title: "Corporate Banking Records",
    description:
      "Supports corporate treasury statements, trade finance documentation, and multi-entity consolidation for businesses operating across ASEAN and global markets.",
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
      name: "Standard Chartered",
      item: "https://www.bankstatementtoexcelconverter.com/singapore/standard-chartered-bank-statement-to-excel",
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

export default function StandardCharteredPage() {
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
        {/* Centered Editorial Hero */}
        <section className="px-4 pt-28 pb-20 sm:pt-32 bg-gradient-to-b from-green-50 via-white to-slate-50">
          <div className="mx-auto max-w-4xl text-center">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-600">
              <ol className="flex justify-center gap-2">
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
                <li aria-current="page">Standard Chartered</li>
              </ol>
            </nav>
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-white text-sm font-semibold mb-6" style={{ backgroundColor: bank.color }}>
              <Globe size={14} />
              International Banking Excellence
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              Standard Chartered Singapore<br />
              <span style={{ color: bank.color }}>Statement to Excel Converter</span>
            </h1>
            
            <p className="text-xl text-slate-600 leading-9 mb-10">
              Convert Standard Chartered Priority Banking, XtraSaver, and Business Banking statements to Excel instantly. Purpose-built for international transactions, multi-currency accounts, and cross-border banking needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href="/app"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                style={{ backgroundColor: bank.color }}
              >
                Upload SC Statement PDF
                <ArrowRight size={18} />
              </Link>
              <a
                href="#features"
                className="btn-secondary inline-flex items-center justify-center px-8 py-3.5"
              >
                View Features
              </a>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-600">
              {[
                "Multi-currency support",
                "Priority Banking",
                "International transfers",
                "Corporate accounts",
              ].map((badge) => (
                <span key={badge} className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-green-600" />
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* International Features */}
        <section id="features" className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Built for International Banking
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Standard Chartered's global presence meets local expertise. Our converter handles the complexity of international banking statements.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {internationalFeatures.map((feature) => (
                <div key={feature.title} className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center mb-5">
                    <feature.icon size={28} className="text-green-700" />
                  </div>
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

        {/* Priority Banking Section */}
        <section className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Standard Chartered Priority Banking
              </h2>
              <p className="text-lg text-slate-600">
                Comprehensive wealth management statement conversion
              </p>
            </div>
            
            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-6">What Priority Banking Statements Include</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-slate-900 mb-3">Banking Activities</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Multi-currency account transactions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                      <span>International wire transfers (SWIFT)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Foreign exchange transactions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Deposit and withdrawal activities</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-3">Wealth Management</h4>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Investment portfolio transactions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Unit trust purchases and redemptions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Dividend and coupon payments</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                      <span>Relationship manager fees</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-2xl p-6">
              <h3 className="font-bold text-green-900 mb-2">
                Excel Format for Wealth Tracking
              </h3>
              <p className="text-sm text-green-800 leading-6">
                Your converted Standard Chartered Priority Banking statement maintains all transaction categories, currency codes, and fee breakdowns. Perfect for portfolio performance tracking, tax reporting, and wealth management analysis across multiple jurisdictions.
              </p>
            </div>
          </div>
        </section>

        {/* Download Instructions */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Download Standard Chartered Statements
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
          </div>
        </section>

        {/* Use Cases */}
        <section className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Who Uses Standard Chartered Excel Exports
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Expatriate Banking",
                  description:
                    "Expatriates in Singapore use Excel exports to track multi-currency transactions, international remittances, and cross-border salary deposits for tax reporting in multiple jurisdictions.",
                },
                {
                  title: "Corporate Treasury",
                  description:
                    "Multinational corporations export Standard Chartered statements for treasury management, cash pooling analysis, and foreign exchange position tracking across ASEAN operations.",
                },
                {
                  title: "Investment Portfolio Tracking",
                  description:
                    "Priority Banking clients convert statements to monitor investment performance, dividend income, and wealth management fees for comprehensive portfolio analysis.",
                },
                {
                  title: "Trade Finance Documentation",
                  description:
                    "Importers and exporters extract trade finance transactions including letters of credit, documentary collections, and supply chain financing activities.",
                },
                {
                  title: "High Net Worth Tax Planning",
                  description:
                    "HNWI clients use Excel exports for year-end tax planning, offshore account reporting, and wealth transfer documentation across multiple countries.",
                },
                {
                  title: "Singapore SME Bookkeeping",
                  description:
                    "Small and medium enterprises convert Business Banking statements for GST filing, accounts reconciliation, and integration with Xero, MYOB, or QuickBooks Singapore.",
                },
              ].map((useCase) => (
                <div key={useCase.title} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-2">
                    {useCase.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-6">
                    {useCase.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Example Output */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Example Standard Chartered Export
              </h2>
              <p className="text-lg text-slate-600">
                Multi-currency transactions with clear formatting
              </p>
            </div>
            
            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-md">
              <table className="w-full min-w-[700px] text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    {["Date", "Description", "Debit", "Credit", "Balance", "Currency"].map((label) => (
                      <th key={label} className="px-4 py-3 font-semibold text-left">
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white text-slate-700">
                  {[
                    ["15/12/2024", "SWIFT Transfer to UK", "2,500.00", "—", "18,350.00", "SGD"],
                    ["16/12/2024", "Priority Banking Fee", "50.00", "—", "18,300.00", "SGD"],
                    ["17/12/2024", "Investment - Unit Trust", "5,000.00", "—", "13,300.00", "SGD"],
                    ["18/12/2024", "FX Purchase USD 2000", "2,680.00", "—", "10,620.00", "SGD"],
                    ["19/12/2024", "Dividend Credit", "—", "450.00", "11,070.00", "SGD"],
                  ].map((row, i) => (
                    <tr key={i} className="border-t border-slate-200">
                      {row.map((cell, j) => (
                        <td key={j} className={`px-4 py-3 ${j > 1 && j < 5 ? "tabular-nums" : ""}`}>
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
        <section className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Standard Chartered Conversion FAQ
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

        {/* CTA */}
        <section className="px-4 py-20 bg-gradient-to-br from-green-900 to-green-800">
          <div className="mx-auto max-w-4xl text-center">
            <Globe size={48} className="mx-auto mb-5 text-white" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Global Banking, Local Conversion
            </h2>
            <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
              Convert your Standard Chartered Singapore statements to Excel in seconds. Priority Banking, multi-currency, and business accounts supported.
            </p>
            <Link
              href="/app"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-green-900 font-semibold rounded-xl shadow-lg hover:bg-slate-50 transition-all"
            >
              Upload Statement Now
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Related Banks */}
        <section className="px-4 py-16">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-slate-600 mb-4">Also works with:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {["dbs-bank", "ocbc-bank", "uob-bank", "citibank-bank", "hsbc-bank", "maybank-bank"].map(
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
