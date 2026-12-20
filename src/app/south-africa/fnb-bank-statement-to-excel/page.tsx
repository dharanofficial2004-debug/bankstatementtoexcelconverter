import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { southAfricaBankMetadata } from "@/lib/southAfricaSeo";

export const metadata = southAfricaBankMetadata("FNB", "fnb-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "South Africa", item: `${siteUrl}/south-africa` },
    { "@type": "ListItem", position: 3, name: "FNB Statement to Excel", item: `${siteUrl}/south-africa/fnb-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FNB Statement to Excel Converter",
  url: `${siteUrl}/south-africa/fnb-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
  description: "Convert your FNB bank statement PDF to Excel or CSV. Extract transactions automatically and download a clean spreadsheet.",
  inLanguage: "en-ZA",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I get my FNB bank statement as a PDF?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Open the FNB App and log in. Go to your account, tap Statements, select the month or date range, and download the PDF. Via FNB Online Banking, navigate to Statements under your account and download the relevant period. Menu paths may vary — contact FNB on 087 575 9404 if you have difficulty finding statements.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between an FNB eStatement and transaction history?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An FNB eStatement is a formal monthly PDF statement that covers all activity in a billing period, including opening and closing balances. It is the standard document used for financial verification. Transaction history is an online view of recent activity that may not constitute a formal bank statement and may not include the same level of detail.",
      },
    },
    {
      "@type": "Question",
      name: "Can I convert my FNB credit card statement to Excel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "FNB credit card statements are separate from cheque or savings account statements and are accessed through a different section of the FNB App and Online Banking. You can upload an FNB credit card statement PDF to the converter. The extracted columns will reflect the credit card statement format, which differs from a transactional account statement.",
      },
    },
    {
      "@type": "Question",
      name: "How far back can I access FNB statements?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The statement history available via the FNB App and Online Banking varies by account type and has not been confirmed from official FNB documentation. Up to 24 months is commonly cited by users, but this cannot be guaranteed. Contact FNB directly on 087 575 9404 to confirm the statement history available for your specific account.",
      },
    },
    {
      "@type": "Question",
      name: "Is the FNB App the only way to download my statement PDF?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. FNB eStatements are available through both the FNB App and FNB Online Banking via a web browser. If you cannot access statements through one channel, try the other. FNB also offers email delivery of monthly statements. For stamped statements, you will need to visit an FNB branch.",
      },
    },
  ],
};

export default function FNBPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-orange-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-orange-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/south-africa" className="hover:text-orange-700">South Africa</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">FNB</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-semibold mb-6">
            FirstRand Bank Limited, trading as FNB · 087 575 9404
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            FNB Bank Statement to Excel
            <span className="block text-orange-700 mt-2">Export Your FNB eStatement in Seconds</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-10 leading-relaxed">
            First National Bank (FNB), a division of FirstRand Bank Limited, is one of South Africa&apos;s leading digital banks. The FNB App provides comprehensive statement access. This guide explains how to download your FNB eStatement and convert it to Excel or CSV.
          </p>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-orange-700 text-white rounded-xl font-bold text-lg hover:bg-orange-800 transition-all shadow-xl">
            Convert your FNB statement →
          </Link>
        </div>
      </section>

      {/* Download guide */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">How to Download Your FNB Statement</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-orange-50 rounded-2xl p-8 border border-orange-100">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="text-2xl">📱</span> FNB App
              </h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-orange-700 font-bold">1.</span> Open the FNB App and log in.</li>
                <li className="flex gap-2"><span className="text-orange-700 font-bold">2.</span> Tap on the account you need.</li>
                <li className="flex gap-2"><span className="text-orange-700 font-bold">3.</span> Select <strong>Statements</strong>.</li>
                <li className="flex gap-2"><span className="text-orange-700 font-bold">4.</span> Choose the month or date range.</li>
                <li className="flex gap-2"><span className="text-orange-700 font-bold">5.</span> Tap <strong>Download</strong> or <strong>Share</strong> and save the PDF to your device.</li>
              </ol>
              <p className="mt-5 text-xs text-gray-500">Menu paths may vary by app version. Contact FNB on 087 575 9404 if you cannot locate your statements.</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="text-2xl">💻</span> FNB Online Banking
              </h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-gray-600 font-bold">1.</span> Go to <strong>fnb.co.za</strong> and log in.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">2.</span> Select the account from your dashboard.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">3.</span> Navigate to <strong>Statements</strong>.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">4.</span> Select the statement period.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">5.</span> Click <strong>Download</strong> to save the PDF.</li>
              </ol>
              <p className="mt-5 text-xs text-gray-500">FNB also offers email delivery of monthly statements. Contact 087 575 9404 for assistance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statement types */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">FNB Statement Types — Key Distinctions</h2>
          <p className="text-gray-600 mb-8">Understanding what document you have is important before converting.</p>
          <div className="space-y-5">
            {[
              {
                title: "Monthly eStatement (PDF)",
                desc: "Your full monthly account statement covering all transactions in a billing period, including opening and closing balances. Available from the FNB App and Online Banking. This is the document the converter is designed to process.",
                tag: "Recommended for conversion",
                tagColor: "green",
              },
              {
                title: "Transaction History",
                desc: "An online list of recent transactions viewable within the FNB App or Online Banking. This may not be downloadable as a formal PDF statement and may not constitute an official bank statement for third-party use.",
                tag: "Online view only",
                tagColor: "gray",
              },
              {
                title: "Proof of Payment",
                desc: "A per-transaction document confirming a specific payment was made. Generated automatically after a payment and downloadable as a PDF. This is not a full bank statement — it covers a single transaction only.",
                tag: "Single transaction",
                tagColor: "gray",
              },
              {
                title: "Credit Card Statement",
                desc: "FNB credit card statements are separate from cheque or savings account statements. Accessed through the Credit Card section of the FNB App. The PDF format and column structure differ from a transactional account statement.",
                tag: "Separate product",
                tagColor: "orange",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-6 border border-gray-200 flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                    <span className={`px-2 py-1 text-xs rounded-lg font-medium ${item.tagColor === "green" ? "bg-green-100 text-green-800" : item.tagColor === "orange" ? "bg-orange-100 text-orange-800" : "bg-gray-100 text-gray-700"}`}>
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion steps */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Convert Your FNB Statement in Three Steps</h2>
          <div className="space-y-6">
            {[
              { n: "01", t: "Download and upload your FNB eStatement", d: "Download your monthly eStatement PDF from the FNB App or Online Banking. Drag and drop it into the converter. Use the original PDF — not a screenshot or printed scan — for best results." },
              { n: "02", t: "Review the extracted data", d: "The converter extracts transaction dates, descriptions, debit amounts, credit amounts, and running balances. Review the preview table against your original statement to confirm accuracy." },
              { n: "03", t: "Download your Excel or CSV file", d: "Export as .xlsx or .csv. The file contains standard columns compatible with Excel, Google Sheets, and South African accounting software." },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-orange-50 rounded-2xl p-6 border border-orange-100">
                <div className="flex-shrink-0 w-14 h-14 bg-orange-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-orange-700 text-white text-xl font-bold rounded-xl hover:bg-orange-800 transition-all shadow-xl">
              Convert your FNB statement →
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
            <Link href="/south-africa" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-orange-50 hover:text-orange-700 transition-colors">← Back to South Africa bank converter</Link>
            <Link href="/south-africa/standard-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-orange-50 hover:text-orange-700 transition-colors">Standard Bank statement to Excel</Link>
            <Link href="/south-africa/absa-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-orange-50 hover:text-orange-700 transition-colors">Absa statement to Excel</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
