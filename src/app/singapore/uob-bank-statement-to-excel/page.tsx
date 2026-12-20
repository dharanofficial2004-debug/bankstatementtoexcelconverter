import Link from "next/link";
import Script from "next/script";
import {
  ArrowRight,
  TrendingUp,
  Building2,
  Smartphone,
  CreditCard,
  PiggyBank,
  Users,
  Briefcase,
  Calculator,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { singaporeBanks } from "@/lib/singaporeBanks";
import { singaporeBankMetadata } from "@/lib/singaporeSeo";

const slug = "uob-bank";
const bank = singaporeBanks[slug];

export const metadata = singaporeBankMetadata(bank.name, slug);

const faqs = [
  {
    question: "How do I track UOB One Account bonus interest in Excel?",
    answer:
      "Upload your UOB One Account statement PDF to the converter. It will extract all transactions including bonus interest credits. The Excel export shows each bonus payment as a separate line item, making it easy to verify your monthly bonus earnings based on salary crediting, card spending, and other qualifying criteria.",
  },
  {
    question: "Can I convert UOB TMRW digital bank statements?",
    answer:
      "Yes. UOB TMRW statements convert seamlessly. The converter recognizes TMRW's mobile-first statement format and extracts all digital transactions including mobile transfers, bill payments, and savings activities. Perfect for TMRW users who need Excel records for budgeting or tax purposes.",
  },
  {
    question: "Does it work with UOB business banking statements?",
    answer:
      "Absolutely. UOB Business Internet Banking statements are fully supported. The converter extracts GIRO collections, batch payments, vendor transactions, and corporate account activities. Many Singapore SMEs use this for monthly reconciliation with Xero, MYOB, or QuickBooks.",
  },
  {
    question: "Can I consolidate multiple UOB accounts into one Excel file?",
    answer:
      "Yes. Convert each UOB account statement separately (savings, current, credit card, investment), then consolidate them in Excel. The converter maintains consistent column formatting across all account types, making consolidation straightforward for comprehensive financial planning.",
  },
  {
    question: "How accurate is UOB PayNow transaction extraction?",
    answer:
      "The converter achieves 99%+ accuracy on UOB PayNow transactions. It correctly extracts recipient details, reference numbers, and transaction amounts. The live preview allows you to verify all PayNow transfers before downloading your Excel file.",
  },
  {
    question: "Can I use this for UOB credit card statements?",
    answer:
      "Yes. UOB credit card statements convert accurately. The converter extracts all card transactions, payment due dates, minimum payments, and reward points tracking. Useful for expense categorization and monitoring card spend that contributes to UOB One bonus interest tiers.",
  },
];

const personalFeatures = [
  {
    icon: PiggyBank,
    title: "UOB One Bonus Tracking",
    description:
      "Automatically identifies UOB One bonus interest credits. Track how salary deposits, credit card spending, and insurance payments contribute to your bonus interest calculations each month.",
  },
  {
    icon: Smartphone,
    title: "TMRW Digital Banking",
    description:
      "Supports UOB TMRW mobile-first statement format. Extract digital transactions, goal-based savings, and spending insights from Singapore's innovative digital banking experience.",
  },
  {
    icon: CreditCard,
    title: "Credit Card Integration",
    description:
      "Processes UOB credit card statements including transaction details, reward points, and payment tracking. Essential for monitoring card spend contributions to UOB One bonus tiers.",
  },
];

const businessFeatures = [
  {
    icon: Briefcase,
    title: "Business Banking Statements",
    description:
      "Handles UOB Business Internet Banking statements with GIRO collections, batch payments, and vendor transactions. Perfect for Singapore SME bookkeeping and GST filing.",
  },
  {
    icon: Calculator,
    title: "Corporate Account Tracking",
    description:
      "Extracts corporate treasury activities, trade finance transactions, and multi-entity consolidation. Supports UOB corporate banking formats used by larger Singapore enterprises.",
  },
  {
    icon: Building2,
    title: "Investment Account Records",
    description:
      "Processes UOB KayHian and investment account statements. Track stock purchases, unit trust transactions, and dividend credits for comprehensive portfolio management.",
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
      name: "UOB",
      item: "https://www.bankstatementtoexcelconverter.com/singapore/uob-bank-statement-to-excel",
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

export default function UOBBankPage() {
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
        {/* Split Hero - Personal | Business */}
        <section className="px-4 pt-28 pb-20 sm:pt-32 bg-gradient-to-br from-blue-50 via-white to-slate-50">
          <div className="mx-auto max-w-7xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-600 text-center">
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
                <li aria-current="page">UOB</li>
              </ol>
            </nav>
            
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-white text-sm font-semibold mb-6" style={{ backgroundColor: bank.color }}>
                Singapore's Third Largest Bank
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                Convert UOB Bank Statements to Excel
              </h1>
              
              <p className="text-xl text-slate-600 leading-8 max-w-3xl mx-auto mb-10">
                Extract UOB One Account, TMRW, and Business Banking transactions instantly. Track bonus interest, mobile banking activities, and corporate accounts with precision.
              </p>
              
              <Link
                href="/app"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all mb-16"
                style={{ backgroundColor: bank.color }}
              >
                Upload UOB Statement PDF
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Split Feature Grid */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Personal Banking */}
              <div className="bg-white rounded-2xl border-2 border-blue-200 p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <Users size={32} className="text-blue-600" />
                  <h2 className="text-2xl font-bold text-slate-900">Personal Banking</h2>
                </div>
                <p className="text-slate-600 mb-6 leading-7">
                  Perfect for UOB One Account holders, TMRW users, and personal savings account owners. Track bonus interest, monitor spending, and manage your finances efficiently.
                </p>
                <div className="space-y-5">
                  {personalFeatures.map((feature) => (
                    <div key={feature.title} className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                          <feature.icon size={24} className="text-blue-600" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 mb-1">{feature.title}</h3>
                        <p className="text-sm text-slate-600 leading-6">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Business Banking */}
              <div className="bg-white rounded-2xl border-2 border-purple-200 p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <Briefcase size={32} className="text-purple-600" />
                  <h2 className="text-2xl font-bold text-slate-900">Business Banking</h2>
                </div>
                <p className="text-slate-600 mb-6 leading-7">
                  Designed for Singapore SMEs, sole proprietors, and corporate accounts. Export statements for bookkeeping, GST filing, and financial reporting with ease.
                </p>
                <div className="space-y-5">
                  {businessFeatures.map((feature) => (
                    <div key={feature.title} className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">
                          <feature.icon size={24} className="text-purple-600" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 mb-1">{feature.title}</h3>
                        <p className="text-sm text-slate-600 leading-6">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* UOB One Bonus Guide */}
        <section className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Track Your UOB One Bonus Interest
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                See exactly how your bonus interest is calculated each month
              </p>
            </div>
            
            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-6">How UOB One Bonus Works</h3>
              <div className="space-y-5">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Salary Crediting</h4>
                    <p className="text-sm text-slate-600 leading-6">
                      Credit your salary (minimum SGD 1,800) to earn bonus interest. The converter identifies salary deposits and helps verify monthly crediting for bonus tier qualification.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Credit Card Spending</h4>
                    <p className="text-sm text-slate-600 leading-6">
                      Spend on eligible UOB credit cards to unlock higher bonus tiers. Track card payments and spending totals to maximize your bonus interest earnings.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Insurance & Investments</h4>
                    <p className="text-sm text-slate-600 leading-6">
                      Pay insurance premiums or make investments through UOB for additional bonus. Excel exports show these qualifying transactions clearly for verification.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-2xl p-6">
              <TrendingUp size={28} className="text-blue-700 mb-3" />
              <h3 className="font-bold text-blue-900 mb-2">
                Excel Export Shows Bonus Breakdown
              </h3>
              <p className="text-sm text-blue-800 leading-6">
                Your converted UOB statement clearly labels bonus interest credits. Use Excel formulas to calculate your effective interest rate and verify that you're meeting all bonus criteria each month. Perfect for optimizing your UOB One Account returns.
              </p>
            </div>
          </div>
        </section>

        {/* Download Instructions */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Download Your UOB Statement PDF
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

        {/* Example Output */}
        <section className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Example UOB Statement Export
              </h2>
              <p className="text-lg text-slate-600">
                Clean Excel format ready for analysis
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
                    ["15/12/2024", "GIRO - Salary from XYZ Corp", "—", "4,500.00", "9,230.00"],
                    ["16/12/2024", "UOB One Bonus Interest", "—", "95.50", "9,325.50"],
                    ["17/12/2024", "UOB PayNow to David Lee", "300.00", "—", "9,025.50"],
                    ["18/12/2024", "UOB Card Payment - Dining", "185.60", "—", "8,839.90"],
                    ["19/12/2024", "TMRW App Transfer", "1,000.00", "—", "7,839.90"],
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
                UOB Statement Conversion FAQ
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
        <section className="bg-gradient-to-br from-slate-900 to-slate-800 px-4 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Start Converting Your UOB Statements
            </h2>
            <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
              Whether you have UOB One, TMRW, or Business Banking accounts - convert to Excel in seconds. First preview is free.
            </p>
            <Link
              href="/app"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-slate-900 font-semibold rounded-xl shadow-lg hover:bg-slate-50 transition-all"
            >
              Upload UOB Statement Now
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Related Banks */}
        <section className="px-4 py-16">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-slate-600 mb-4">Also convert from:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {["dbs-bank", "posb-bank", "ocbc-bank", "standard-chartered-bank", "citibank-bank", "hsbc-bank"].map(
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
