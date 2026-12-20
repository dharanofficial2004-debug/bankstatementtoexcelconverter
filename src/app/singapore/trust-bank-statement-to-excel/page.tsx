import { Metadata } from "next";
import Script from "next/script";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { singaporeBankMetadata } from "@/lib/singaporeSeo";

export const metadata: Metadata = singaporeBankMetadata("Trust Bank", "trust-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Trust Bank Statement to Excel Converter",
  "url": `${siteUrl}/singapore/trust-bank-statement-to-excel`,
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "Any",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "SGD" },
  "description": "Convert Trust Bank Singapore PDF statements to Excel or CSV instantly. Free, secure, browser-based with no uploads.",
  "featureList": ["PDF to Excel conversion", "Client-side processing", "FairPrice cashback tracking", "No data upload"],
  "inLanguage": "en-SG",
  "provider": { "@type": "Organization", "name": "BankStatementToExcelConverter", "url": siteUrl }
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
    { "@type": "ListItem", "position": 2, "name": "Singapore Banks", "item": `${siteUrl}/singapore` },
    { "@type": "ListItem", "position": 3, "name": "Trust Bank Statement to Excel", "item": `${siteUrl}/singapore/trust-bank-statement-to-excel` }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do I download my Trust Bank statement?",
      "acceptedAnswer": { "@type": "Answer", "text": "Open the Trust Bank mobile app, tap on your savings account, scroll to 'Statements', select the month you need, and tap 'Download PDF'. All historical statements are available instantly." }
    },
    {
      "@type": "Question",
      "name": "Will the converter track my FairPrice cashback rewards?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. Our converter automatically identifies transactions at FairPrice Group merchants and marks them in a dedicated column, helping you verify your 1% cashback calculations." }
    },
    {
      "@type": "Question",
      "name": "Is my Trust Bank data secure during conversion?",
      "acceptedAnswer": { "@type": "Answer", "text": "All conversion happens entirely in your web browser. Your Trust Bank statement PDF never uploads to any server—the file stays on your device throughout the entire process." }
    },
    {
      "@type": "Question",
      "name": "How does the converter handle Trust Bank interest calculations?",
      "acceptedAnswer": { "@type": "Answer", "text": "Trust Bank credits 1.5% p.a. interest monthly. Our converter extracts these interest credit entries and clearly labels them in your Excel file so you can verify your calculations." }
    }
  ]
};

export default function TrustBankPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      
      {/* Hero Section - Modern Digital First */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Left: Content */}
              <div className="p-12 flex flex-col justify-center">
                <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6 w-fit">
                  Singapore&apos;s First Digital Bank
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  Convert Trust Bank Statements to Excel Instantly
                </h1>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Singapore&apos;s pioneering digital bank delivers modern banking with high-interest savings and instant FairPrice rewards. Convert your Trust Bank statements to Excel format in seconds with our secure, browser-based tool designed for digital banking statements.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="#converter"
                    className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
                  >
                    Convert Now
                  </a>
                  <a
                    href="#trust-features"
                    className="px-8 py-4 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-blue-600 hover:text-blue-600 transition-all"
                  >
                    Trust Bank Features
                  </a>
                </div>
              </div>

              {/* Right: Stats Cards */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-12 flex flex-col justify-center">
                <div className="space-y-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                    <div className="text-white/80 text-sm font-medium mb-2">Base Interest Rate</div>
                    <div className="text-4xl font-bold text-white mb-1">1.5% p.a.</div>
                    <div className="text-white/70 text-sm">No conditions required</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                    <div className="text-white/80 text-sm font-medium mb-2">FairPrice Rewards</div>
                    <div className="text-4xl font-bold text-white mb-1">1% Cashback</div>
                    <div className="text-white/70 text-sm">On FairPrice purchases</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                    <div className="text-white/80 text-sm font-medium mb-2">Mobile-First Banking</div>
                    <div className="text-2xl font-bold text-white mb-1">100% Digital</div>
                    <div className="text-white/70 text-sm">No physical branches</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Trust Bank Needs Excel Conversion */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Why Trust Bank Customers Need Excel Conversion
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Track Digital Spending</h3>
              <p className="text-gray-600 leading-relaxed">
                Trust Bank&apos;s mobile-first approach means all transactions are digital. Export to Excel to analyze your spending patterns, categorize expenses, and optimize your FairPrice cashback rewards across different merchants.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border border-green-100">
              <div className="w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Maximize Interest Earnings</h3>
              <p className="text-gray-600 leading-relaxed">
                Monitor your monthly average balance to ensure you&apos;re earning the full 1.5% base interest rate. Use Excel analysis to identify opportunities to maximize your savings balance and optimize interest calculations.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl border border-purple-100">
              <div className="w-14 h-14 bg-purple-600 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Accounting Integration</h3>
              <p className="text-gray-600 leading-relaxed">
                Businesses using Trust Bank for operations need seamless accounting integration. Convert statements to Excel for easy import into Xero, QuickBooks, or other accounting software used by Singapore SMEs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bank Specific Features */}
      <section id="trust-features" className="py-16 px-4 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trust Bank Statement Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding Trust Bank&apos;s digital-first statement format for accurate conversion
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">1</span>
                Digital Statement Format
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Mobile-optimized PDFs:</strong> Trust Bank statements are designed for mobile viewing with clean, scannable layouts</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Transaction timestamps:</strong> Precise date and time for each transaction in Singapore Time (SGT)</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Merchant categories:</strong> Automatic categorization of transactions (Shopping, Dining, Transport, etc.)</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>FairPrice rewards tracking:</strong> Clear identification of cashback-eligible transactions</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-green-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">2</span>
                Interest Calculation Details
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Base interest 1.5% p.a.:</strong> Applied to entire balance with no minimum requirements</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Daily calculation:</strong> Interest calculated daily on the account balance</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Monthly crediting:</strong> Interest posted to account at the end of each month</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>No cap on balance:</strong> Earn 1.5% on unlimited balance amount</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-purple-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">3</span>
                FairPrice Cashback Tracking
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-purple-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>1% instant cashback:</strong> Automatic rewards on FairPrice Group purchases</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-purple-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Eligible merchants:</strong> FairPrice, FairPrice Finest, Cheers, Unity, Kopitiam outlets</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-purple-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Cashback crediting:</strong> Reflected in monthly statement with transaction reference</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-purple-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>No minimum spend:</strong> Earn cashback on all qualifying transactions regardless of amount</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-8 h-8 bg-orange-600 text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">4</span>
                Digital Banking Transactions
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-orange-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Instant transfers:</strong> Real-time PayNow and FAST transfers with immediate confirmation</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-orange-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Card transactions:</strong> Contactless payments, online purchases, and in-app spending</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-orange-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>GIRO payments:</strong> Automated recurring payments clearly marked in statements</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-orange-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Fee transparency:</strong> Zero fees for most transactions with clear itemization when applicable</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion Process */}
      <section id="converter" className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Convert Trust Bank Statements in 3 Simple Steps
          </h2>

          <div className="space-y-6">
            <div className="flex items-start gap-6 bg-gradient-to-r from-blue-50 to-transparent p-8 rounded-2xl border-l-4 border-blue-600">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                1
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Download Your Trust Bank Statement</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Open the Trust Bank mobile app → Tap on your account → Select &quot;Statements&quot; → Choose the month you need → Download as PDF. Trust Bank statements are instantly available in your app with no waiting period.
                </p>
                <div className="bg-blue-100 text-blue-800 px-4 py-3 rounded-lg text-sm">
                  <strong>Digital Tip:</strong> Trust Bank allows you to download statements for any past month instantly. Download multiple months if you need historical data for analysis.
                </div>
              </div>
            </div>

            <div className="flex items-start gap-6 bg-gradient-to-r from-green-50 to-transparent p-8 rounded-2xl border-l-4 border-green-600">
              <div className="flex-shrink-0 w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                2
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Upload to Our Secure Converter</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Visit our homepage and drag your Trust Bank PDF statement into the converter. All processing happens in your browser—your data never leaves your device. Our system is optimized for Trust Bank&apos;s mobile-first statement format.
                </p>
                <div className="bg-green-100 text-green-800 px-4 py-3 rounded-lg text-sm">
                  <strong>Security Note:</strong> 100% client-side processing. Your Trust Bank statement data remains private and secure on your device.
                </div>
              </div>
            </div>

            <div className="flex items-start gap-6 bg-gradient-to-r from-purple-50 to-transparent p-8 rounded-2xl border-l-4 border-purple-600">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                3
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Download Your Excel File</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Within seconds, receive a formatted Excel file with all your Trust Bank transactions organized in columns: Date, Description, Amount, Balance, Category, and FairPrice Cashback status. Ready for immediate use in accounting or analysis.
                </p>
                <div className="bg-purple-100 text-purple-800 px-4 py-3 rounded-lg text-sm">
                  <strong>Excel Features:</strong> Includes automatic formulas for balance verification, category summaries, and FairPrice reward calculations.
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a
              href="/"
              className="inline-flex items-center px-10 py-5 bg-blue-600 text-white text-lg font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-xl hover:shadow-2xl"
            >
              Start Converting Now
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            Why Choose Our Trust Bank Converter?
          </h2>
          <p className="text-xl text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            Specialized features designed for Singapore&apos;s leading digital bank
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">100% Secure</h3>
              <p className="text-gray-600 text-sm">Browser-based processing. Your Trust Bank data never leaves your device.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Instant Results</h3>
              <p className="text-gray-600 text-sm">Convert Trust Bank statements to Excel in seconds, not minutes.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">FairPrice Tracking</h3>
              <p className="text-gray-600 text-sm">Automatic identification of cashback-eligible transactions.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Mobile-Optimized</h3>
              <p className="text-gray-600 text-sm">Perfect for Trust Bank&apos;s mobile-first statement format.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-white p-8 rounded-2xl border border-blue-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                How do I download my Trust Bank statement?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Open the Trust Bank mobile app, tap on your savings account, scroll down to find &quot;Statements,&quot; select the month you need, and tap &quot;Download PDF.&quot; Trust Bank provides instant access to all historical statements with no waiting period or request process. You can download as many months as needed immediately.
              </p>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-white p-8 rounded-2xl border border-green-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Will the converter track my FairPrice cashback rewards?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Yes! Our converter automatically identifies transactions at FairPrice Group merchants (FairPrice, FairPrice Finest, Cheers, Unity, Kopitiam) and marks them in a dedicated column. This helps you verify your 1% cashback calculations and track which purchases qualified for instant rewards. The Excel output includes formulas to sum your total monthly cashback earnings.
              </p>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-white p-8 rounded-2xl border border-purple-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Can I use this for Trust Bank business accounts?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Currently, Trust Bank primarily offers personal savings accounts. If you&apos;re using Trust Bank for business-related transactions, our converter will work perfectly with your personal account statements. The Excel output is formatted for easy integration with business accounting software like Xero, QuickBooks, or MYOB used by Singapore SMEs.
              </p>
            </div>

            <div className="bg-gradient-to-r from-orange-50 to-white p-8 rounded-2xl border border-orange-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                How does the converter handle Trust Bank&apos;s interest calculations?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Trust Bank credits interest monthly based on daily balance calculations at 1.5% p.a. with no conditions. Our converter extracts these interest credit entries and clearly labels them in your Excel file. You can verify your interest calculations by using the daily balance data—multiply your average monthly balance by 1.5% and divide by 12 for the monthly interest amount.
              </p>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-white p-8 rounded-2xl border border-red-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Is my Trust Bank data secure during conversion?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Absolutely. All conversion happens entirely in your web browser using client-side processing. Your Trust Bank statement PDF never uploads to any server—the file remains on your device throughout the entire process. We use industry-standard browser security features, and no personal banking data is stored, logged, or transmitted anywhere. This is especially important for digital bank customers who value privacy and security.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Convert Your Trust Bank Statements?
          </h2>
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Join thousands of Trust Bank customers who trust our secure, instant converter for their digital banking statements. Start analyzing your spending and maximizing your FairPrice rewards today.
          </p>
          <a
            href="/"
            className="inline-flex items-center px-10 py-5 bg-white text-blue-600 text-lg font-semibold rounded-xl hover:bg-blue-50 transition-all shadow-xl hover:shadow-2xl"
          >
            Convert Now - It&apos;s Free
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
