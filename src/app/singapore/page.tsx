import Link from "next/link";
import Script from "next/script";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Upload,
  ScanLine,
  Download,
  Shield,
  Zap,
  FileSpreadsheet,
  DollarSign,
  Clock,
  Lock,
} from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { singaporeBanks } from "@/lib/singaporeBanks";
import { singaporeMainMetadata } from "@/lib/singaporeSeo";

export const metadata = singaporeMainMetadata();

const singaporeBankSlugs = Object.keys(singaporeBanks);

const faqs = [
  {
    question: "How do I convert a Singapore bank statement to Excel?",
    answer:
      "Upload your bank statement PDF from DBS, POSB, OCBC, UOB, or any other Singapore bank. The converter uses AI to extract dates, descriptions, amounts and balances automatically. Preview the data in an editable spreadsheet, correct any errors, then export to Excel (.xlsx) or CSV format. The entire process takes less than 60 seconds.",
  },
  {
    question: "Which Singapore banks are supported?",
    answer:
      "The converter works with DBS Bank, POSB, OCBC Bank, UOB, Standard Chartered Singapore, Citibank Singapore, HSBC Singapore, Maybank Singapore, and digital banks Trust Bank, GXS Bank, MariBank, and Bank of China Singapore. It automatically detects the bank format and extracts SGD transactions accurately.",
  },
  {
    question: "Can I convert scanned Singapore bank statements?",
    answer:
      "Yes. The converter includes OCR (Optical Character Recognition) technology that reads scanned PDFs and image-based statements. For best results, ensure your scan is at least 300 DPI, clearly legible, and properly oriented. Processing time for scanned statements is typically 15–30 seconds.",
  },
  {
    question: "Is my Singapore bank statement data secure?",
    answer:
      "Yes. All uploads use 256-bit SSL encryption. Files are automatically deleted within 1 hour and never stored permanently. Your data is never shared with third parties or used to train AI models. The converter complies with Singapore data protection standards.",
  },
  {
    question: "What format does the Excel export use?",
    answer:
      "The Excel export includes columns for Date, Description, Debit (SGD), Credit (SGD), and Balance (SGD). The file has no merged cells, uses Singapore date format (DD/MM/YYYY), and includes proper number formatting with two decimal places for all amounts. It's ready for analysis or import into accounting software like Xero, QuickBooks, or MYOB.",
  },
  {
    question: "Can I use this for business accounts and GST filing?",
    answer:
      "Yes. The converter works with both personal and business bank statements from Singapore banks. Many small businesses and accounting firms use it to prepare transaction records for GST filing, bookkeeping, and financial reporting. However, always verify extracted data against the original statement for compliance purposes.",
  },
  {
    question: "How accurate is the SGD amount extraction?",
    answer:
      "The converter achieves 99%+ accuracy on digital PDFs and 95%+ on scanned statements. It correctly handles SGD currency formatting including thousands separators (e.g., 1,234.56) and identifies debits and credits accurately. The balance verification feature automatically flags any discrepancies for manual review.",
  },
  {
    question: "Can I convert multi-currency statements?",
    answer:
      "Yes. If your Singapore bank statement includes multiple currencies (SGD, USD, EUR, etc.), the converter will extract all transactions with their respective currencies. However, note that the primary focus is SGD transactions, and you should verify currency conversions and exchange rates in the preview before exporting.",
  },
  {
    question: "What's the difference between Excel and CSV exports?",
    answer:
      "Excel (.xlsx) preserves formatting, supports formulas, and is best for analysis in Microsoft Excel or Google Sheets. CSV is plain text format that's universally compatible with accounting software like Xero, MYOB, and QuickBooks. Both contain identical transaction data - choose based on your intended use.",
  },
  {
    question: "Do I need to sign up or create an account?",
    answer:
      "No signup is required to preview your converted statement. You can upload a PDF and see the extracted transactions immediately. Sign-in is only required when you're ready to download the Excel or CSV file. This keeps the initial conversion process fast and friction-free.",
  },
  {
    question: "How much does it cost?",
    answer:
      "The first conversion includes a full preview and export for free. After that, pricing is usage-based starting from SGD 1.50 for short statements. There's also a Monthly Unlimited plan and a one-time Lifetime Access option. No credit card required for the free preview.",
  },
  {
    question: "Can I convert CPF or investment account statements?",
    answer:
      "The converter is optimised for bank transaction statements (savings, current accounts). CPF statements and investment statements have different formats and may not convert accurately. For best results, use it with standard bank account statements from Singapore retail and business banks.",
  },
];

const steps = [
  {
    icon: Upload,
    title: "Upload Your Singapore Bank Statement",
    description:
      "Drag and drop your PDF statement from DBS, POSB, OCBC, UOB, or any other Singapore bank. Supports both digital PDFs and scanned documents. Maximum file size 20 MB.",
    color: "from-blue-500 to-blue-600",
    bgLight: "bg-blue-50",
  },
  {
    icon: ScanLine,
    title: "AI Extracts SGD Transactions",
    description:
      "Advanced AI reads your statement and identifies Date, Description, Debit, Credit, and Balance columns. Handles SGD formatting with thousands separators. Processing takes 5–30 seconds.",
    color: "from-violet-500 to-purple-600",
    bgLight: "bg-violet-50",
  },
  {
    icon: Download,
    title: "Export to Excel or CSV",
    description:
      "Download a clean spreadsheet with Singapore date format (DD/MM/YYYY) and SGD amounts. No merged cells, ready for Xero, MYOB, QuickBooks, or manual analysis.",
    color: "from-emerald-500 to-green-600",
    bgLight: "bg-emerald-50",
  },
];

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
  ],
};

export default function SingaporeMainPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.16),_transparent_42%),linear-gradient(135deg,_#f8fbff_0%,_#f3f8ff_52%,_#eef5ff_100%)] px-4 pb-16 pt-28 sm:pt-32 lg:pt-36">
          <div className="mx-auto max-w-6xl text-center">
            <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-600">
              <ol className="flex justify-center gap-2">
                <li>
                  <Link href="/" className="hover:text-primary-700">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">Singapore</li>
              </ol>
            </nav>
            
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3 py-1.5 text-sm font-medium text-primary-700">
              <Building2 size={15} aria-hidden="true" />
              Singapore Bank Statement Converter
            </div>
            
            <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Convert Singapore Bank Statements to{" "}
              <span className="gradient-text">Excel</span> Instantly
            </h1>
            
            <p className="mx-auto mb-8 mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              Upload PDFs from DBS, POSB, OCBC, UOB, and 8 more Singapore banks. AI extracts SGD transactions automatically. Export to Excel or CSV in one click.
            </p>
            
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
              <Link
                href="/app"
                className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base"
              >
                Upload Bank Statement PDF
                <ArrowRight size={18} />
              </Link>
              <a
                href="#banks"
                className="btn-ghost inline-flex items-center justify-center px-8 py-3.5 text-base"
              >
                View Supported Banks
              </a>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-slate-600">
              {[
                "No signup required",
                "SGD format supported",
                "99%+ accuracy",
                "Files deleted within 1 hour",
              ].map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-2 shadow-sm"
                >
                  <CheckCircle2 size={15} className="text-success-600" />
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                How It Works
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Three simple steps to convert any Singapore bank statement PDF into a clean Excel spreadsheet
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className="relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${step.bgLight} text-primary-600`}
                    >
                      <step.icon size={28} aria-hidden="true" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-5xl font-bold text-slate-200"
                    >
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-7">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Supported Banks */}
        <section id="banks" className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Supported Singapore Banks
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Convert statements from all major Singapore banks and digital banks. Click on any bank to see specific conversion instructions.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {singaporeBankSlugs.map((slug) => {
                const bank = singaporeBanks[slug];
                return (
                  <Link
                    key={slug}
                    href={`/singapore/${slug}-statement-to-excel`}
                    className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-primary-300 hover:shadow-md"
                  >
                    <span
                      className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg text-base font-bold text-white"
                      style={{ backgroundColor: bank.color }}
                    >
                      {bank.name.charAt(0)}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-slate-900 group-hover:text-primary-700 transition-colors">
                        {bank.name}
                      </h3>
                      <p className="text-sm text-slate-500">{bank.type}</p>
                    </div>
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="flex-shrink-0 text-slate-400 group-hover:text-primary-600 transition-colors"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Singapore Converter */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Why Singapore Businesses Trust This Converter
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Built specifically for Singapore bank formats, GST compliance, and local accounting workflows
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Zap,
                  color: "bg-amber-50 text-amber-600",
                  title: "Singapore Bank Format Recognition",
                  body: "Automatically detects DBS, POSB, OCBC, UOB, and other Singapore bank statement formats. Handles SGD currency formatting, local date formats (DD/MM/YYYY), and GIRO payment references.",
                },
                {
                  icon: CheckCircle2,
                  color: "bg-emerald-50 text-emerald-600",
                  title: "GST & Accounting Ready",
                  body: "Export formats work seamlessly with Xero, MYOB, QuickBooks Singapore edition. Clean column structure makes GST filing and bookkeeping straightforward for Singapore SMEs.",
                },
                {
                  icon: FileSpreadsheet,
                  color: "bg-blue-50 text-blue-600",
                  title: "Live Editable Preview",
                  body: "Review and edit every transaction before downloading. Fix any OCR errors, verify GIRO payments, and check SGD amounts match your records. No other converter offers this preview step.",
                },
                {
                  icon: Shield,
                  color: "bg-rose-50 text-rose-600",
                  title: "Singapore Data Privacy",
                  body: "256-bit SSL encryption on all uploads. Files automatically deleted within 1 hour. Never shared with third parties. Complies with Singapore Personal Data Protection Act (PDPA).",
                },
                {
                  icon: Clock,
                  color: "bg-violet-50 text-violet-600",
                  title: "Fast Processing",
                  body: "Digital PDFs processed in 5–15 seconds. Scanned statements with OCR take 15–30 seconds. No waiting, no queue. Get your Excel file immediately after conversion completes.",
                },
                {
                  icon: Lock,
                  color: "bg-teal-50 text-teal-600",
                  title: "Works with Scanned Statements",
                  body: "Advanced OCR reads scanned bank statements and image-based PDFs. Upload photos of physical statements and get accurate SGD transaction extraction with balance verification.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-100 bg-slate-50 p-6 hover:shadow-md transition-shadow duration-200"
                >
                  <card.icon
                    size={44}
                    className={`rounded-xl mb-4 p-3 ${card.color}`}
                  />
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-7">{card.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Singapore Use Cases */}
        <section className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Common Uses in Singapore
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                From sole proprietors to accounting firms — trusted for Singapore financial workflows
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  emoji: "📊",
                  title: "GST Filing & IRAS Submissions",
                  points: [
                    "Quarterly GST F5 returns preparation",
                    "Track GST-registered transactions",
                    "Organise expenses for IRAS documentation",
                    "Prepare audit trails for tax assessments",
                  ],
                },
                {
                  emoji: "🏢",
                  title: "SME Bookkeeping",
                  points: [
                    "Monthly bank reconciliation for Xero/MYOB",
                    "Match transactions to supplier invoices",
                    "Track business expenses by category",
                    "Prepare financial statements",
                  ],
                },
                {
                  emoji: "💼",
                  title: "Corporate Finance",
                  points: [
                    "Cash flow analysis and forecasting",
                    "Multi-account consolidation",
                    "Expense reporting and approvals",
                    "Inter-company transaction tracking",
                  ],
                },
                {
                  emoji: "🏠",
                  title: "Property & Mortgage Applications",
                  points: [
                    "Loan applications to Singapore banks",
                    "HDB flat purchase documentation",
                    "Private property mortgage statements",
                    "Proof of income for financial assessments",
                  ],
                },
                {
                  emoji: "👔",
                  title: "Accounting Professionals",
                  points: [
                    "Serve multiple SME clients efficiently",
                    "Standardised transaction format",
                    "Reduce manual data entry errors",
                    "Faster year-end closing process",
                  ],
                },
                {
                  emoji: "🔍",
                  title: "Audit & Compliance",
                  points: [
                    "Internal audit documentation",
                    "ACRA filing support documents",
                    "Corporate governance records",
                    "Financial due diligence preparation",
                  ],
                },
              ].map((uc) => (
                <div
                  key={uc.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="text-4xl mb-3">{uc.emoji}</div>
                  <h3 className="text-lg font-bold text-slate-900 mb-3">
                    {uc.title}
                  </h3>
                  <ul className="space-y-1.5">
                    {uc.points.map((pt) => (
                      <li key={pt} className="flex gap-2 text-sm text-slate-600">
                        <CheckCircle2
                          size={14}
                          className="text-emerald-500 flex-shrink-0 mt-0.5"
                        />
                        {pt}
                      </li>
                    ))}
                  </ul>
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
                Example Singapore Bank Statement Output
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                See how your Singapore bank statement converts into a clean, analysis-ready Excel format with SGD amounts
              </p>
            </div>
            
            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full min-w-[700px] text-sm border-collapse">
                <caption className="bg-slate-950 px-5 py-4 text-left font-medium text-white">
                  Example output — fictional data for illustration only
                </caption>
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    {["Date", "Description", "Debit (SGD)", "Credit (SGD)", "Balance (SGD)"].map(
                      (label) => (
                        <th
                          key={label}
                          scope="col"
                          className="px-4 py-3 font-semibold text-left"
                        >
                          {label}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody className="text-slate-700">
                  {[
                    ["15/12/2024", "GIRO - ABC Company Salary", "—", "5,500.00", "12,350.00"],
                    ["16/12/2024", "FAST Payment to John Tan", "150.00", "—", "12,200.00"],
                    ["17/12/2024", "NETS Purchase - Cold Storage", "85.60", "—", "12,114.40"],
                    ["18/12/2024", "PayNow Transfer - Mary Lim", "50.00", "—", "12,064.40"],
                    ["19/12/2024", "ATM Withdrawal", "200.00", "—", "11,864.40"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-slate-200">
                      {row.map((cell, index) => (
                        <td
                          key={index}
                          className={`px-4 py-4 ${index > 1 ? "tabular-nums" : ""}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-6 text-slate-600">
              Actual exports include proper SGD formatting with two decimal places, Singapore date format (DD/MM/YYYY), and clean columns ready for Xero, MYOB, or QuickBooks import.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-slate-50 px-4 py-20 sm:py-24 border-t border-slate-100">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-slate-600">
                Everything you need to know about converting Singapore bank statements
              </p>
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
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl rounded-3xl border border-primary-200 bg-gradient-to-br from-primary-50 via-white to-primary-50 p-8 shadow-sm sm:p-12 text-center">
            <DollarSign size={48} className="mx-auto mb-5 text-primary-600" />
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Start Converting Your Singapore Bank Statements
            </h2>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              First conversion is free with full preview and export. No credit card required. Upload your DBS, POSB, OCBC, UOB, or other Singapore bank statement PDF now.
            </p>
            <Link
              href="/app"
              className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base"
            >
              Upload Bank Statement PDF
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
