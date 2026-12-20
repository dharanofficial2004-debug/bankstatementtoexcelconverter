import Link from "next/link";
import Script from "next/script";
import {
  ArrowRight,
  CheckCircle2,
  Upload,
  ScanLine,
  Download,
  Shield,
  Clock,
  Sparkles,
  FileSpreadsheet,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { singaporeBanks } from "@/lib/singaporeBanks";
import { singaporeBankMetadata } from "@/lib/singaporeSeo";

const slug = "dbs-bank";
const bank = singaporeBanks[slug];

export const metadata = singaporeBankMetadata(bank.name, slug);

const faqs = [
  {
    question: "How do I download my DBS Bank statement as a PDF?",
    answer:
      "Log in to DBS digibank (online or mobile app), select your account, click 'View e-Statement', choose the statement period, and download the PDF. DBS provides statements for savings, current, credit card, and business accounts.",
  },
  {
    question: "Can I convert DBS Multiplier account statements?",
    answer:
      "Yes. The converter works with all DBS account types including DBS Multiplier, DBS Treasures, DBS Vickers, and DBS Business Banking accounts. It automatically extracts SGD transactions with proper debit and credit separation.",
  },
  {
    question: "Does it work with scanned DBS statements?",
    answer:
      "Yes. The converter includes OCR technology that reads scanned DBS statements. For best results, ensure your scan is clear, properly oriented, and at least 300 DPI. Processing time for scanned statements is typically 20–30 seconds.",
  },
  {
    question: "How accurate is DBS statement conversion?",
    answer:
      "The converter achieves 99%+ accuracy on digital DBS PDFs. It correctly handles SGD formatting, GIRO payments, FAST transfers, PayNow transactions, and NETS purchases. The live preview allows you to verify and correct any extraction errors before downloading.",
  },
  {
    question: "Can I use this for DBS business accounts and GST filing?",
    answer:
      "Absolutely. Many Singapore SMEs and accounting firms use this converter for DBS Business Banking statements. The Excel export format works seamlessly with Xero, MYOB, and QuickBooks Singapore edition for GST filing and bookkeeping.",
  },
];

const steps = [
  {
    icon: Upload,
    title: "Upload DBS Statement",
    description:
      "Upload your DBS Bank PDF statement downloaded from digibank. Works with all DBS account types — Multiplier, Treasures, Business Banking, credit cards. Supports both digital and scanned PDFs up to 20 MB.",
  },
  {
    icon: ScanLine,
    title: "AI Extracts Transactions",
    description:
      "Advanced AI reads your DBS statement format and extracts dates, descriptions (GIRO, PayNow, FAST, NETS), debits, credits, and running balances. Handles multi-page statements and SGD currency formatting automatically.",
  },
  {
    icon: FileSpreadsheet,
    title: "Review & Edit Preview",
    description:
      "See all extracted DBS transactions in a live editable spreadsheet. Verify GIRO payment references, check PayNow transfers, and ensure amounts match. Edit any OCR errors before proceeding.",
  },
  {
    icon: Download,
    title: "Export to Excel or CSV",
    description:
      "Download your clean DBS statement as Excel (.xlsx) or CSV. Singapore date format (DD/MM/YYYY), SGD amounts with two decimals, no merged cells. Ready for Xero, MYOB, QuickBooks, or analysis.",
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
      name: "DBS Bank",
      item: "https://www.bankstatementtoexcelconverter.com/singapore/dbs-bank-statement-to-excel",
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

export default function DBSBankPage() {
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
        {/* Hero Section - Conversion-Focused */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-red-50 px-4 pb-16 pt-28 sm:pt-32">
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
                <li aria-current="page">DBS Bank</li>
              </ol>
            </nav>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-white text-sm font-semibold mb-6"
                  style={{ backgroundColor: bank.color }}
                >
                  <Sparkles size={14} />
                  Singapore's Largest Bank
                </div>
                
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
                  Convert{" "}
                  <span style={{ color: bank.color }}>DBS Bank</span>{" "}
                  Statements to Excel
                </h1>
                
                <p className="text-lg text-slate-600 mb-6 leading-8">
                  Upload your DBS digibank statement PDF and get a clean Excel spreadsheet in seconds. Works with DBS Multiplier, Treasures, Business Banking, and all DBS account types. Fast SGD transaction extraction with live preview.
                </p>
                
                <div className="flex flex-wrap gap-3 mb-8">
                  {[
                    "DBS Multiplier supported",
                    "GIRO & PayNow recognised",
                    "99%+ accuracy",
                    "Xero/MYOB ready",
                  ].map((b) => (
                    <span
                      key={b}
                      className="flex items-center gap-1.5 text-sm text-slate-600 bg-white border border-slate-200 rounded-full px-3 py-1.5"
                    >
                      <CheckCircle2 size={14} className="text-green-500" />
                      {b}
                    </span>
                  ))}
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/app"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl"
                    style={{ backgroundColor: bank.color }}
                  >
                    Upload DBS Statement
                    <ArrowRight size={18} />
                  </Link>
                  <a
                    href="#how-to-download"
                    className="btn-ghost inline-flex items-center justify-center px-7 py-3.5"
                  >
                    Download Instructions
                  </a>
                </div>
              </div>
              
              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                  <Clock size={32} className="text-green-600 mb-3" />
                  <p className="text-2xl font-bold text-slate-900 mb-1">5–15s</p>
                  <p className="text-sm text-slate-600">Processing time</p>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                  <Shield size={32} className="text-blue-600 mb-3" />
                  <p className="text-2xl font-bold text-slate-900 mb-1">256-bit</p>
                  <p className="text-sm text-slate-600">SSL encryption</p>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                  <CheckCircle2 size={32} className="text-emerald-600 mb-3" />
                  <p className="text-2xl font-bold text-slate-900 mb-1">99%+</p>
                  <p className="text-sm text-slate-600">Accuracy rate</p>
                </div>
                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                  <FileSpreadsheet size={32} className="text-violet-600 mb-3" />
                  <p className="text-2xl font-bold text-slate-900 mb-1">Excel</p>
                  <p className="text-sm text-slate-600">& CSV export</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works - 4 Steps */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                How DBS Statement Conversion Works
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Four simple steps from DBS PDF to Excel spreadsheet
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-lg">
                    {index + 1}
                  </div>
                  <step.icon size={32} className="text-primary-600 mb-4" />
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-6">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DBS Download Instructions */}
        <section id="how-to-download" className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                How to Download Your DBS Statement PDF
              </h2>
              <p className="text-lg text-slate-600">
                Step-by-step instructions for DBS digibank online and mobile app
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {bank.downloadInstructions.map((method, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
                >
                  <h3 className="font-bold text-slate-900 text-lg mb-5 pb-3 border-b border-slate-100">
                    {method.title}
                  </h3>
                  <ol className="space-y-4">
                    {method.steps.map((step, si) => (
                      <li
                        key={si}
                        className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed"
                      >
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
            
            <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-6">
              <h3 className="font-bold text-blue-900 mb-2">
                DBS Account Types Supported
              </h3>
              <div className="grid sm:grid-cols-2 gap-3 text-sm text-blue-800">
                {bank.statementFormats.map((format) => (
                  <div key={format} className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-blue-600 flex-shrink-0" />
                    {format}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* DBS-Specific Features */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Built for DBS Statement Formats
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Recognises DBS-specific transaction types and formats
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "GIRO Payments",
                  description:
                    "Automatically extracts GIRO payment references, company names, and amounts. Perfect for tracking recurring salary credits, insurance premiums, and bill payments.",
                },
                {
                  title: "PayNow Transfers",
                  description:
                    "Recognises PayNow transactions with recipient details and reference numbers. Essential for tracking P2P transfers and business payments.",
                },
                {
                  title: "FAST Transfers",
                  description:
                    "Handles FAST (Fast and Secure Transfers) with bank codes and recipient information. Useful for inter-bank transaction tracking.",
                },
                {
                  title: "NETS Purchases",
                  description:
                    "Extracts NETS debit purchases with merchant names and locations. Helps track point-of-sale transactions and daily expenses.",
                },
                {
                  title: "DBS Multiplier Bonus",
                  description:
                    "Identifies bonus interest credits for DBS Multiplier accounts. Makes it easy to verify monthly bonus earnings.",
                },
                {
                  title: "ATM Withdrawals",
                  description:
                    "Captures ATM withdrawal locations and transaction IDs. Useful for cash flow tracking and petty cash reconciliation.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="font-bold text-slate-900 mb-2">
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

        {/* Example Output */}
        <section className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Example DBS Statement Output
              </h2>
              <p className="text-lg text-slate-600">
                See how your DBS statement converts to Excel format
              </p>
            </div>
            
            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-md">
              <table className="w-full min-w-[700px] text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    {["Date", "Description", "Debit (SGD)", "Credit (SGD)", "Balance (SGD)"].map(
                      (label) => (
                        <th key={label} className="px-4 py-3 font-semibold text-left">
                          {label}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody className="bg-white text-slate-700">
                  {[
                    ["15/12/2024", "GIRO - XYZ Pte Ltd Salary", "—", "5,800.00", "15,230.00"],
                    [
                      "16/12/2024",
                      "PayNow Transfer to John Tan",
                      "200.00",
                      "—",
                      "15,030.00",
                    ],
                    [
                      "17/12/2024",
                      "FAST Transfer to OCBC",
                      "1,000.00",
                      "—",
                      "14,030.00",
                    ],
                    [
                      "18/12/2024",
                      "NETS Purchase - NTUC FairPrice",
                      "125.80",
                      "—",
                      "13,904.20",
                    ],
                    [
                      "20/12/2024",
                      "DBS Multiplier Bonus Interest",
                      "—",
                      "45.50",
                      "13,949.70",
                    ],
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
            
            <div className="mt-6 text-center">
              <Link
                href="/app"
                className="inline-flex items-center gap-2 px-7 py-3 text-white font-semibold rounded-xl shadow-lg"
                style={{ backgroundColor: bank.color }}
              >
                Convert Your DBS Statement
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                DBS Statement Conversion FAQ
              </h2>
            </div>
            
            <div className="space-y-5">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="text-lg font-bold text-slate-900 mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-slate-600 leading-7">{faq.answer}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-10 text-center">
              <p className="text-slate-600 mb-4">
                Have more questions? Visit our{" "}
                <Link href="/singapore" className="text-primary-600 hover:underline font-medium">
                  Singapore converter page
                </Link>{" "}
                or{" "}
                <Link href="/app" className="text-primary-600 hover:underline font-medium">
                  try the converter now
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Other Singapore Banks */}
        <section className="bg-slate-50 px-4 py-16 border-t border-slate-100">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Also Convert Statements From:
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {["posb-bank", "ocbc-bank", "uob-bank", "standard-chartered-bank", "citibank-bank", "hsbc-bank"].map(
                (otherSlug) => {
                  const otherBank = singaporeBanks[otherSlug];
                  return (
                    <Link
                      key={otherSlug}
                      href={`/singapore/${otherSlug}`}
                      className="px-5 py-2 bg-white border border-slate-200 rounded-full text-sm text-slate-700 font-medium hover:border-primary-300 hover:text-primary-700 transition-all shadow-sm"
                    >
                      {otherBank.name}
                    </Link>
                  );
                }
              )}
            </div>
            <p className="mt-6">
              <Link
                href="/singapore"
                className="text-primary-600 hover:underline font-medium"
              >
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
