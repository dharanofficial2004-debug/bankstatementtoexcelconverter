import { Metadata } from "next";
import Script from "next/script";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { singaporeBankMetadata } from "@/lib/singaporeSeo";

export const metadata: Metadata = singaporeBankMetadata("Bank of China", "bank-of-china-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Bank of China Singapore Statement to Excel Converter",
  "url": `${siteUrl}/singapore/bank-of-china-statement-to-excel`,
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "Any",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "SGD" },
  "description": "Convert Bank of China Singapore PDF statements to Excel instantly. Supports multi-currency accounts (SGD, CNY, USD), trade finance entries, and cross-border transactions. Free and secure.",
  "featureList": ["PDF to Excel conversion", "Multi-currency support", "Trade finance entries", "RMB transaction tracking", "Client-side processing"],
  "inLanguage": "en-SG",
  "provider": { "@type": "Organization", "name": "BankStatementToExcelConverter", "url": siteUrl }
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
    { "@type": "ListItem", "position": 2, "name": "Singapore Banks", "item": `${siteUrl}/singapore` },
    { "@type": "ListItem", "position": 3, "name": "Bank of China Statement to Excel", "item": `${siteUrl}/singapore/bank-of-china-statement-to-excel` }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do I access Bank of China Singapore statements online?",
      "acceptedAnswer": { "@type": "Answer", "text": "Log in to BOC Online Banking, navigate to 'Account Services', select 'e-Statement', choose your account type and date range, and download the PDF. BOC provides historical statements for up to 7 years." }
    },
    {
      "@type": "Question",
      "name": "Can the converter handle multi-currency BOC statements?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. BOC multi-currency statements display multiple currencies in a single PDF. Our converter identifies currency boundaries, extracts transactions for each currency (SGD, CNY, USD, HKD), and creates separate Excel sheets or a unified sheet with a currency column." }
    },
    {
      "@type": "Question",
      "name": "Will trade finance transactions be properly extracted?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. Our converter recognizes BOC's specialized trade finance transaction codes including L/C payments, documentary collections, and trade loan disbursements. The Excel output includes columns for transaction type, reference numbers, and associated fees." }
    },
    {
      "@type": "Question",
      "name": "How does the converter handle CNY (RMB) transactions?",
      "acceptedAnswer": { "@type": "Answer", "text": "CNY transactions are extracted with full precision, maintaining the original amount and currency code. The Excel output can optionally include SGD equivalent values to help you analyze forex exposure." }
    },
    {
      "@type": "Question",
      "name": "Is this tool secure for business banking statements?",
      "acceptedAnswer": { "@type": "Answer", "text": "All conversion happens 100% in your web browser using client-side processing. Your Bank of China statement PDF never uploads to any server. No data is stored or transmitted, ensuring compliance with corporate data security policies." }
    }
  ]
};

export default function BankOfChinaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-yellow-50">
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      
      {/* Hero Section - Trade-Focused Layout */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-8 items-center">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-3">
              <div className="inline-block px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full text-sm font-bold mb-6">
                China-Singapore Banking Bridge
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Convert Bank of China Singapore Statements to Excel
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                China&apos;s largest international bank serving Singapore since 1936. Convert your Bank of China statements to Excel format instantly—optimized for RMB accounts, cross-border trade transactions, and China-Singapore business operations.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <a
                  href="#converter"
                  className="px-10 py-5 bg-red-600 text-white rounded-xl font-bold text-lg hover:bg-red-700 transition-all shadow-xl hover:shadow-2xl"
                >
                  Convert Now
                </a>
                <a
                  href="#boc-features"
                  className="px-10 py-5 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold text-lg hover:border-red-600 hover:text-red-600 transition-all"
                >
                  BOC Features
                </a>
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Multi-currency Support</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Trade Finance Ready</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>100% Secure</span>
                </div>
              </div>
            </div>

            {/* Right Column - Service Cards */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-red-100">
                <div className="flex items-center mb-3">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">RMB Services</div>
                    <div className="text-2xl font-bold text-red-600">SGD ⇄ CNY</div>
                  </div>
                </div>
                <p className="text-sm text-gray-600">Leading RMB clearing bank in Singapore</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-yellow-100">
                <div className="flex items-center mb-3">
                  <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">Trade Finance</div>
                    <div className="text-2xl font-bold text-yellow-600">L/C & T/T</div>
                  </div>
                </div>
                <p className="text-sm text-gray-600">Letters of credit and telegraphic transfers</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-blue-100">
                <div className="flex items-center mb-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium">Global Network</div>
                    <div className="text-2xl font-bold text-blue-600">60+ Countries</div>
                  </div>
                </div>
                <p className="text-sm text-gray-600">Extensive China and Asia coverage</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why BOC Customers Need Excel */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Bank of China Customers Need Excel Conversion
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized tools for businesses engaged in China-Singapore trade
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-red-50 to-white p-8 rounded-3xl shadow-xl border-2 border-red-100">
              <div className="flex items-start mb-6">
                <div className="w-14 h-14 bg-red-600 rounded-2xl flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Multi-Currency Transaction Tracking</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Bank of China statements include transactions in SGD, CNY (RMB), USD, HKD, and other currencies. Converting to Excel allows you to separate transactions by currency, track exchange rate impacts, calculate forex gains/losses, and maintain multi-currency accounting records for international business operations.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-red-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Segregate transactions by currency</span>
                    </li>
                    <li className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-red-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Calculate forex exposure by month</span>
                    </li>
                    <li className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-red-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Track RMB payment trends</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-3xl shadow-xl border-2 border-yellow-100">
              <div className="flex items-start mb-6">
                <div className="w-14 h-14 bg-yellow-600 rounded-2xl flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Trade Finance Documentation</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Import/export businesses using BOC&apos;s trade finance services (letters of credit, documentary collections, trade loans) need organized transaction records. Excel conversion provides clear documentation of L/C payments, shipping documents, trade loan disbursements, and fees—essential for customs declarations and accounting.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Track L/C payment timelines</span>
                    </li>
                    <li className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Document trade finance fees</span>
                    </li>
                    <li className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Match payments to shipments</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-3xl shadow-xl border-2 border-blue-100">
              <div className="flex items-start mb-6">
                <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Cross-Border Remittance Analysis</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Businesses and individuals sending money between Singapore and China benefit from BOC&apos;s competitive rates. Excel conversion helps analyze remittance patterns, compare costs across different channels (telegraphic transfer vs. online), track beneficiary payments, and optimize timing based on exchange rate fluctuations.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Monitor SGD-CNY remittance costs</span>
                    </li>
                    <li className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Track transfer fees over time</span>
                    </li>
                    <li className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Analyze exchange rate impact</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-3xl shadow-xl border-2 border-green-100">
              <div className="flex items-start mb-6">
                <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center mr-4 flex-shrink-0">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Corporate Accounting Integration</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    Companies with China operations use Bank of China for seamless financial management. Excel conversion enables easy integration with accounting systems (SAP, Oracle, Xero), facilitates month-end reconciliation, supports audit requirements, and ensures compliance with both Singapore and China financial reporting standards.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Import to SAP/Oracle systems</span>
                    </li>
                    <li className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Support audit trails</span>
                    </li>
                    <li className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 text-green-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Streamline month-end closing</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOC Features */}
      <section id="boc-features" className="py-16 px-4 bg-gradient-to-br from-red-50 to-yellow-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Bank of China Statement Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding BOC&apos;s comprehensive statement format for accurate conversion
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-red-100">
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-2xl flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-2xl">1</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Multi-Currency Accounts</h3>
              </div>
              <div className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  BOC statements display multiple currency sub-accounts within a single statement, each with its own balance and transaction history.
                </p>
                <div className="bg-red-50 rounded-xl p-4">
                  <div className="text-sm font-bold text-red-700 mb-2">Supported Currencies:</div>
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                    <div>• SGD (Singapore Dollar)</div>
                    <div>• CNY (Chinese Yuan)</div>
                    <div>• USD (US Dollar)</div>
                    <div>• HKD (Hong Kong Dollar)</div>
                    <div>• EUR (Euro)</div>
                    <div>• GBP (British Pound)</div>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  Each currency section includes opening balance, transactions, exchange conversions, and closing balance.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-yellow-100">
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-2xl flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-2xl">2</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Trade Finance Entries</h3>
              </div>
              <div className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  Specialized transaction codes for trade finance operations with detailed reference numbers and documentation links.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700"><strong>L/C payments:</strong> Letter of credit settlements with beneficiary details</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700"><strong>Documentary collections:</strong> D/P and D/A transaction records</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700"><strong>Trade loans:</strong> Disbursement and repayment tracking</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700"><strong>Shipping documents:</strong> Bill of lading references</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-blue-100">
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-2xl">3</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Cross-Border Transactions</h3>
              </div>
              <div className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  Detailed information for international transfers, particularly optimized for China-Singapore corridor.
                </p>
                <div className="bg-blue-50 rounded-xl p-4 space-y-2">
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>SWIFT codes and routing details</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Beneficiary bank information</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Purpose of payment codes</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Exchange rate applied</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <svg className="w-4 h-4 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Transfer fees breakdown</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion Process */}
      <section id="converter" className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Convert Bank of China Statements in 3 Steps
          </h2>

          <div className="space-y-8">
            {[
              {
                step: 1,
                color: "red",
                title: "Download Your BOC Statement",
                description: "Log in to Bank of China Online Banking → Go to 'Account Services' → Select 'e-Statement' → Choose your account and date range → Download PDF. BOC provides statements for all currency sub-accounts in a single consolidated PDF or separate files per currency.",
                tip: "For businesses: Download statements for all accounts monthly to maintain comprehensive records for accounting and audit purposes."
              },
              {
                step: 2,
                color: "yellow",
                title: "Upload to Our Secure Converter",
                description: "Visit our homepage and drag your Bank of China statement PDF into the converter. All processing happens in your browser—your financial data never leaves your device. Our system handles BOC's multi-currency format, trade finance codes, and cross-border transaction details.",
                tip: "Security: 100% client-side processing ensures your trade finance and business banking data remains completely private."
              },
              {
                step: 3,
                color: "blue",
                title: "Download Your Excel File",
                description: "Within seconds, receive a formatted Excel file with organized columns: Date, Description, Amount, Currency, Balance, Transaction Type, Reference Number, and Counterparty Details. Includes separate sheets for each currency if multi-currency statement. Ready for accounting software import.",
                tip: "Excel formulas included: Automatic currency conversions to SGD, monthly summaries by transaction type, and trade finance payment tracking."
              }
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="flex items-start gap-6">
                  <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br from-${item.color}-600 to-${item.color}-700 rounded-2xl flex items-center justify-center shadow-xl`}>
                    <span className="text-white font-bold text-2xl">{item.step}</span>
                  </div>
                  <div className="flex-1">
                    <div className={`bg-gradient-to-r from-${item.color}-50 to-white p-8 rounded-3xl border-2 border-${item.color}-100 shadow-lg`}>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                      <p className="text-gray-700 leading-relaxed mb-4">{item.description}</p>
                      <div className={`bg-${item.color}-100 rounded-xl p-4`}>
                        <p className={`text-sm text-${item.color}-900`}>
                          <strong>💡 Pro Tip:</strong> {item.tip}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <a
              href="/"
              className="inline-flex items-center px-12 py-6 bg-gradient-to-r from-red-600 to-yellow-600 text-white text-xl font-bold rounded-2xl hover:shadow-2xl transition-all shadow-xl"
            >
              Start Converting Now
              <svg className="w-6 h-6 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 px-4 bg-gradient-to-br from-red-50 to-yellow-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {[
              {
                q: "How do I access Bank of China statements online?",
                a: "Log in to BOC Online Banking (https://www.bankofchina.com/sg), navigate to 'Account Services,' select 'e-Statement,' choose your account type (savings, current, or multi-currency), select the date range, and download the PDF. BOC provides historical statements for up to 7 years. For corporate accounts, additional authentication may be required through your corporate online banking portal."
              },
              {
                q: "Can the converter handle multi-currency BOC statements?",
                a: "Absolutely. Bank of China multi-currency statements display multiple currencies in a single PDF, each with separate transaction sections. Our converter intelligently identifies currency boundaries, extracts transactions for each currency (SGD, CNY, USD, HKD, etc.), and creates either separate Excel sheets per currency or a unified sheet with a currency column—you can choose your preferred format."
              },
              {
                q: "Will trade finance transactions be properly extracted?",
                a: "Yes. Our converter recognizes BOC's specialized trade finance transaction codes including L/C (letters of credit) payments, documentary collections (D/P, D/A), trade loan disbursements, and shipping document references. The Excel output includes columns for transaction type, reference numbers, beneficiary details, and associated fees—essential for trade documentation and customs compliance."
              },
              {
                q: "How does the converter handle CNY (RMB) transactions?",
                a: "Bank of China is Singapore's leading RMB clearing bank, and many customers maintain CNY accounts. Our converter extracts CNY transactions with full precision, maintaining the original amount and currency code. The Excel output can optionally include SGD equivalent values calculated using either the transaction date exchange rate (if shown in statement) or current rates, helping you analyze forex exposure."
              },
              {
                q: "Is this tool secure for business banking statements?",
                a: "Security is our top priority, especially for corporate clients. All conversion happens 100% in your web browser using client-side processing—your Bank of China statement PDF never uploads to any server or cloud service. No data is stored, logged, or transmitted. The file remains on your device throughout, and all data is cleared from browser memory when you close the tab. This architecture ensures compliance with corporate data security policies and protects sensitive trade finance information."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-lg border-2 border-gray-100 hover:border-red-200 transition-all">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{faq.q}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-red-600 via-yellow-600 to-red-700">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-6 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white font-bold mb-6">
            Trusted by China-Singapore Trade Businesses
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Convert Your Bank of China Statements Today
          </h2>
          <p className="text-xl text-white/90 mb-10 leading-relaxed max-w-2xl mx-auto">
            Join businesses managing multi-currency accounts, trade finance, and cross-border payments. Get instant Excel conversion for seamless accounting integration and financial analysis.
          </p>
          <a
            href="/"
            className="inline-flex items-center px-12 py-6 bg-white text-red-600 text-xl font-bold rounded-2xl hover:bg-gray-50 transition-all shadow-2xl hover:shadow-3xl"
          >
            Convert Now - Free & Secure
            <svg className="w-6 h-6 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
