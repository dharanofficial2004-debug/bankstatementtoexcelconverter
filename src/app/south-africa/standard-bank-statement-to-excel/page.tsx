import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { southAfricaBankMetadata } from "@/lib/southAfricaSeo";

export const metadata = southAfricaBankMetadata("Standard Bank", "standard-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "South Africa", item: `${siteUrl}/south-africa` },
    { "@type": "ListItem", position: 3, name: "Standard Bank Statement to Excel", item: `${siteUrl}/south-africa/standard-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Standard Bank Statement to Excel Converter",
  url: `${siteUrl}/south-africa/standard-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
  description: "Convert your Standard Bank eStatement PDF to Excel or CSV. Extract transactions automatically and download a clean spreadsheet.",
  inLanguage: "en-ZA",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I download my Standard Bank eStatement as a PDF?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Log in to the Standard Bank Mobile Banking App, navigate to Accounts, select the account you need, tap Statements, choose the month, and download the PDF. Via Online Banking, go to Accounts, then eStatements, select the period and download. Menu paths may vary by app version — contact Standard Bank on 0860 123 000 if you cannot locate statements.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between a Standard Bank eStatement and a stamped bank statement?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An eStatement is a digital PDF available free from the app or online banking. A stamped statement is a printed statement bearing the bank's official stamp, obtained at a Standard Bank branch, and may incur a service fee. Stamped statements are typically required for formal purposes such as rental applications or loan approvals.",
      },
    },
    {
      "@type": "Question",
      name: "Can I convert my Standard Bank credit card statement separately?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Standard Bank credit card statements are managed through a separate section of the app and online banking, distinct from cheque or savings account statements. You can upload a Standard Bank credit card statement PDF to the converter, but be aware the column format will differ from a transactional account statement.",
      },
    },
    {
      "@type": "Question",
      name: "How many months of Standard Bank statements can I download?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The number of months available via the app and online banking has not been confirmed from official Standard Bank documentation. Commonly, online banking allows access to 12–24 months of statements, but this may vary by account type. Contact Standard Bank on 0860 123 000 to confirm the statement history available for your specific account.",
      },
    },
    {
      "@type": "Question",
      name: "Does my Standard Bank statement PDF work with the converter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The converter is designed to handle Standard Bank eStatement PDFs downloaded from the app or online banking. For best results, use the original PDF downloaded directly from Standard Bank rather than a printed and scanned copy. Scanned statements can also be processed but may require manual review of the extracted data.",
      },
    },
  ],
};

export default function StandardBankPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/south-africa" className="hover:text-blue-700">South Africa</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Standard Bank</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-6">
            Standard Bank of South Africa Limited · 0860 123 000
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Standard Bank Statement to Excel
            <span className="block text-blue-700 mt-2">Download and Convert Your eStatement</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-10 leading-relaxed">
            Standard Bank is one of South Africa&apos;s largest banks, serving personal and business customers across the country. This guide explains how to download your Standard Bank eStatement as a PDF and convert it to Excel or CSV using our secure, browser-based converter.
          </p>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-blue-700 text-white rounded-xl font-bold text-lg hover:bg-blue-800 transition-all shadow-xl">
            Convert your statement now →
          </Link>
        </div>
      </section>

      {/* Download guide — App */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">How to Download Your Standard Bank Statement</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="text-2xl">📱</span> Standard Bank Mobile Banking App
              </h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-blue-700 font-bold">1.</span> Open the Standard Bank Mobile Banking App and log in.</li>
                <li className="flex gap-2"><span className="text-blue-700 font-bold">2.</span> Tap <strong>Accounts</strong> from the bottom navigation or home screen.</li>
                <li className="flex gap-2"><span className="text-blue-700 font-bold">3.</span> Select the account you need a statement for.</li>
                <li className="flex gap-2"><span className="text-blue-700 font-bold">4.</span> Tap <strong>Statements</strong> or look for a document icon.</li>
                <li className="flex gap-2"><span className="text-blue-700 font-bold">5.</span> Select the month or date range.</li>
                <li className="flex gap-2"><span className="text-blue-700 font-bold">6.</span> Tap <strong>Download</strong> or <strong>View</strong> to open the PDF, then save it to your device.</li>
              </ol>
              <p className="mt-5 text-xs text-gray-500 leading-relaxed">Menu paths are based on publicly available information and may vary by app version. Contact Standard Bank on <strong>0860 123 000</strong> if you cannot locate your statements.</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="text-2xl">💻</span> Standard Bank Online Banking
              </h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-gray-600 font-bold">1.</span> Go to <strong>standardbank.co.za</strong> and log in to Online Banking.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">2.</span> Navigate to <strong>Accounts</strong>.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">3.</span> Select the relevant account.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">4.</span> Look for <strong>eStatements</strong> or <strong>Documents</strong>.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">5.</span> Select the statement period and click <strong>Download</strong> to save the PDF.</li>
              </ol>
              <p className="mt-5 text-xs text-gray-500 leading-relaxed">Menu paths may vary. If you have difficulty finding your statements, call Standard Bank on 0860 123 000 or visit a branch.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statement types */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Understanding Standard Bank Statement Types</h2>
          <p className="text-gray-600 mb-8">Not all Standard Bank statement documents are the same. It is important to know which type you need before downloading.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "eStatement (PDF)",
                items: [
                  "Full monthly account statement",
                  "Available free from app and online banking",
                  "Covers your cheque or savings account",
                  "Suitable for most personal and financial use",
                ],
                note: "This is the document the converter works with.",
                highlight: true,
              },
              {
                title: "Stamped Statement",
                items: [
                  "Printed statement with the bank's official stamp",
                  "Available from Standard Bank branches only",
                  "May incur a branch service fee",
                  "Required for some formal or legal purposes",
                ],
                note: "Cannot be obtained digitally. Requires a branch visit.",
                highlight: false,
              },
              {
                title: "Transaction History",
                items: [
                  "List of recent transactions viewable online",
                  "May not constitute a formal bank statement",
                  "Not always downloadable as a full PDF",
                  "Useful for quick reference only",
                ],
                note: "May not be accepted as a formal statement by third parties.",
                highlight: false,
              },
            ].map((card) => (
              <div key={card.title} className={`rounded-2xl p-6 border-2 ${card.highlight ? "border-blue-300 bg-blue-50" : "border-gray-200 bg-white"}`}>
                <h3 className="font-bold text-gray-900 mb-4">{card.title}</h3>
                <ul className="space-y-2 mb-4">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-gray-600 text-sm">
                      <span className="text-green-600 mt-0.5">✓</span>{item}
                    </li>
                  ))}
                </ul>
                <p className={`text-xs ${card.highlight ? "text-blue-700 font-semibold" : "text-gray-500"}`}>{card.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion walkthrough */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Convert Your Standard Bank Statement in Three Steps</h2>
          <div className="space-y-6">
            {[
              { n: "01", t: "Upload your Standard Bank PDF", d: "Download your eStatement from the Standard Bank app or online banking, then drag and drop the PDF into the converter or click to browse. The converter accepts Standard Bank eStatement PDFs from cheque and savings accounts." },
              { n: "02", t: "Review the extracted transactions", d: "The converter automatically extracts transaction dates, descriptions, debit amounts, credit amounts, and balances from your statement. Review the preview to verify the data matches your original statement before downloading." },
              { n: "03", t: "Download as Excel or CSV", d: "Export your statement as an .xlsx Excel file or .csv spreadsheet. The standard column layout includes Date, Description, Debits, Credits, and Balance, and is compatible with Excel, Google Sheets, and accounting software." },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-blue-50 rounded-2xl p-6 border border-blue-100">
                <div className="flex-shrink-0 w-14 h-14 bg-blue-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-blue-700 text-white text-xl font-bold rounded-xl hover:bg-blue-800 transition-all shadow-xl">
              Convert your Standard Bank statement →
            </Link>
          </div>
        </div>
      </section>

      {/* PDF notes */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">What the Converter Extracts from Standard Bank PDFs</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "Transaction date", desc: "The date each transaction was processed, in South African date format." },
              { title: "Transaction description", desc: "The description or reference as it appears on your statement, including payment references and merchant names." },
              { title: "Debit amount", desc: "Money leaving your account — payments, transfers out, fees, and debit orders." },
              { title: "Credit amount", desc: "Money entering your account — salary deposits, transfers in, and refunds." },
              { title: "Running balance", desc: "Your account balance after each transaction, in South African Rand (ZAR)." },
              { title: "Account details", desc: "Account holder name, account number, and statement period from the statement header." },
            ].map((field) => (
              <div key={field.title} className="bg-white rounded-xl p-5 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2">{field.title}</h3>
                <p className="text-gray-600 text-sm">{field.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-5">
            {faqSchema.mainEntity.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3">{faq.name}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{faq.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal links */}
      <section className="py-10 px-4 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-gray-500 mb-4">Related conversion guides:</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/south-africa" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-blue-50 hover:text-blue-700 transition-colors">← Back to South Africa bank converter</Link>
            <Link href="/south-africa/fnb-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-blue-50 hover:text-blue-700 transition-colors">FNB statement to Excel</Link>
            <Link href="/south-africa/absa-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-blue-50 hover:text-blue-700 transition-colors">Absa statement to Excel</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
