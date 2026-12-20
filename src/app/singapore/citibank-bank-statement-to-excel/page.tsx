import Link from "next/link";
import Script from "next/script";
import {
  ArrowRight,
  CreditCard,
  Wallet,
  TrendingUp,
  Shield,
  Star,
  DollarSign,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { singaporeBanks } from "@/lib/singaporeBanks";
import { singaporeBankMetadata } from "@/lib/singaporeSeo";

const slug = "citibank-bank";
const bank = singaporeBanks[slug];

export const metadata = singaporeBankMetadata(bank.name, slug);

const faqs = [
  {
    question: "Can I convert Citibank Ready Credit statements?",
    answer:
      "Yes. Citibank Ready Credit statements convert accurately with all drawdown transactions, interest charges, and repayment details extracted. The Excel export clearly separates credit facility activities from regular banking transactions, essential for personal loan management and interest tracking.",
  },
  {
    question: "How does the converter handle Citibank credit card rewards?",
    answer:
      "The converter extracts Citibank credit card transactions including reward points earned, redemptions, and bonus point activities. While the main focus is transaction extraction, reward point references in descriptions are preserved, helping you track spending that maximizes rewards across Citi Miles, Cash Back, and other card programs.",
  },
  {
    question: "Can I convert Citibank Priority statements?",
    answer:
      "Absolutely. Citibank Priority account statements are fully supported including wealth management transactions, investment activities, and relationship banking details. The converter handles Priority-specific fees and services accurately for high-net-worth banking needs.",
  },
  {
    question: "Does it work with Citibank Global Wallet accounts?",
    answer:
      "Yes. Citibank Global Wallet multi-currency accounts convert seamlessly. The converter maintains currency codes for each transaction (SGD, USD, EUR, GBP, etc.) and preserves foreign exchange transaction details for international banking tracking.",
  },
  {
    question: "Can I track Citibank investment account transactions?",
    answer:
      "Definitely. Citibank investment and brokerage account statements including stock purchases, unit trust transactions, and dividend credits are extracted accurately. Perfect for portfolio tracking, capital gains calculations, and investment performance analysis.",
  },
  {
    question: "How accurate is Citibank PayAll transaction extraction?",
    answer:
      "The converter achieves 99%+ accuracy on Citibank PayAll transactions. It correctly identifies bill payments, merchant payments, and regular spending  with complete descriptions and amounts. The live preview allows verification before Excel export.",
  },
];

const features = [
  {
    icon: CreditCard,
    title: "Credit Card Statements",
    desc: "Extract all Citibank credit card transactions with merchant names, spending categories, and payment due dates. Track reward points and spending patterns.",
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: Wallet,
    title: "Ready Credit Facility",
    desc: "Convert Ready Credit drawdowns, interest charges, and repayments accurately. Monitor credit utilization and manage personal loan activities.",
    color: "text-purple-600 bg-purple-50",
  },
  {
    icon: TrendingUp,
    title: "Investment Accounts",
    desc: "Process investment portfolio statements including stock trades, unit trust transactions, and dividend income for comprehensive wealth tracking.",
    color: "text-green-600 bg-green-50",
  },
  {
    icon: Star,
    title: "Priority Banking",
    desc: "Handle Priority account wealth management activities, relationship manager fees, and exclusive banking services with precision.",
    color: "text-amber-600 bg-amber-50",
  },
  {
    icon: DollarSign,
    title: "Multi-Currency Accounts",
    desc: "Support Global Wallet and multi-currency accounts with SGD, USD, EUR, GBP, AUD and 10+ currencies. Maintain FX transaction details.",
    color: "text-teal-600 bg-teal-50",
  },
  {
    icon: Shield,
    title: "Business Banking",
    desc: "Convert Citibank Business Banking statements for Singapore SMEs including GIRO, batch payments, and corporate account management.",
    color: "text-rose-600 bg-rose-50",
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
      name: "Citibank Singapore",
      item: "https://www.bankstatementtoexcelconverter.com/singapore/citibank-bank-statement-to-excel",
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

export default function CitibankPage() {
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
        {/* Hero */}
        <section className="px-4 pt-28 pb-16 sm:pt-32 bg-gradient-to-br from-blue-50 via-white to-slate-50">
          <div className="mx-auto max-w-6xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-600 text-center">
              <ol className="flex justify-center gap-2">
                <li><Link href="/" className="hover:text-primary-700">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/singapore" className="hover:text-primary-700">Singapore</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">Citibank</li>
              </ol>
            </nav>
            
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-white text-sm font-semibold mb-6" style={{ backgroundColor: bank.color }}>
                <CreditCard size={14} />
                Credit Cards & Banking Excellence
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                Citibank Singapore Statement to Excel
              </h1>
              
              <p className="text-xl text-slate-600 leading-8 max-w-3xl mx-auto mb-10">
                Convert Citibank credit cards, Ready Credit, Priority Banking, and investment account statements to Excel. Track rewards, manage credit facilities, and monitor wealth activities with precision.
              </p>
              
              <Link href="/app" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all" style={{ backgroundColor: bank.color }}>
                Upload Citibank Statement
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Feature Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {features.map((feature) => (
                <div key={feature.title} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4`}>
                    <feature.icon size={24} />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-600 leading-6">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Credit Card Rewards Section */}
        <section className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Track Citibank Credit Card Spending
              </h2>
              <p className="text-lg text-slate-600">
                Maximize rewards and monitor card activity
              </p>
            </div>
            
            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Popular Citibank Cards</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    name: "Citi Cash Back+",
                    desc: "Track 1.6% cash back earnings on all spending. Excel export shows each transaction's cash back contribution.",
                  },
                  {
                    name: "Citi Rewards",
                    desc: "Monitor 10X points on retail and online spending. Verify points accumulation and redemption activities.",
                  },
                  {
                    name: "Citi Premier Miles",
                    desc: "Track air miles earnings across categories. Perfect for optimizing travel rewards and miles redemptions.",
                  },
                  {
                    name: "Citi PremierMiles",
                    desc: "Monitor premium card spending and annual fee waivers. Track travel benefits and exclusive privileges.",
                  },
                ].map((card) => (
                  <div key={card.name} className="border-l-4 pl-4" style={{ borderColor: bank.color }}>
                    <h4 className="font-bold text-slate-900 mb-1">{card.name}</h4>
                    <p className="text-sm text-slate-600 leading-6">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Download Instructions */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Download Citibank Statements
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

        {/* Example Output */}
        <section className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Example Citibank Excel Export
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
                    ["15/12/2024", "Citi Card Payment", "1,250.00", "—", "8,560.00"],
                    ["16/12/2024", "Ready Credit Drawdown", "—", "5,000.00", "13,560.00"],
                    ["17/12/2024", "PayAll - Insurance Premium", "380.00", "—", "13,180.00"],
                    ["18/12/2024", "Investment Purchase", "3,000.00", "—", "10,180.00"],
                    ["19/12/2024", "Dividend Credit", "—", "250.00", "10,430.00"],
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
                Citibank Conversion FAQ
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
        <section className="bg-gradient-to-br from-blue-900 to-blue-800 px-4 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Convert Your Citibank Statements Now
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              Credit cards, Ready Credit, Priority Banking, and investment accounts - all supported.
            </p>
            <Link href="/app" className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-blue-900 font-semibold rounded-xl shadow-lg hover:bg-slate-50 transition-all">
              Upload Statement PDF
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Related Banks */}
        <section className="px-4 py-16">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-slate-600 mb-4">Also convert from:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {["dbs-bank", "ocbc-bank", "uob-bank", "standard-chartered-bank", "hsbc-bank"].map((otherSlug) => {
                const otherBank = singaporeBanks[otherSlug];
                return (
                  <Link key={otherSlug} href={`/singapore/${otherSlug}`} className="px-5 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm font-medium hover:border-primary-300 transition-all">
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
