import { Metadata } from "next";
import Script from "next/script";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { singaporeBankMetadata } from "@/lib/singaporeSeo";

export const metadata: Metadata = singaporeBankMetadata("GXS Bank", "gxs-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "GXS Bank Statement to Excel Converter",
  "url": `${siteUrl}/singapore/gxs-bank-statement-to-excel`,
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "Any",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "SGD" },
  "description": "Convert GXS Bank Singapore PDF statements to Excel or CSV instantly. Free, secure, browser-based with no uploads. Tracks tiered interest, FlexiLoan and round-up savings.",
  "featureList": ["PDF to Excel conversion", "Client-side processing", "Tiered interest tracking", "FlexiLoan support", "Round-up savings analysis"],
  "inLanguage": "en-SG",
  "provider": { "@type": "Organization", "name": "BankStatementToExcelConverter", "url": siteUrl }
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
    { "@type": "ListItem", "position": 2, "name": "Singapore Banks", "item": `${siteUrl}/singapore` },
    { "@type": "ListItem", "position": 3, "name": "GXS Bank Statement to Excel", "item": `${siteUrl}/singapore/gxs-bank-statement-to-excel` }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do I access my GXS Bank statement?",
      "acceptedAnswer": { "@type": "Answer", "text": "Open the GXS Bank app, tap on your Savings Account, scroll to 'Statements', select the month, and tap 'Download' to save the PDF. GXS provides instant access to all historical statements." }
    },
    {
      "@type": "Question",
      "name": "Will the converter handle GXS's tiered interest structure?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. Our converter recognizes GXS's unique interest structure (3.68% on first SGD 10,000, 1.18% above) and extracts the interest breakdown. The Excel output includes columns showing which tier applies and formulas to verify the calculations." }
    },
    {
      "@type": "Question",
      "name": "Can I track my round-up savings in the Excel output?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. GXS marks round-up transactions distinctly in statements. Our converter captures these in a dedicated column showing how much you've saved through round-ups each month." }
    },
    {
      "@type": "Question",
      "name": "Does this work with GXS FlexiLoan statements?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. The converter handles loan disbursement, repayment, and interest charge entries. The Excel format makes it easy to track your loan balance and monitor repayment progress." }
    },
    {
      "@type": "Question",
      "name": "How does the converter ensure my GXS data is secure?",
      "acceptedAnswer": { "@type": "Answer", "text": "All conversion happens 100% in your web browser. Your GXS Bank statement PDF never uploads to any server—the file stays on your device and all data is cleared from memory when you close the browser tab." }
    }
  ]
};

export default function GXSBankPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50">
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      
      {/* Hero Section - Mobile First Design */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-green-600 text-white rounded-full text-sm font-bold mb-6">
              Grab × Singtel Digital Bank
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Convert GXS Bank Statements to Excel in Seconds
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-10 leading-relaxed">
              Singapore&apos;s mobile-first digital bank backed by Grab and Singtel. Convert your GXS Savings Account and FlexiLoan statements to Excel format instantly with our secure, browser-based converter designed for digital banking.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#converter"
                className="px-10 py-5 bg-gradient-to-r from-purple-600 to-green-600 text-white rounded-2xl font-bold text-lg hover:shadow-2xl transition-all shadow-xl"
              >
                Convert Now
              </a>
              <a
                href="#gxs-features"
                className="px-10 py-5 bg-white border-2 border-gray-200 text-gray-700 rounded-2xl font-bold text-lg hover:border-purple-600 hover:text-purple-600 transition-all"
              >
                GXS Features
              </a>
            </div>
          </div>

          {/* Mobile-First Feature Grid */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-purple-100">
              <div className="text-center">
                <div className="text-5xl font-bold text-purple-600 mb-2">3.68%</div>
                <div className="text-sm text-gray-500 uppercase tracking-wide mb-4">Savings Interest p.a.</div>
                <p className="text-gray-600 text-sm">On first SGD 10,000 with no lock-in period</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-green-100">
              <div className="text-center">
                <div className="text-5xl font-bold text-green-600 mb-2">$0</div>
                <div className="text-sm text-gray-500 uppercase tracking-wide mb-4">Monthly Fees</div>
                <p className="text-gray-600 text-sm">No account fees, no hidden charges</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl border-2 border-blue-100">
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-600 mb-2">24/7</div>
                <div className="text-sm text-gray-500 uppercase tracking-wide mb-4">Mobile Banking</div>
                <p className="text-gray-600 text-sm">100% digital, no physical branches</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why GXS Customers Need Excel */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Why GXS Bank Customers Convert to Excel
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative bg-gradient-to-br from-purple-50 to-white p-8 rounded-3xl shadow-lg border border-purple-100">
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="mt-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Track High-Interest Earnings</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  GXS offers industry-leading 3.68% p.a. on the first SGD 10,000 and 1.18% on amounts above. Convert statements to Excel to monitor your tiered interest earnings, verify calculations, and optimize your savings strategy across multiple accounts or banks.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Calculate exact interest on SGD 10k tier</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Compare against other digital banks</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-purple-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Optimize balance distribution</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-green-50 to-white p-8 rounded-3xl shadow-lg border border-green-100">
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center shadow-xl">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="mt-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Manage FlexiLoan Repayments</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  If you&apos;re using GXS FlexiLoan (up to SGD 20,000), Excel conversion helps you track repayments, monitor interest charges, and ensure your payment schedule stays on track. Essential for personal finance management and credit score optimization.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Track loan disbursements and repayments</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Calculate total interest paid</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Monitor remaining loan balance</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-blue-50 to-white p-8 rounded-3xl shadow-lg border border-blue-100">
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <div className="mt-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Analyze Round-Up Savings</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  GXS&apos;s round-up feature automatically saves the difference when you spend. Convert to Excel to see exactly how much you&apos;ve saved through round-ups, track accumulation patterns, and understand which spending categories contribute most to your automated savings.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Total round-up savings per month</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Identify round-up transaction patterns</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Forecast annual savings accumulation</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="relative bg-gradient-to-br from-orange-50 to-white p-8 rounded-3xl shadow-lg border border-orange-100">
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-orange-600 rounded-2xl flex items-center justify-center shadow-xl">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div className="mt-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Grab Integration Tracking</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  As a Grab-backed digital bank, GXS integrates seamlessly with Grab services. Convert statements to Excel to analyze Grab-related transactions (rides, food delivery, payments), track special promotions, and understand your Grab ecosystem spending habits.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Separate Grab vs non-Grab spending</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Monitor promotional offers used</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-orange-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Calculate GrabRewards earned</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GXS Bank Features */}
      <section id="gxs-features" className="py-16 px-4 bg-gradient-to-br from-purple-50 via-white to-green-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Understanding GXS Bank Statement Format
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mobile-first banking statements optimized for the digital age
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Tiered Interest */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-purple-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-xl">1</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Tiered Interest Structure</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-purple-50 rounded-xl p-4">
                  <div className="text-sm text-purple-700 font-semibold mb-1">First SGD 10,000</div>
                  <div className="text-3xl font-bold text-purple-900">3.68% p.a.</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="text-sm text-gray-600 font-semibold mb-1">Above SGD 10,000</div>
                  <div className="text-3xl font-bold text-gray-900">1.18% p.a.</div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Interest calculated daily and credited monthly. Statements clearly show tier breakdowns and total interest earned.
                </p>
              </div>
            </div>

            {/* Digital Features */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-green-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-2xl flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-xl">2</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Mobile-First Transactions</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>PayNow transfers:</strong> Instant peer-to-peer payments with real-time confirmation</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Grab integration:</strong> Direct payments to Grab services flagged in statements</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>Round-up savings:</strong> Automatic round-up transfers clearly marked</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700"><strong>GIRO payments:</strong> Recurring subscriptions and bills with merchant names</span>
                </li>
              </ul>
            </div>

            {/* FlexiLoan Details */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-blue-100">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mr-4">
                  <span className="text-white font-bold text-xl">3</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">FlexiLoan Tracking</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-xl p-4">
                  <div className="text-sm text-blue-700 font-semibold mb-2">Loan Features</div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• Up to SGD 20,000 credit line</li>
                    <li>• Competitive interest rates</li>
                    <li>• Flexible repayment terms</li>
                    <li>• No early repayment penalties</li>
                  </ul>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Statements show disbursements, repayments, interest charges, and outstanding balance. Essential for tracking loan utilization and repayment progress.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion Process */}
      <section id="converter" className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Convert GXS Bank Statements in 3 Easy Steps
          </h2>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-200 via-green-200 to-blue-200 transform -translate-x-1/2"></div>

            <div className="space-y-12">
              {/* Step 1 */}
              <div className="relative flex items-center md:flex-row flex-col">
                <div className="md:w-1/2 md:pr-12 mb-6 md:mb-0">
                  <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-3xl border-2 border-purple-200 shadow-xl">
                    <div className="flex items-center mb-4">
                      <div className="w-14 h-14 bg-purple-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mr-4">
                        1
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">Get Your Statement</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      Open the GXS Bank mobile app → Tap your Savings Account → Select &quot;Statements&quot; → Choose your preferred month → Download PDF. GXS provides instant access to all historical statements with no waiting period.
                    </p>
                  </div>
                </div>
                <div className="md:w-1/2 md:pl-12">
                  <div className="bg-purple-100 rounded-2xl p-6">
                    <p className="text-sm text-purple-800">
                      <strong>Pro Tip:</strong> Download multiple months at once if you need year-to-date analysis. GXS allows unlimited statement downloads instantly.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative flex items-center md:flex-row-reverse flex-col">
                <div className="md:w-1/2 md:pl-12 mb-6 md:mb-0">
                  <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-3xl border-2 border-green-200 shadow-xl">
                    <div className="flex items-center mb-4">
                      <div className="w-14 h-14 bg-green-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mr-4">
                        2
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">Upload Securely</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      Visit our homepage and drag your GXS statement PDF into the converter. 100% browser-based processing means your financial data never leaves your device. Optimized for GXS&apos;s mobile-first format.
                    </p>
                  </div>
                </div>
                <div className="md:w-1/2 md:pr-12">
                  <div className="bg-green-100 rounded-2xl p-6">
                    <p className="text-sm text-green-800">
                      <strong>Security First:</strong> Client-side processing ensures your GXS Bank data stays private and secure on your device throughout the entire conversion.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative flex items-center md:flex-row flex-col">
                <div className="md:w-1/2 md:pr-12 mb-6 md:mb-0">
                  <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-3xl border-2 border-blue-200 shadow-xl">
                    <div className="flex items-center mb-4">
                      <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold mr-4">
                        3
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">Get Your Excel</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      Within seconds, download your formatted Excel file with organized columns: Date, Description, Amount, Balance, Interest Tier, Round-Up Savings, and Transaction Type. Ready for immediate analysis or accounting software import.
                    </p>
                  </div>
                </div>
                <div className="md:w-1/2 md:pl-12">
                  <div className="bg-blue-100 rounded-2xl p-6">
                    <p className="text-sm text-blue-800">
                      <strong>Excel Features:</strong> Includes formulas for interest verification, round-up totals, and category summaries tailored for GXS accounts.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <a
              href="/"
              className="inline-flex items-center px-12 py-6 bg-gradient-to-r from-purple-600 to-green-600 text-white text-xl font-bold rounded-2xl hover:shadow-2xl transition-all shadow-xl"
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
      <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-purple-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-start">
                <span className="text-purple-600 mr-2">Q:</span>
                How do I access my GXS Bank statement?
              </h3>
              <p className="text-gray-700 leading-relaxed ml-7">
                <strong>A:</strong> Open the GXS Bank app on your mobile device, tap on your Savings Account from the main screen, scroll down to find &quot;Statements,&quot; select the month you need, and tap &quot;Download&quot; to save the PDF. GXS provides instant access to all past statements with no delays or approval processes. You can download as many historical statements as needed.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg border border-green-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-start">
                <span className="text-green-600 mr-2">Q:</span>
                Will the converter handle GXS&apos;s tiered interest structure?
              </h3>
              <p className="text-gray-700 leading-relaxed ml-7">
                <strong>A:</strong> Yes! Our converter recognizes GXS&apos;s unique interest structure (3.68% on first SGD 10,000, 1.18% above) and extracts the interest breakdown from your statement. The Excel output includes columns showing which tier applies to your balance and formulas to verify the interest calculations. Perfect for tax reporting or financial planning.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg border border-blue-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-start">
                <span className="text-blue-600 mr-2">Q:</span>
                Can I track my round-up savings in the Excel output?
              </h3>
              <p className="text-gray-700 leading-relaxed ml-7">
                <strong>A:</strong> Absolutely. GXS marks round-up transactions distinctly in statements, and our converter captures these in a dedicated column. You&apos;ll see exactly how much you&apos;ve saved through round-ups each month, which spending categories generate the most round-ups, and your cumulative automated savings over time.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg border border-orange-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-start">
                <span className="text-orange-600 mr-2">Q:</span>
                Does this work with GXS FlexiLoan statements?
              </h3>
              <p className="text-gray-700 leading-relaxed ml-7">
                <strong>A:</strong> Yes. If you have a GXS FlexiLoan, the converter handles loan disbursement, repayment, and interest charge entries. The Excel format makes it easy to track your loan balance, calculate total interest paid, and monitor repayment progress. Essential for managing credit responsibly and planning early repayments.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg border border-purple-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-start">
                <span className="text-purple-600 mr-2">Q:</span>
                How does the converter ensure my GXS data is secure?
              </h3>
              <p className="text-gray-700 leading-relaxed ml-7">
                <strong>A:</strong> Security is our top priority. All conversion happens 100% in your web browser using client-side JavaScript—your GXS Bank statement PDF never uploads to any server or cloud service. The file stays on your device throughout the entire process, and we don&apos;t log, store, or transmit any banking data. As soon as you close the browser tab, everything is cleared from memory. This architecture ensures complete privacy for digital bank customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-br from-purple-600 via-green-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Convert Your GXS Bank Statements?
          </h2>
          <p className="text-xl text-white/90 mb-10 leading-relaxed">
            Join thousands of GXS Bank customers using our secure converter to track high-interest savings, FlexiLoan repayments, and round-up progress. Start optimizing your digital banking today.
          </p>
          <a
            href="/"
            className="inline-flex items-center px-12 py-6 bg-white text-purple-600 text-xl font-bold rounded-2xl hover:bg-gray-50 transition-all shadow-2xl hover:shadow-3xl"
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
