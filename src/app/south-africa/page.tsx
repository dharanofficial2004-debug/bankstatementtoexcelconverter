import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { southAfricaMainMetadata } from "@/lib/southAfricaSeo";
import { southAfricaBanks } from "@/lib/southAfricaBanks";

export const metadata = southAfricaMainMetadata();

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "South Africa Bank Statement to Excel", item: `${siteUrl}/south-africa` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "South Africa Bank Statement to Excel Converter",
  url: `${siteUrl}/south-africa`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "ZAR" },
  description: "Convert South African bank statement PDFs to Excel or CSV. Supports Standard Bank, FNB, Absa, Nedbank, Capitec, Discovery Bank and Investec.",
  inLanguage: "en-ZA",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do I download my bank statement as a PDF in South Africa?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most South African banks provide eStatements (electronic PDF statements) through their mobile banking apps and online banking portals. Log in to your bank's app or website, navigate to Accounts or Statements, select the month you need, and download the PDF. The exact steps vary by bank — see the individual bank guides on this page for step-by-step instructions.",
      },
    },
    {
      "@type": "Question",
      name: "Can I convert any South African bank statement to Excel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Our converter works with PDF bank statements from most South African banks, including Standard Bank, FNB, Absa, Nedbank, Capitec, Discovery Bank, and Investec. Upload your eStatement PDF and the converter extracts transaction dates, descriptions, debits, credits, and balances into a clean Excel or CSV file. Results may vary depending on the PDF format used by your bank.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between an eStatement and a stamped statement?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An eStatement is a digital PDF copy of your bank statement, available free from your bank's app or online banking. A stamped statement is a printed statement bearing an official bank stamp, obtained from a branch, often for use as proof of income or for legal or rental purposes. eStatements are suitable for most personal finance uses. Stamped statements may be required by some institutions and may incur a branch service fee.",
      },
    },
    {
      "@type": "Question",
      name: "Is my bank statement data safe when converting to Excel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. All conversion processing happens entirely in your browser. Your PDF file is not uploaded to any server — it stays on your device throughout the conversion. No banking data is stored, logged, or transmitted anywhere. The file is cleared from memory when you close the browser tab.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use the converted Excel file for SARS tax purposes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The converted Excel file is useful for organising and reviewing your own financial records. For official SARS submissions, we recommend using the original PDF eStatement or a stamped bank statement as your primary document. The Excel file can help you categorise income and expenses before completing your tax return.",
      },
    },
  ],
};

const big4Slugs = [
  "standard-bank-statement-to-excel",
  "fnb-bank-statement-to-excel",
  "absa-bank-statement-to-excel",
  "nedbank-statement-to-excel",
];

const digitalSlugs = [
  "capitec-bank-statement-to-excel",
  "discovery-bank-statement-to-excel",
  "investec-bank-statement-to-excel",
];

export default function SouthAfricaHubPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-green-50 via-white to-yellow-50 pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold mb-6">
            Supports 7 South African Banks
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Convert South African Bank Statements to Excel
            <span className="block text-green-700 mt-2">Fast, Secure, Free to Try</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
            Upload your eStatement PDF from Standard Bank, FNB, Absa, Nedbank, Capitec, Discovery Bank, or Investec. Our converter automatically extracts every transaction — dates, descriptions, amounts in Rand, and balances — into a clean Excel or CSV spreadsheet within seconds.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/app"
              className="px-10 py-4 bg-green-700 text-white rounded-xl font-bold text-lg hover:bg-green-800 transition-all shadow-xl"
            >
              Convert your statement now — it&apos;s free
            </Link>
            <Link
              href="/pdf-to-excel-bank-statement"
              className="px-10 py-4 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold text-lg hover:border-green-700 hover:text-green-700 transition-all"
            >
              How it works
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 px-4 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Banks supported", value: "7" },
            { label: "Conversion time", value: "< 15 sec" },
            { label: "Data security", value: "Local only" },
            { label: "Cost", value: "Free trial" },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-4 bg-green-50 rounded-2xl">
              <div className="text-3xl font-bold text-green-700 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Big 4 */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Big Four Banks</h2>
            <p className="text-gray-600">South Africa&apos;s four largest retail banks — Standard Bank, FNB, Absa, and Nedbank</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {big4Slugs.map((slug) => {
              const bank = southAfricaBanks[slug];
              return (
                <Link
                  key={slug}
                  href={`/south-africa/${slug}`}
                  className="group block bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-green-300 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-xl font-bold text-gray-900 group-hover:text-green-700 transition-colors">
                        {bank.name}
                      </div>
                      <div className="text-sm text-gray-500 mt-1">{bank.fullName}</div>
                    </div>
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-lg flex-shrink-0">
                      PDF eStatement
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mb-3">
                    <span className="font-medium">App: </span>{bank.appName}
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    <span className="font-medium">Helpline: </span>{bank.hotline}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {bank.statementTypes.slice(0, 2).map((type) => (
                      <span key={type} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg">
                        {type}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 text-sm text-green-700 font-medium group-hover:underline">
                    View conversion guide →
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Digital and specialist banks */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Digital and Specialist Banks</h2>
            <p className="text-gray-600">Capitec, Discovery Bank, and Investec — each with distinct statement workflows</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {digitalSlugs.map((slug) => {
              const bank = southAfricaBanks[slug];
              return (
                <Link
                  key={slug}
                  href={`/south-africa/${slug}`}
                  className="group block bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-yellow-400 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-xl font-bold text-gray-900 group-hover:text-yellow-700 transition-colors">
                        {bank.name}
                      </div>
                      <div className="text-xs text-gray-500 mt-1 leading-snug">{bank.fullName}</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mb-3">
                    <span className="font-medium">App: </span>{bank.appName}
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    <span className="font-medium">Helpline: </span>{bank.hotline}
                  </div>
                  <div className="mt-4 text-sm text-yellow-700 font-medium group-hover:underline">
                    View conversion guide →
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">How to Convert a Bank Statement to Excel</h2>
          <div className="space-y-6">
            {[
              { n: "01", t: "Download your eStatement", d: "Log in to your bank&apos;s app or online banking. Navigate to Statements, select the month you need, and download the PDF. See the individual bank guides below for specific steps." },
              { n: "02", t: "Upload to the converter", d: "Click &apos;Convert your statement&apos; above, then drag and drop your PDF or click to browse. The converter accepts PDF eStatements from all major South African banks." },
              { n: "03", t: "Review the extracted data", d: "The converter extracts transaction dates, descriptions, debit and credit amounts (in Rand), and running balances. Review the preview to check accuracy before downloading." },
              { n: "04", t: "Download your Excel file", d: "Export as .xlsx (Excel) or .csv. The standard column format is compatible with Excel, Google Sheets, and accounting software." },
              { n: "05", t: "Your data stays private", d: "All processing happens in your browser. Your PDF is never uploaded to any server. Nothing is retained after you close the tab." },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-14 h-14 bg-green-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">
                  {item.n}
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/app"
              className="inline-flex items-center px-12 py-5 bg-green-700 text-white text-xl font-bold rounded-xl hover:bg-green-800 transition-all shadow-xl"
            >
              Convert your statement now →
            </Link>
          </div>
        </div>
      </section>

      {/* What is an eStatement */}
      <section className="py-16 px-4 bg-green-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">eStatements, Stamped Statements, and Transaction History — What&apos;s the Difference?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "eStatement (PDF)",
                desc: "A digital PDF copy of your monthly bank statement. Available free from your bank&apos;s app or online banking. Includes all transactions for the period, your opening and closing balance, and your account details. Suitable for most personal finance uses.",
                badge: "Most common",
              },
              {
                title: "Stamped Statement",
                desc: "A printed statement bearing the bank&apos;s official stamp, obtained at a branch. Required by some landlords, employers, or legal processes as proof of income or account status. May incur a branch service fee. Cannot be obtained digitally.",
                badge: "Branch only",
              },
              {
                title: "Transaction History",
                desc: "An online view or export of your recent transactions. May not include all the same information as a full monthly statement. Useful for quick reference but may not be accepted as a formal bank statement by third parties.",
                badge: "Online view",
              },
            ].map((card) => (
              <div key={card.title} className="bg-white rounded-2xl p-6 shadow-sm border border-green-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900">{card.title}</h3>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-lg">{card.badge}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqSchema.mainEntity.map((faq, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-7 border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.name}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-green-700 to-green-900">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to convert your bank statement?</h2>
          <p className="text-green-100 text-xl mb-8">Secure, fast, and free to try — works with all major South African banks</p>
          <Link
            href="/app"
            className="inline-flex items-center px-12 py-5 bg-white text-green-700 text-xl font-bold rounded-xl hover:bg-green-50 transition-all shadow-xl"
          >
            Convert your statement now — it&apos;s free
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
