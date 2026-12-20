import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { southAfricaBankMetadata } from "@/lib/southAfricaSeo";

export const metadata = southAfricaBankMetadata("Investec", "investec-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "South Africa", item: `${siteUrl}/south-africa` },
    { "@type": "ListItem", position: 3, name: "Investec Statement to Excel", item: `${siteUrl}/south-africa/investec-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Investec Statement to Excel Converter",
  url: `${siteUrl}/south-africa/investec-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
  description: "Convert your Investec Private Client bank statement PDF to Excel or CSV. Extract transactions and download a clean spreadsheet for personal finance or tax use.",
  inLanguage: "en-ZA",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I download my Investec bank statement as a PDF?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For Investec Private Client banking, log in to Investec Online (investec.com/en_za) or the Investec App. Navigate to Documents or Statements, select the account and period, and download the PDF. Menu paths may vary — contact Investec Private Client on +27 11 286 7000 if you cannot locate your statements.",
      },
    },
    {
      "@type": "Question",
      name: "Does this guide apply to Investec corporate or business banking?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. This guide covers Investec Private Client banking only. Investec's Corporate and Business banking clients use a separate platform with different workflows. If you are a corporate or business banking client, contact your Investec relationship manager or the corporate banking helpdesk for guidance on statement access.",
      },
    },
    {
      "@type": "Question",
      name: "What types of Investec accounts have downloadable PDF statements?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Investec Private Client accounts — including the Private Client cheque account and savings or notice deposit accounts — have PDF statements available via Investec Online and the Investec App. Each account has its own statement. Download statements separately per account if you need to convert multiple accounts.",
      },
    },
    {
      "@type": "Question",
      name: "Can I convert my Investec statement to Excel for tax or audit purposes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The converted Excel file is well suited for personal financial review, tax preparation, and internal record-keeping. For formal audit or legal purposes, use the original Investec PDF statement or request a certified or stamped statement from Investec directly. The Excel output from the converter is not a substitute for official bank documentation.",
      },
    },
    {
      "@type": "Question",
      name: "How do I access older Investec statements?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The statement history available via Investec Online and the Investec App varies and has not been confirmed from official documentation. For older statements beyond what is available digitally, contact Investec Private Client on +27 11 286 7000 or speak to your relationship manager, who can assist with historical statement requests.",
      },
    },
  ],
};

export default function InvestecPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-slate-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-slate-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/south-africa" className="hover:text-slate-700">South Africa</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Investec</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-slate-100 text-slate-800 rounded-full text-sm font-semibold mb-6">
            Investec Bank Limited · Private Client Banking · +27 11 286 7000
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Investec Bank Statement to Excel
            <span className="block text-slate-700 mt-2">Private Client Account Statement Guide</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-6 leading-relaxed">
            Investec Bank Limited serves high-net-worth private clients and corporate clients in South Africa. This guide covers <strong>Private Client banking only</strong>. Corporate and business banking clients use a separate platform not documented here.
          </p>
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800 mb-8 max-w-3xl">
            <strong>Scope of this guide:</strong> Investec Private Client banking (individual high-net-worth clients). Corporate and Business banking is out of scope — contact your relationship manager for corporate statement access.
          </div>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-slate-700 text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl">
            Convert your Investec statement →
          </Link>
        </div>
      </section>

      {/* Private vs Corporate distinction */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Investec Private Client vs Corporate Banking</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-50 rounded-2xl p-7 border-2 border-slate-300">
              <h3 className="font-bold text-gray-900 mb-4 text-lg">Private Client Banking ✓</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-green-600">✓</span> Individual high-net-worth personal clients</li>
                <li className="flex gap-2"><span className="text-green-600">✓</span> Private Client cheque account</li>
                <li className="flex gap-2"><span className="text-green-600">✓</span> Savings and notice deposit accounts</li>
                <li className="flex gap-2"><span className="text-green-600">✓</span> Statement access via Investec Online and Investec App</li>
              </ul>
              <p className="mt-4 text-xs text-slate-700 font-semibold">This guide covers this client type.</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-7 border-2 border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4 text-lg">Corporate and Business Banking ✗</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-gray-400">•</span> Corporate clients and businesses</li>
                <li className="flex gap-2"><span className="text-gray-400">•</span> Separate banking platform and portal</li>
                <li className="flex gap-2"><span className="text-gray-400">•</span> Different statement format and workflow</li>
                <li className="flex gap-2"><span className="text-gray-400">•</span> Contact your Investec relationship manager</li>
              </ul>
              <p className="mt-4 text-xs text-gray-500">Not covered by this guide.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Download guide */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">How to Download Your Investec Private Client Statement</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="text-2xl">💻</span> Investec Online
              </h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-slate-700 font-bold">1.</span> Go to <strong>investec.com/en_za</strong> and log in.</li>
                <li className="flex gap-2"><span className="text-slate-700 font-bold">2.</span> Navigate to <strong>Documents</strong> or <strong>Statements</strong>.</li>
                <li className="flex gap-2"><span className="text-slate-700 font-bold">3.</span> Select the account you need.</li>
                <li className="flex gap-2"><span className="text-slate-700 font-bold">4.</span> Choose the statement period.</li>
                <li className="flex gap-2"><span className="text-slate-700 font-bold">5.</span> Click <strong>Download</strong> to save the PDF.</li>
              </ol>
              <p className="mt-5 text-xs text-gray-500">Menu paths may vary. Contact +27 11 286 7000 if you have difficulty.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="text-2xl">📱</span> Investec App
              </h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-slate-700 font-bold">1.</span> Open the Investec App and log in.</li>
                <li className="flex gap-2"><span className="text-slate-700 font-bold">2.</span> Navigate to <strong>Accounts</strong>.</li>
                <li className="flex gap-2"><span className="text-slate-700 font-bold">3.</span> Select the relevant account.</li>
                <li className="flex gap-2"><span className="text-slate-700 font-bold">4.</span> Find <strong>Statements</strong> or <strong>Documents</strong>.</li>
                <li className="flex gap-2"><span className="text-slate-700 font-bold">5.</span> Select the period and download the PDF.</li>
              </ol>
              <p className="mt-5 text-xs text-gray-500">Menu paths may vary by app version.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion steps */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Three Steps to Convert Your Investec Statement</h2>
          <div className="space-y-6">
            {[
              { n: "01", t: "Download your Investec Private Client statement PDF", d: "Use Investec Online or the Investec App to download your account statement. Download each account separately if you need to convert multiple accounts. Use the original PDF — not a screenshot or scan." },
              { n: "02", t: "Upload to the converter", d: "Drag and drop the Investec PDF into the converter. The converter reads the statement and extracts transaction dates, descriptions, debit and credit amounts in Rand, and running balances." },
              { n: "03", t: "Review and download as Excel or CSV", d: "Review the extracted transactions in the preview. For tax or audit purposes, verify the data against your original PDF statement before using the Excel output. Export as .xlsx or .csv." },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-slate-50 rounded-2xl p-6 border border-slate-200">
                <div className="flex-shrink-0 w-14 h-14 bg-slate-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-slate-700 text-white text-xl font-bold rounded-xl hover:bg-slate-800 transition-all shadow-xl">
              Convert your Investec statement →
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
            <Link href="/south-africa" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-slate-50 hover:text-slate-700 transition-colors">← Back to South Africa bank converter</Link>
            <Link href="/south-africa/discovery-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-slate-50 hover:text-slate-700 transition-colors">Discovery Bank statement to Excel</Link>
            <Link href="/south-africa/standard-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-slate-50 hover:text-slate-700 transition-colors">Standard Bank statement to Excel</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
