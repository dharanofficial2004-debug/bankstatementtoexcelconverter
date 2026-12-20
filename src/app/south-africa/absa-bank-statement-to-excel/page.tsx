import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { southAfricaBankMetadata } from "@/lib/southAfricaSeo";

export const metadata = southAfricaBankMetadata("Absa", "absa-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "South Africa", item: `${siteUrl}/south-africa` },
    { "@type": "ListItem", position: 3, name: "Absa Statement to Excel", item: `${siteUrl}/south-africa/absa-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Absa Statement to Excel Converter",
  url: `${siteUrl}/south-africa/absa-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
  description: "Convert your Absa bank statement PDF to Excel or CSV. Extract transactions automatically and download a clean spreadsheet.",
  inLanguage: "en-ZA",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I download my Absa bank statement PDF?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Open the Absa Banking App and log in. Navigate to your account, then tap eStatements or Statements. Select the month you need and download the PDF. Via Absa Online Banking, go to Accounts, select your account, then Statements and download the relevant period. Contact Absa on 0860 008 600 if you have difficulty.",
      },
    },
    {
      "@type": "Question",
      name: "What is a stamped Absa statement and when do I need one?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A stamped Absa statement is a printed bank statement bearing the bank's official stamp, obtained at an Absa branch. It is typically required when you need formal proof of your bank account activity — for rental applications, visa applications, loan approvals, or legal processes. A stamped statement carries more official weight than a digital eStatement for these purposes.",
      },
    },
    {
      "@type": "Question",
      name: "Can I get a stamped statement from the Absa Banking App?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Stamped statements are physical documents and can only be obtained at an Absa branch. The Absa Banking App and Online Banking provide digital eStatements (PDFs), which are not stamped. If you need a stamped statement, visit your nearest Absa branch with your ID. A service fee may apply — contact Absa on 0860 008 600 for current pricing.",
      },
    },
    {
      "@type": "Question",
      name: "Can I convert my Absa credit card statement to Excel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absa credit card statements are separate from cheque or savings account statements and are accessed through the Credit Card section of the Absa Banking App and Online Banking. You can upload an Absa credit card statement PDF to the converter, but be aware that the column format differs from a transactional account statement.",
      },
    },
    {
      "@type": "Question",
      name: "How do I access older Absa bank statements?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The number of months available via the Absa Banking App and Online Banking has not been confirmed from official documentation. If you need statements older than what is available digitally, contact Absa on 0860 008 600 or visit a branch to request historical statements. Additional charges may apply for older records.",
      },
    },
  ],
};

export default function AbsaPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-red-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-red-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/south-africa" className="hover:text-red-700">South Africa</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Absa</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-red-100 text-red-800 rounded-full text-sm font-semibold mb-6">
            Absa Bank Limited · 0860 008 600
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Absa Bank Statement to Excel
            <span className="block text-red-700 mt-2">Convert Your Absa eStatement or Stamped Statement</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-10 leading-relaxed">
            Absa Bank Limited is one of South Africa&apos;s largest financial services groups. The Absa Banking App provides quick access to eStatements for personal accounts. This guide explains how to download your Absa statement as a PDF and what to do if you need a stamped statement.
          </p>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-red-700 text-white rounded-xl font-bold text-lg hover:bg-red-800 transition-all shadow-xl">
            Convert your Absa statement →
          </Link>
        </div>
      </section>

      {/* Download guide */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">How to Download Your Absa Statement</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-red-50 rounded-2xl p-8 border border-red-100">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="text-2xl">📱</span> Absa Banking App
              </h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-red-700 font-bold">1.</span> Open the Absa Banking App and log in.</li>
                <li className="flex gap-2"><span className="text-red-700 font-bold">2.</span> Tap on the account you need.</li>
                <li className="flex gap-2"><span className="text-red-700 font-bold">3.</span> Look for <strong>eStatements</strong> or <strong>Statements</strong>.</li>
                <li className="flex gap-2"><span className="text-red-700 font-bold">4.</span> Select the statement period.</li>
                <li className="flex gap-2"><span className="text-red-700 font-bold">5.</span> Tap <strong>Download</strong> and save the PDF to your device.</li>
              </ol>
              <p className="mt-5 text-xs text-gray-500">Menu paths may vary by app version. Contact Absa on 0860 008 600 if you cannot locate your statements.</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="text-2xl">💻</span> Absa Online Banking
              </h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-gray-600 font-bold">1.</span> Go to <strong>absa.co.za</strong> and log in.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">2.</span> Navigate to <strong>Accounts</strong>.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">3.</span> Select the relevant account.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">4.</span> Find <strong>Statements</strong> or <strong>Documents</strong>.</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">5.</span> Select the period and click <strong>Download</strong>.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Stamped statement */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">eStatements vs Stamped Statements — When You Need Each</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border-2 border-green-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Absa eStatement (PDF)</h3>
              <ul className="space-y-3 text-sm text-gray-700 mb-5">
                <li className="flex gap-2"><span className="text-green-600">✓</span> Free from the Absa Banking App or Online Banking</li>
                <li className="flex gap-2"><span className="text-green-600">✓</span> Covers your full monthly transaction history</li>
                <li className="flex gap-2"><span className="text-green-600">✓</span> Suitable for personal budgeting and Excel conversion</li>
                <li className="flex gap-2"><span className="text-green-600">✓</span> Accepted by many institutions for financial verification</li>
              </ul>
              <p className="text-xs text-green-700 font-semibold">This is what the converter processes.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 border-2 border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Absa Stamped Statement</h3>
              <ul className="space-y-3 text-sm text-gray-700 mb-5">
                <li className="flex gap-2"><span className="text-gray-500">•</span> Printed statement with the bank&apos;s official stamp</li>
                <li className="flex gap-2"><span className="text-gray-500">•</span> Available from Absa branches only — not digitally</li>
                <li className="flex gap-2"><span className="text-gray-500">•</span> May incur a branch service fee (contact 0860 008 600)</li>
                <li className="flex gap-2"><span className="text-gray-500">•</span> Required for visa applications, formal loan approvals, legal processes</li>
              </ul>
              <p className="text-xs text-gray-500">Cannot be obtained via the app or online banking.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion steps */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Convert Your Absa Statement in Three Steps</h2>
          <div className="space-y-6">
            {[
              { n: "01", t: "Download your Absa eStatement PDF", d: "Use the Absa Banking App or Online Banking to download your monthly eStatement as a PDF. Use the original digital PDF — not a printed or scanned copy — for the most accurate conversion results." },
              { n: "02", t: "Upload and extract transactions", d: "Drag the PDF into the converter or click to browse. The converter reads your Absa statement and extracts transaction dates, descriptions, debits, credits, and running balances in Rand." },
              { n: "03", t: "Download as Excel or CSV", d: "Review the extracted data in the preview, then export as .xlsx or .csv. The output is compatible with Excel, Google Sheets, and accounting applications." },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-red-50 rounded-2xl p-6 border border-red-100">
                <div className="flex-shrink-0 w-14 h-14 bg-red-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-red-700 text-white text-xl font-bold rounded-xl hover:bg-red-800 transition-all shadow-xl">
              Convert your Absa statement →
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
            <Link href="/south-africa" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-red-50 hover:text-red-700 transition-colors">← Back to South Africa bank converter</Link>
            <Link href="/south-africa/fnb-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-red-50 hover:text-red-700 transition-colors">FNB statement to Excel</Link>
            <Link href="/south-africa/nedbank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-red-50 hover:text-red-700 transition-colors">Nedbank statement to Excel</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
