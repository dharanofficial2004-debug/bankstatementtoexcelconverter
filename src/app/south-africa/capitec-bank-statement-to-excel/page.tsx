import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { southAfricaBankMetadata } from "@/lib/southAfricaSeo";

export const metadata = southAfricaBankMetadata("Capitec", "capitec-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "South Africa", item: `${siteUrl}/south-africa` },
    { "@type": "ListItem", position: 3, name: "Capitec Statement to Excel", item: `${siteUrl}/south-africa/capitec-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Capitec Statement to Excel Converter",
  url: `${siteUrl}/south-africa/capitec-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
  description: "Convert your Capitec Bank statement PDF to Excel or CSV. Extract transactions from your Global One account and download a clean spreadsheet.",
  inLanguage: "en-ZA",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I get a PDF statement from the Capitec Bank App?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Open the Capitec Bank App and log in. Tap on your Global One account, navigate to Statements or Transaction History, select the period you need, and choose to download or share the statement as a PDF. Capitec also offers an email delivery option — you can request a statement to be sent to your registered email address. Contact Capitec on 0860 10 20 43 if you have difficulty.",
      },
    },
    {
      "@type": "Question",
      name: "What is Capitec's Global One account?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Global One account is Capitec's primary personal banking product. It combines savings and transactional banking in a single account — it is not a traditional cheque or current account. The account earns interest on the balance and can be used for everyday payments, debit orders, and transfers. All transactions appear in one statement.",
      },
    },
    {
      "@type": "Question",
      name: "Is the Capitec credit facility statement the same as the Global One statement?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The Capitec credit facility is a completely separate product from the Global One account. It has its own balance, transactions, and statement. If you need to convert your credit facility statement, download that document separately — do not combine it with your Global One account statement. The converter handles each PDF independently.",
      },
    },
    {
      "@type": "Question",
      name: "Can I share my Capitec statement securely for FICA or rental purposes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Capitec eStatements downloaded as PDF from the Capitec Bank App are accepted by many institutions for FICA verification, rental applications, and income verification. For uses requiring a stamped or certified statement, contact Capitec on 0860 10 20 43 or visit a branch to confirm what documentation they can provide.",
      },
    },
    {
      "@type": "Question",
      name: "How do I convert my Capitec statement to Excel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Download your Capitec Global One account statement as a PDF from the Capitec Bank App. Upload the PDF to our converter. The converter extracts each transaction — date, description, debit, credit, and balance — and produces an Excel or CSV file. Review the preview before downloading to confirm the data is accurate.",
      },
    },
  ],
};

export default function CapitecPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-purple-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-purple-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/south-africa" className="hover:text-purple-700">South Africa</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Capitec</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold mb-6">
            Capitec Bank Limited · 0860 10 20 43
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Capitec Bank Statement to Excel
            <span className="block text-purple-700 mt-2">Convert Your Global One Account Statement</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-6 leading-relaxed">
            Capitec Bank Limited is South Africa&apos;s largest retail bank by customer numbers. Its Global One account combines savings and transactional banking in a single account — not a traditional cheque account. This guide explains how to download your Capitec statement and convert it to Excel or CSV.
          </p>
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800 mb-8 max-w-3xl">
            <strong>Important:</strong> The Capitec Global One account and the Capitec credit facility are <strong>separate products with separate statements</strong>. This guide covers the Global One account only.
          </div>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-purple-700 text-white rounded-xl font-bold text-lg hover:bg-purple-800 transition-all shadow-xl">
            Convert your Capitec statement →
          </Link>
        </div>
      </section>

      {/* Global One explanation */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Understanding Capitec&apos;s Global One Account</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-purple-50 rounded-2xl p-7 border border-purple-100">
              <h3 className="font-bold text-gray-900 mb-4 text-lg">Global One Account</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-purple-600">✓</span> Capitec&apos;s primary personal banking product</li>
                <li className="flex gap-2"><span className="text-purple-600">✓</span> Combines savings and transactional features in one account</li>
                <li className="flex gap-2"><span className="text-purple-600">✓</span> Earns interest on your balance</li>
                <li className="flex gap-2"><span className="text-purple-600">✓</span> Used for everyday debit orders, purchases, and transfers</li>
                <li className="flex gap-2"><span className="text-purple-600">✓</span> Statement shows all debit and credit transactions in one place</li>
              </ul>
              <p className="mt-4 text-xs text-purple-700 font-semibold">This is what this guide and the converter cover.</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-7 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4 text-lg">Capitec Credit Facility</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-gray-500">•</span> A separate credit product with its own balance and statement</li>
                <li className="flex gap-2"><span className="text-gray-500">•</span> Not a cheque account or savings account</li>
                <li className="flex gap-2"><span className="text-gray-500">•</span> Has its own repayment schedule and interest charges</li>
                <li className="flex gap-2"><span className="text-gray-500">•</span> Download this statement separately if you need to convert it</li>
              </ul>
              <p className="mt-4 text-xs text-gray-500">Do not combine with the Global One statement.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Download guide */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">How to Download Your Capitec Statement</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-purple-100 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="text-2xl">📱</span> Capitec Bank App
              </h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-purple-700 font-bold">1.</span> Open the Capitec Bank App and log in.</li>
                <li className="flex gap-2"><span className="text-purple-700 font-bold">2.</span> Tap on your Global One account.</li>
                <li className="flex gap-2"><span className="text-purple-700 font-bold">3.</span> Navigate to <strong>Statements</strong> or <strong>Transaction History</strong>.</li>
                <li className="flex gap-2"><span className="text-purple-700 font-bold">4.</span> Select the period you need.</li>
                <li className="flex gap-2"><span className="text-purple-700 font-bold">5.</span> Choose to <strong>download</strong> or <strong>share</strong> the PDF.</li>
              </ol>
              <p className="mt-5 text-xs text-gray-500">Menu paths may vary by app version. Contact Capitec on 0860 10 20 43 if you cannot locate statements.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="text-2xl">📧</span> Email Statement Option
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">
                Capitec also allows you to request a statement to be sent to your registered email address. This can be a convenient option if you prefer to receive the PDF directly in your inbox rather than downloading from the app.
              </p>
              <p className="text-sm text-gray-700">
                Contact Capitec on <strong>0860 10 20 43</strong> or use the in-app messaging feature to request an emailed statement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion steps */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Three Steps to Convert Your Capitec Statement</h2>
          <div className="space-y-6">
            {[
              { n: "01", t: "Download your Global One statement PDF", d: "Use the Capitec Bank App to download your Global One account statement. Ensure you are downloading the account statement — not the credit facility statement — as these are separate documents." },
              { n: "02", t: "Upload to the converter", d: "Drag and drop your Capitec PDF into the converter. The converter reads the statement and extracts transaction dates, descriptions, debit and credit amounts in Rand, and your running balance." },
              { n: "03", t: "Review and download as Excel or CSV", d: "Check the extracted data in the preview table. Confirm that transaction amounts and dates match your original PDF. Export as .xlsx or .csv when satisfied." },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-purple-50 rounded-2xl p-6 border border-purple-100">
                <div className="flex-shrink-0 w-14 h-14 bg-purple-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-purple-700 text-white text-xl font-bold rounded-xl hover:bg-purple-800 transition-all shadow-xl">
              Convert your Capitec statement →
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
            <Link href="/south-africa" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-purple-50 hover:text-purple-700 transition-colors">← Back to South Africa bank converter</Link>
            <Link href="/south-africa/nedbank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-purple-50 hover:text-purple-700 transition-colors">Nedbank statement to Excel</Link>
            <Link href="/south-africa/discovery-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-purple-50 hover:text-purple-700 transition-colors">Discovery Bank statement to Excel</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
