import Link from "next/link";
import Script from "next/script";
import {
  ArrowRight,
  CheckCircle2,
  BookOpen,
  FileText,
  TrendingUp,
  Users,
  Clock,
  Zap,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { singaporeBanks } from "@/lib/singaporeBanks";
import { singaporeBankMetadata } from "@/lib/singaporeSeo";

const slug = "posb-bank";
const bank = singaporeBanks[slug];

export const metadata = singaporeBankMetadata(bank.name, slug);

const faqs = [
  {
    question: "How is POSB different from DBS for statement conversion?",
    answer:
      "POSB and DBS share the same digibank platform, so conversion works identically. Both use the same statement format and download process. This converter handles POSB Everyday Savings, eMadness, and Cashback Bonus statements seamlessly.",
  },
  {
    question: "Can I convert my POSB Everyday Savings account statement?",
    answer:
      "Yes. POSB Everyday Savings statements convert accurately with all transaction types including ATM withdrawals, GIRO payments, NETS purchases, and bonus interest credits. The Singapore date format and SGD amounts are preserved in the Excel export.",
  },
  {
    question: "Do POSB student account statements work?",
    answer:
      "Absolutely. POSB student accounts and youth savings accounts use the same statement format. The converter extracts transaction dates, descriptions, and amounts accurately regardless of account type.",
  },
  {
    question: "How long does POSB statement conversion take?",
    answer:
      "Digital POSB PDF statements typically process in 5–15 seconds. Scanned statements with OCR take 20–30 seconds. Multi-page statements may take slightly longer but rarely exceed 60 seconds total.",
  },
  {
    question: "Is POSB statement data kept secure during conversion?",
    answer:
      "Yes. All uploads use 256-bit SSL encryption. POSB statement files are automatically deleted within 1 hour and never stored permanently. Your financial data is never shared with third parties or used for AI training.",
  },
];

const guideSections = [
  {
    title: "Understanding POSB Statement Format",
    content:
      "POSB statements display transactions chronologically with dates in DD/MM/YYYY format. Each transaction shows a description, debit or credit amount in SGD, and running balance. Common transaction types include GIRO payments (salary, bills), ATM withdrawals, NETS purchases, FAST transfers, and PayNow transactions. Multi-page statements continue transaction sequences across pages without headers.",
  },
  {
    title: "Preparing Your POSB Statement for Conversion",
    content:
      "Download your POSB statement as PDF from digibank (not screenshots or printed copies). Ensure the PDF is not password-protected or corrupted. For scanned statements, use 300+ DPI resolution and ensure all text is legible. Keep statements under 20 MB. If you have multiple months, upload them separately for easier verification.",
  },
  {
    title: "Common POSB Transaction Types",
    content:
      "GIRO payments appear with the company or organisation name. NETS purchases show merchant names and sometimes locations. ATM withdrawals display the machine location code. PayNow transfers include recipient information and reference numbers. Bonus interest credits from POSB savings schemes are clearly labelled. Bill payments show the biller name and account reference.",
  },
  {
    title: "Verifying Extracted POSB Data",
    content:
      "Compare the opening balance in the Excel output with your POSB statement's starting balance. Check a few transaction dates and amounts randomly across the statement. Verify that GIRO payments match your known recurring payments. Ensure the closing balance matches. Look for any duplicate rows or missing page breaks. The live preview allows corrections before download.",
  },
  {
    title: "Using POSB Statements for Bookkeeping",
    content:
      "Export as CSV for direct import into Xero, MYOB, or QuickBooks Singapore edition. The clean column structure (Date, Description, Debit, Credit, Balance) maps easily to accounting software fields. Use Excel format if you need to add manual notes, categorise transactions, or create summaries. Keep the original POSB PDF alongside your converted spreadsheet for audit purposes.",
  },
  {
    title: "POSB Statement Security & Privacy",
    content:
      "Only upload POSB statements you're authorised to process. For business or client accounts, ensure you have proper permissions. The converter processes data securely but cannot verify document ownership. Keep downloaded Excel files secure and delete them when no longer needed. Never share POSB statement files via unsecured channels.",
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
      name: "POSB",
      item: "https://www.bankstatementtoexcelconverter.com/singapore/posb-bank-statement-to-excel",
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

export default function POSBBankPage() {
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
        {/* Hero - Guide-Focused Layout */}
        <section className="px-4 pt-28 pb-16 sm:pt-32 bg-gradient-to-b from-slate-50 to-white">
          <div className="mx-auto max-w-4xl">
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
                <li aria-current="page">POSB</li>
              </ol>
            </nav>
            
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-white text-sm font-semibold mb-6" style={{ backgroundColor: bank.color }}>
                <BookOpen size={14} />
                Complete Conversion Guide
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                POSB Bank Statement to Excel: Complete Guide
              </h1>
              
              <p className="text-lg text-slate-600 leading-8 max-w-3xl mx-auto mb-8">
                Step-by-step instructions for converting POSB Everyday Savings, eMadness, and Cashback Bonus account statements to Excel or CSV. Trusted by thousands of Singapore savers and businesses.
              </p>
              
              <Link
                href="/app"
                className="inline-flex items-center gap-2 px-8 py-3.5 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
                style={{ backgroundColor: bank.color }}
              >
                Start Converting POSB Statements
                <ArrowRight size={18} />
              </Link>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Clock, label: "Processing", value: "5–15 sec" },
                { icon: CheckCircle2, label: "Accuracy", value: "99%+" },
                { icon: Users, label: "Est. 1877", value: "Oldest SG Bank" },
                { icon: Zap, label: "Accounts", value: "4M+" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white border border-slate-200 rounded-xl p-4 text-center shadow-sm">
                  <stat.icon size={24} className="mx-auto mb-2 text-slate-400" />
                  <p className="text-xs text-slate-500 mb-1">{stat.label}</p>
                  <p className="text-lg font-bold text-slate-900">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Download Instructions */}
        <section className="px-4 py-20 sm:py-24 bg-slate-50 border-t border-slate-100">
          <div className="mx-auto max-w-5xl">
            <div className="mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4 text-center">
                Download Your POSB Statement
              </h2>
              <p className="text-lg text-slate-600 text-center max-w-2xl mx-auto">
                POSB uses DBS digibank platform for all online and mobile banking
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              {bank.downloadInstructions.map((method, i) => (
                <div key={i} className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold" style={{ backgroundColor: bank.color }}>
                      {i + 1}
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg">{method.title}</h3>
                  </div>
                  <ol className="space-y-3">
                    {method.steps.map((step, si) => (
                      <li key={si} className="flex gap-3 text-sm text-slate-700 leading-relaxed">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-semibold">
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
              <h3 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
                <FileText size={20} />
                POSB Account Types Supported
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
        </section>

        {/* Comprehensive Guide Sections */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                POSB Statement Conversion Guide
              </h2>
              <p className="text-lg text-slate-600">
                Everything you need to know for accurate POSB statement conversion
              </p>
            </div>
            
            <div className="space-y-8">
              {guideSections.map((section, index) => (
                <div key={section.title} className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-slate-700 font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-900 mb-3">
                        {section.title}
                      </h3>
                      <p className="text-slate-600 leading-7">
                        {section.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Uses */}
        <section className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                How Singapore Residents Use POSB Exports
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: TrendingUp,
                  title: "Personal Budget Tracking",
                  description:
                    "Track monthly expenses from POSB Everyday Savings accounts. Categorise NETS purchases, ATM withdrawals, and recurring GIRO payments. Perfect for personal finance management.",
                },
                {
                  icon: FileText,
                  title: "CPF & Investment Records",
                  description:
                    "Document POSB account activity for CPF contributions, housing loans, and investment tracking. Maintain clean records for retirement planning and financial reviews.",
                },
                {
                  icon: Users,
                  title: "Family Account Management",
                  description:
                    "Manage joint POSB accounts, track shared household expenses, and reconcile family transactions. Export statements for transparent financial discussions.",
                },
                {
                  icon: BookOpen,
                  title: "Student Account Records",
                  description:
                    "POSB student accounts are popular among young Singaporeans. Convert statements to track allowances, part-time income, and spending patterns for financial literacy.",
                },
                {
                  icon: CheckCircle2,
                  title: "Small Business Banking",
                  description:
                    "Many sole proprietors use POSB for business transactions. Export statements for bookkeeping, GST filing, and accounting records. Compatible with Singapore accounting software.",
                },
                {
                  icon: Clock,
                  title: "Historical Records",
                  description:
                    "Maintain long-term financial records from POSB accounts. Convert years of statements to Excel for loan applications, tax assessments, or personal archives.",
                },
              ].map((use) => (
                <div key={use.title} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                  <use.icon size={32} className="text-primary-600 mb-4" />
                  <h3 className="font-bold text-slate-900 mb-2">{use.title}</h3>
                  <p className="text-sm text-slate-600 leading-6">
                    {use.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                POSB Conversion Questions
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
        <section className="px-4 py-16 bg-gradient-to-br from-slate-900 to-slate-800">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Convert Your POSB Statement?
            </h2>
            <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
              Upload your POSB PDF now. First conversion includes free preview and export. No signup required to start.
            </p>
            <Link
              href="/app"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-slate-900 bg-white font-semibold rounded-xl shadow-lg hover:bg-slate-50 transition-all"
            >
              Upload POSB Statement PDF
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Related Banks */}
        <section className="px-4 py-16">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-slate-600 mb-4">Also convert statements from:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {["dbs-bank", "ocbc-bank", "uob-bank", "trust-bank", "gxs-bank"].map((otherSlug) => {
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
              })}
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
