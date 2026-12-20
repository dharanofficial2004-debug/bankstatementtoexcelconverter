import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { southAfricaBankMetadata } from "@/lib/southAfricaSeo";

export const metadata = southAfricaBankMetadata("Discovery Bank", "discovery-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "South Africa", item: `${siteUrl}/south-africa` },
    { "@type": "ListItem", position: 3, name: "Discovery Bank Statement to Excel", item: `${siteUrl}/south-africa/discovery-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Discovery Bank Statement to Excel Converter",
  url: `${siteUrl}/south-africa/discovery-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
  description: "Convert your Discovery Bank statement PDF to Excel or CSV. Extract transactions from your transaction or savings account and download a clean spreadsheet.",
  inLanguage: "en-ZA",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I download my Discovery Bank statement as a PDF?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Open the Discovery Bank App and log in. Navigate to your account, tap Statements, select the month you need, and download the PDF. Discovery Bank is a fully digital bank — all statement access is through the app. Contact Discovery Bank on 0860 07 46 357 if you have difficulty locating your statements.",
      },
    },
    {
      "@type": "Question",
      name: "Does my Discovery Bank statement include Vitality rewards transactions?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Discovery Bank is integrated with the Vitality rewards programme. Vitality-related cashback and rewards activity may appear in your transaction account statement as credits. These will be extracted along with your regular transactions when you convert the statement to Excel, allowing you to see the monetary value of your Vitality rewards over the period.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between my Discovery Bank transaction history and my monthly statement?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your transaction history is a live view of recent activity within the Discovery Bank App. Your monthly statement is a formal PDF document covering all transactions within a specific calendar month, including opening and closing balances. The monthly statement is the appropriate document to use for financial verification and for conversion to Excel.",
      },
    },
    {
      "@type": "Question",
      name: "Can I convert my Discovery Bank credit card statement to Excel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Discovery Bank credit card statements are separate from transaction account statements. You can download the credit card statement PDF separately from the Discovery Bank App and upload it to the converter. The column format will reflect the credit card statement structure, which differs from a transactional account statement.",
      },
    },
    {
      "@type": "Question",
      name: "How far back can I access Discovery Bank statements?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The statement history available via the Discovery Bank App has not been confirmed from official documentation. Contact Discovery Bank directly on 0860 07 46 357 to confirm how many months of historical statements are available for your account type.",
      },
    },
  ],
};

export default function DiscoveryBankPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-pink-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-pink-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/south-africa" className="hover:text-pink-700">South Africa</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Discovery Bank</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-pink-100 text-pink-800 rounded-full text-sm font-semibold mb-6">
            Discovery Bank Limited · Fully Digital · 0860 07 46 357
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Discovery Bank Statement to Excel
            <span className="block text-pink-700 mt-2">Convert Your Monthly Statement in Seconds</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-10 leading-relaxed">
            Discovery Bank Limited is South Africa&apos;s fully digital bank, integrated with the Vitality rewards programme. All banking is done through the Discovery Bank App — there are no physical branches. This guide explains how to download your monthly statement and convert it to Excel or CSV.
          </p>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-pink-700 text-white rounded-xl font-bold text-lg hover:bg-pink-800 transition-all shadow-xl">
            Convert your Discovery Bank statement →
          </Link>
        </div>
      </section>

      {/* Account types */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Discovery Bank Account Types and Statements</h2>
          <p className="text-gray-600 mb-8">Discovery Bank offers several account types, each with its own statement. Make sure you are downloading the correct one.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Transaction Account",
                desc: "Discovery Bank's everyday banking account for payments, debit orders, and transfers. Monthly statement PDF available via the app. This is the most common account to convert.",
                badge: "Most common",
                color: "pink",
              },
              {
                title: "Save Account",
                desc: "Discovery Bank's savings account, which may earn higher interest based on your Vitality status. Has its own statement separate from the transaction account.",
                badge: "Savings",
                color: "blue",
              },
              {
                title: "Credit Card",
                desc: "Separate product with its own monthly billing cycle and statement. Download separately from the Credit Card section of the Discovery Bank App.",
                badge: "Separate product",
                color: "gray",
              },
            ].map((card) => (
              <div key={card.title} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900">{card.title}</h3>
                  <span className={`px-2 py-1 text-xs rounded-lg font-medium ${card.color === "pink" ? "bg-pink-100 text-pink-800" : card.color === "blue" ? "bg-blue-100 text-blue-800" : "bg-gray-200 text-gray-700"}`}>{card.badge}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download guide */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">How to Download Your Discovery Bank Statement</h2>
          <div className="bg-white rounded-2xl p-8 border border-pink-100 shadow-sm mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
              <span className="text-2xl">📱</span> Discovery Bank App (only channel available)
            </h3>
            <ol className="space-y-4 text-sm text-gray-700">
              <li className="flex gap-3"><span className="text-pink-700 font-bold flex-shrink-0">1.</span> Open the Discovery Bank App and log in.</li>
              <li className="flex gap-3"><span className="text-pink-700 font-bold flex-shrink-0">2.</span> Tap on the account you need (Transaction Account or Save Account).</li>
              <li className="flex gap-3"><span className="text-pink-700 font-bold flex-shrink-0">3.</span> Navigate to <strong>Statements</strong>.</li>
              <li className="flex gap-3"><span className="text-pink-700 font-bold flex-shrink-0">4.</span> Select the month you need.</li>
              <li className="flex gap-3"><span className="text-pink-700 font-bold flex-shrink-0">5.</span> Tap <strong>Download</strong> to save the PDF to your device.</li>
            </ol>
            <div className="mt-5 p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">
              <strong>Note:</strong> Discovery Bank is 100% digital — there are no branches. All statement access is via the Discovery Bank App. Menu paths may vary by app version. Contact Discovery Bank on 0860 07 46 357 for assistance.
            </div>
          </div>
        </div>
      </section>

      {/* Transaction history vs statement */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Transaction History vs Monthly Statement</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-pink-50 rounded-2xl p-6 border-2 border-pink-200">
              <h3 className="font-bold text-gray-900 mb-3">Monthly Statement (PDF)</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">A formal document covering all transactions within a calendar month. Includes account details, opening balance, every transaction, Vitality cashback credits, and closing balance. Download as PDF from the app.</p>
              <span className="px-3 py-1 bg-pink-200 text-pink-800 text-xs rounded-full font-semibold">Use this for conversion</span>
            </div>
            <div className="bg-gray-50 rounded-2xl p-6 border-2 border-gray-200">
              <h3 className="font-bold text-gray-900 mb-3">Transaction History (In-App)</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">A live scrollable view of your recent transactions within the Discovery Bank App. This is not a formal monthly statement and cannot be downloaded as a structured PDF in the same way.</p>
              <span className="px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-full font-semibold">In-app viewing only</span>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion steps */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Three Steps to Convert Your Discovery Bank Statement</h2>
          <div className="space-y-6">
            {[
              { n: "01", t: "Download your monthly statement PDF from the app", d: "Open the Discovery Bank App, navigate to your account Statements, select the month, and download the PDF. Use the monthly statement PDF — not a screenshot of your transaction history." },
              { n: "02", t: "Upload to the converter", d: "Drag and drop the PDF into the converter. It reads your Discovery Bank statement and extracts transaction dates, descriptions, debits, credits in Rand, and running balances — including Vitality cashback credits." },
              { n: "03", t: "Review and download as Excel or CSV", d: "Review the extracted data in the preview. Export as .xlsx or .csv. The file is compatible with Excel, Google Sheets, and financial planning tools." },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-white rounded-2xl p-6 border border-pink-100 shadow-sm">
                <div className="flex-shrink-0 w-14 h-14 bg-pink-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-pink-700 text-white text-xl font-bold rounded-xl hover:bg-pink-800 transition-all shadow-xl">
              Convert your Discovery Bank statement →
            </Link>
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

      <section className="py-10 px-4 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-gray-500 mb-4">Related conversion guides:</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/south-africa" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-pink-50 hover:text-pink-700 transition-colors">← Back to South Africa bank converter</Link>
            <Link href="/south-africa/capitec-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-pink-50 hover:text-pink-700 transition-colors">Capitec statement to Excel</Link>
            <Link href="/south-africa/investec-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-pink-50 hover:text-pink-700 transition-colors">Investec statement to Excel</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
