import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { southAfricaBankMetadata } from "@/lib/southAfricaSeo";

export const metadata = southAfricaBankMetadata("Nedbank", "nedbank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "South Africa", item: `${siteUrl}/south-africa` },
    { "@type": "ListItem", position: 3, name: "Nedbank Statement to Excel", item: `${siteUrl}/south-africa/nedbank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Nedbank Statement to Excel Converter",
  url: `${siteUrl}/south-africa/nedbank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
  description: "Convert your Nedbank bank statement PDF to Excel or CSV. Extract transactions automatically and download a clean spreadsheet.",
  inLanguage: "en-ZA",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I download my Nedbank statement as a PDF?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Open the Nedbank Money app and log in. Navigate to your account, then tap Statements or eStatements. Select the month or period you need and download the PDF. Via Nedbank Online Banking, go to Accounts, select your account, then find Statements or Documents and download the relevant period. Contact Nedbank on 0860 555 111 if you cannot locate your statements.",
      },
    },
    {
      "@type": "Question",
      name: "What is the Nedbank Money app and how does it differ from Online Banking?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Nedbank Money app is Nedbank's official mobile banking application for smartphones. It offers account management, payments, and statement access on the go. Nedbank Online Banking is the browser-based platform accessible from a computer via nedbank.co.za. Both provide access to eStatements, but the interface and navigation differ. The Nedbank Money app is generally more convenient for downloading individual monthly statements.",
      },
    },
    {
      "@type": "Question",
      name: "How many months of Nedbank statements can I access?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The statement retention period available via the Nedbank Money app and Online Banking has not been confirmed from official Nedbank documentation. Up to 12 months is commonly referenced, but this may vary by account type. Contact Nedbank on 0860 555 111 or visit a branch to confirm how far back your statement history is available digitally.",
      },
    },
    {
      "@type": "Question",
      name: "Can I convert my Nedbank credit card statement to Excel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nedbank credit card statements are separate from cheque or savings account statements and are accessed through the Credit Card section of the Nedbank Money app or Online Banking. You can upload a Nedbank credit card statement PDF to the converter. The column format will reflect the credit card statement structure rather than a transactional account statement.",
      },
    },
    {
      "@type": "Question",
      name: "What fields does the Nedbank statement PDF contain?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nedbank eStatements typically contain your account holder name, account number, statement period, opening balance, a list of all transactions (each with date, description, debit amount, credit amount, and running balance), and closing balance. All amounts are in South African Rand. The converter extracts these fields into a structured Excel spreadsheet.",
      },
    },
  ],
};

export default function NedbankPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-green-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-green-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/south-africa" className="hover:text-green-700">South Africa</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Nedbank</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold mb-6">
            Nedbank Limited · 0860 555 111
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Nedbank Statement to Excel
            <span className="block text-green-700 mt-2">Download and Convert Your Nedbank eStatement</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-10 leading-relaxed">
            Nedbank Limited is one of South Africa&apos;s four largest banks, offering a comprehensive range of personal banking products. The Nedbank Money app and Online Banking both provide access to digital eStatements. This guide explains how to download your Nedbank statement as a PDF and convert it to Excel.
          </p>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-green-700 text-white rounded-xl font-bold text-lg hover:bg-green-800 transition-all shadow-xl">
            Convert your Nedbank statement →
          </Link>
        </div>
      </section>

      {/* Download guide */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">How to Download Your Nedbank Statement</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-green-50 rounded-2xl p-8 border border-green-100">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="text-2xl">📱</span> Nedbank Money App
              </h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-green-700 font-bold">1.</span> Open the Nedbank Money app and log in.</li>
                <li className="flex gap-2"><span className="text-green-700 font-bold">2.</span> Tap on the account you need.</li>
                <li className="flex gap-2"><span className="text-green-700 font-bold">3.</span> Look for <strong>Statements</strong> or <strong>eStatements</strong>.</li>
                <li className="flex gap-2"><span className="text-green-700 font-bold">4.</span> Select the month or period.</li>
                <li className="flex gap-2"><span className="text-green-700 font-bold">5.</span> Tap <strong>Download</strong> or <strong>Share</strong> and save the PDF.</li>
              </ol>
              <p className="mt-5 text-xs text-gray-500">Menu paths may vary. Contact Nedbank on 0860 555 111 if you have difficulty locating statements.</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="text-2xl">💻</span> Nedbank Online Banking
              </h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-gray-600 font-bold">1.</span> Go to <strong>nedbank.co.za</strong> and log in to Online Banking.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">2.</span> Navigate to <strong>Accounts</strong>.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">3.</span> Select the relevant account.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">4.</span> Find <strong>eStatements</strong> or <strong>Documents</strong>.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">5.</span> Select the period and click <strong>Download</strong>.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Transaction history vs statement */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Transaction History vs Full Monthly Statement</h2>
          <p className="text-gray-600 mb-8">These are two different things in Nedbank&apos;s digital banking — make sure you have the right document before converting.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6 border-2 border-green-200">
              <h3 className="font-bold text-gray-900 mb-3">Monthly eStatement (Full Statement)</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">A formal PDF statement covering all transactions in a calendar month. Includes your account details, opening balance, every debit and credit, and closing balance. This is the document most suitable for conversion and for submission to third parties.</p>
              <span className="px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full font-semibold">Use this for conversion</span>
            </div>
            <div className="bg-white rounded-2xl p-6 border-2 border-gray-200">
              <h3 className="font-bold text-gray-900 mb-3">Transaction History</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">An online view of recent account activity within the app or online banking. This is not a formal monthly statement and may not include all the same information. It may not be acceptable as a formal bank statement by third parties.</p>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-semibold">Online reference only</span>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion steps */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Three Steps to Convert Your Nedbank Statement</h2>
          <div className="space-y-6">
            {[
              { n: "01", t: "Download your monthly eStatement PDF", d: "Use the Nedbank Money app or Online Banking to download your monthly eStatement. Make sure you download the full monthly statement (PDF) rather than viewing transaction history online." },
              { n: "02", t: "Upload to the converter", d: "Drag and drop your Nedbank PDF into the converter. The converter reads the statement format and extracts dates, descriptions, debits, credits, and balances from each transaction." },
              { n: "03", t: "Review and download Excel", d: "Check the extracted data in the preview. All amounts are in South African Rand. Export as .xlsx or .csv when you are satisfied the data is correct." },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-green-50 rounded-2xl p-6 border border-green-100">
                <div className="flex-shrink-0 w-14 h-14 bg-green-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-green-700 text-white text-xl font-bold rounded-xl hover:bg-green-800 transition-all shadow-xl">
              Convert your Nedbank statement →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-5">
            {faqSchema.mainEntity.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3">{faq.name}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{faq.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 px-4 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-gray-500 mb-4">Related conversion guides:</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/south-africa" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-green-50 hover:text-green-700 transition-colors">← Back to South Africa bank converter</Link>
            <Link href="/south-africa/absa-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-green-50 hover:text-green-700 transition-colors">Absa statement to Excel</Link>
            <Link href="/south-africa/capitec-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-green-50 hover:text-green-700 transition-colors">Capitec statement to Excel</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
