import Link from "next/link";
import Script from "next/script";
import {
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  MapPin,
  DollarSign,
  Building2,
  Wallet,
  Users,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { singaporeBanks } from "@/lib/singaporeBanks";
import { singaporeBankMetadata } from "@/lib/singaporeSeo";

const slug = "maybank-bank";
const bank = singaporeBanks[slug];

export const metadata = singaporeBankMetadata(bank.name, slug);

const faqs = [
  {
    question: "How do I track Maybank iSAVvy high-interest savings?",
    answer:
      "Upload your Maybank iSAVvy statement PDF to the converter. It automatically extracts bonus interest credits and base interest, helping you verify your high-yield savings performance. The Excel export shows each interest payment separately, perfect for calculating your effective annual rate and comparing with other Singapore high-interest accounts.",
  },
  {
    question: "Can I convert Malaysia-Singapore remittance records?",
    answer:
      "Yes. Maybank specializes in cross-border banking between Malaysia and Singapore. The converter extracts international transfers with currency codes (SGD/MYR), exchange rates, and transfer fees. Essential for tracking remittances, expatriate salary payments, and cross-border family support transactions.",
  },
  {
    question: "Does it work with Maybank Islamic banking statements?",
    answer:
      "Absolutely. Maybank Islamic banking statements including Shariah-compliant accounts are fully supported. The converter extracts profit-sharing income, Qard financing transactions, and Islamic savings activities accurately while maintaining transaction descriptions for compliance verification.",
  },
  {
    question: "Can I extract JomPay payment transactions?",
    answer:
      "Yes. JomPay bill payment transactions are identified and extracted with biller names, reference numbers, and payment amounts. Perfect for tracking utility bills, telco payments, and other recurring expenses paid through Maybank's JomPay service.",
  },
  {
    question: "How accurate is Maybank2u SG transaction extraction?",
    answer:
      "The converter achieves 99%+ accuracy on Maybank2u Singapore transactions including online transfers, bill payments, and mobile banking activities. The live preview allows you to verify all digital banking transactions before downloading your Excel file.",
  },
  {
    question: "Is cross-border banking data secure during conversion?",
    answer:
      "Yes. All Maybank statement uploads use 256-bit SSL encryption regardless of whether they contain Singapore-only or Malaysia-Singapore transactions. Files are automatically deleted within 1 hour and your cross-border banking data is never shared with third parties.",
  },
];

const features = [
  {
    icon: TrendingUp,
    title: "iSAVvy High-Interest Tracking",
    desc: "Automatically identifies iSAVvy bonus interest and base interest credits. Track competitive savings rates (up to 3.68%) and verify monthly interest calculations.",
  },
  {
    icon: MapPin,
    title: "Malaysia-Singapore Transfers",
    desc: "Extract cross-border remittances with SGD/MYR currency tracking, exchange rate documentation, and transfer fee identification for expatriate banking.",
  },
  {
    icon: Building2,
    title: "SME Business Banking",
    desc: "Process Maybank Business Banking statements including GIRO collections, vendor payments, and payroll transactions for Singapore SMEs.",
  },
  {
    icon: DollarSign,
    title: "SaveUp Account Management",
    desc: "Convert SaveUp account statements tracking round-up savings, auto-transfers, and goal-based savings contributions for financial planning.",
  },
  {
    icon: Users,
    title: "Islamic Banking Support",
    desc: "Handle Maybank Islamic account statements with Shariah-compliant transaction extraction including profit-sharing and Qard financing.",
  },
  {
    icon: Wallet,
    title: "Foreign Currency Accounts",
    desc: "Support multi-currency accounts (SGD, MYR, USD) with proper currency code preservation and foreign exchange transaction tracking.",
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
      name: "Maybank Singapore",
      item: "https://www.bankstatementtoexcelconverter.com/singapore/maybank-bank-statement-to-excel",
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

export default function MaybankPage() {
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
        {/* Hero - Workflow Focused */}
        <section className="px-4 pt-28 pb-16 sm:pt-32 bg-gradient-to-br from-yellow-50 via-white to-slate-50">
          <div className="mx-auto max-w-6xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-600 text-center">
              <ol className="flex justify-center gap-2">
                <li><Link href="/" className="hover:text-primary-700">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/singapore" className="hover:text-primary-700">Singapore</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">Maybank</li>
              </ol>
            </nav>
            
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-white text-sm font-semibold mb-6" style={{ backgroundColor: bank.color }}>
                <MapPin size={14} />
                Malaysia's Largest Bank in Singapore
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                Maybank Singapore Statement to Excel
              </h1>
              
              <p className="text-xl text-slate-600 leading-8 max-w-3xl mx-auto mb-10">
                Convert Maybank iSAVvy, SaveUp, Business Banking, and Islamic account statements to Excel. Track high-interest savings, Malaysia-Singapore remittances, and cross-border transactions with precision.
              </p>
              
              <Link href="/app" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all mb-12" style={{ backgroundColor: bank.color }}>
                Upload Maybank Statement
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Feature Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {features.map((feature) => (
                <div key={feature.title} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-lg bg-yellow-50 flex items-center justify-center mb-4">
                    <feature.icon size={24} className="text-yellow-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-600 leading-6">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* iSAVvy Section */}
        <section className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Maybank iSAVvy High-Interest Tracking
              </h2>
              <p className="text-lg text-slate-600">
                Track one of Singapore's highest savings rates
              </p>
            </div>
            
            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-6">What is iSAVvy?</h3>
              <p className="text-slate-600 leading-7 mb-6">
                Maybank iSAVvy is a high-interest savings account offering competitive rates (up to 3.68% p.a.) with no conditions. Unlike other Singapore banks, you don't need to credit your salary, spend on credit cards, or buy insurance to earn bonus interest. It's straightforward high-yield savings.
              </p>
              
              <h4 className="font-bold text-slate-900 mb-4">Tracking iSAVvy in Excel</h4>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <CheckCircle2 size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-600 leading-6">
                    <strong>Interest Credits:</strong> The converter identifies iSAVvy interest credits as separate line items. See exactly how much you earned each month and calculate your effective annual rate.
                  </p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-600 leading-6">
                    <strong>No Conditions Verification:</strong> Unlike DBS Multiplier or UOB One, you don't need to verify salary credits or card spending. Just track your deposits and interest growth.
                  </p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-600 leading-6">
                    <strong>Comparison Analysis:</strong> Export to Excel to compare iSAVvy returns against other Singapore high-interest accounts like Trust Bank, GXS Bank, or standard savings rates.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cross-Border Section */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Malaysia-Singapore Cross-Border Banking
              </h2>
              <p className="text-lg text-slate-600">
                Seamless remittances between Singapore and Malaysia
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Singapore to Malaysia</h3>
                <p className="text-slate-600 mb-4 leading-7">
                  Maybank's cross-border platform makes SGD to MYR transfers straightforward. The converter extracts transfer amounts, exchange rates, and fees for complete remittance tracking.
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <span>SGD to MYR exchange rate documentation</span>
                  </div>
                  <div className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Transfer fee identification</span>
                  </div>
                  <div className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Beneficiary details preserved</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Malaysia to Singapore</h3>
                <p className="text-slate-600 mb-4 leading-7">
                  Receive funds from Malaysia easily. Track MYR to SGD conversions, salary crediting from Malaysian employers, and family support transactions.
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <span>MYR to SGD conversion tracking</span>
                  </div>
                  <div className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Malaysian salary deposit records</span>
                  </div>
                  <div className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 size={14} className="text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Family remittance documentation</span>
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
                Download Maybank Statements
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
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Example Maybank Excel Export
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
                    ["15/12/2024", "iSAVvy Bonus Interest", "—", "95.50", "12,450.00"],
                    ["16/12/2024", "Transfer to Malaysia (MYR 1500)", "1,480.00", "—", "10,970.00"],
                    ["17/12/2024", "JomPay - Utility Bill", "120.50", "—", "10,849.50"],
                    ["18/12/2024", "Business GIRO Collection", "—", "3,200.00", "14,049.50"],
                    ["19/12/2024", "Maybank2u Online Transfer", "500.00", "—", "13,549.50"],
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
        <section className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Maybank Conversion FAQ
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
        <section className="px-4 py-20 bg-gradient-to-br from-yellow-600 to-yellow-700">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Convert Your Maybank Statements
            </h2>
            <p className="text-lg text-yellow-100 mb-8 max-w-2xl mx-auto">
              iSAVvy, SaveUp, Business Banking, and cross-border transactions - all supported.
            </p>
            <Link href="/app" className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-yellow-900 font-semibold rounded-xl shadow-lg hover:bg-slate-50 transition-all">
              Upload Maybank Statement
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
