import { Metadata } from "next";
import Script from "next/script";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { singaporeBankMetadata } from "@/lib/singaporeSeo";

export const metadata: Metadata = singaporeBankMetadata("MariBank", "maribank-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "MariBank Statement to Excel Converter",
  "url": `${siteUrl}/singapore/maribank-bank-statement-to-excel`,
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "Any",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "SGD" },
  "description": "Convert MariBank Singapore PDF statements to Excel instantly. Free, browser-based, secure. Tracks Goal Saver progress, Savings Circles, and spending patterns.",
  "featureList": ["PDF to Excel conversion", "Client-side processing", "Goal Saver tracking", "Savings Circle analysis", "No data upload"],
  "inLanguage": "en-SG",
  "provider": { "@type": "Organization", "name": "BankStatementToExcelConverter", "url": siteUrl }
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl },
    { "@type": "ListItem", "position": 2, "name": "Singapore Banks", "item": `${siteUrl}/singapore` },
    { "@type": "ListItem", "position": 3, "name": "MariBank Statement to Excel", "item": `${siteUrl}/singapore/maribank-bank-statement-to-excel` }
  ]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do I download statements from MariBank?",
      "acceptedAnswer": { "@type": "Answer", "text": "Open the MariBank mobile app, tap the 'Account' tab, select your savings account, scroll to 'Statements', choose the month, and tap 'Download' to save as PDF. Instant access is available for all past months." }
    },
    {
      "@type": "Question",
      "name": "Can the converter track my Goal Saver progress?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. MariBank statements label transactions by goal name and our converter extracts this into dedicated columns. The Excel output includes formulas to calculate goal progress percentages and estimated completion dates." }
    },
    {
      "@type": "Question",
      "name": "How does the converter handle Savings Circles?",
      "acceptedAnswer": { "@type": "Answer", "text": "Savings Circle transactions are identified with circle IDs, durations, and interest rates. Our converter creates separate columns for Circle ID, Lock Duration, Interest Rate, Maturity Date, and Principal Amount." }
    },
    {
      "@type": "Question",
      "name": "How secure is the MariBank conversion process?",
      "acceptedAnswer": { "@type": "Answer", "text": "100% client-side processing. Your MariBank statement PDF never uploads to any server. All processing happens locally on your device and all data is cleared from memory when you close the browser tab." }
    },
    {
      "@type": "Question",
      "name": "Is this tool suitable for business use with MariBank?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. Freelancers and sole proprietors using MariBank can convert statements for accounting integration with Xero, QuickBooks, or MYOB. The Excel output is formatted for easy import into business accounting software." }
    }
  ]
};

export default function MariBankPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-pink-50 to-purple-50">
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      
      {/* Hero Section - Gamified Design */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-[3rem] shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Left: Content */}
              <div className="p-12 text-white">
                <div className="inline-flex items-center px-5 py-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-sm font-bold mb-6">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  Sea Group Digital Bank
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Convert MariBank Statements to Excel Instantly
                </h1>
                <p className="text-xl text-white/90 mb-8 leading-relaxed">
                  Singapore&apos;s goal-oriented digital bank from Sea Group (Shopee, SeaMoney). Convert your MariBank Savings Circle and Goal Saver statements to Excel with our secure, browser-based converter designed for mobile-first banking.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="#converter"
                    className="px-8 py-4 bg-white text-indigo-600 rounded-2xl font-bold hover:bg-indigo-50 transition-all shadow-xl"
                  >
                    Convert Now
                  </a>
                  <a
                    href="#maribank-features"
                    className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white rounded-2xl font-bold hover:bg-white/20 transition-all"
                  >
                    Learn More
                  </a>
                </div>
              </div>

              {/* Right: Achievement Cards */}
              <div className="p-12 flex flex-col justify-center bg-white/5 backdrop-blur-sm">
                <div className="space-y-5">
                  <div className="bg-white rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm font-semibold text-gray-600">Base Interest Rate</div>
                      <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                    </div>
                    <div className="text-4xl font-bold text-indigo-600">2.00%</div>
                    <div className="text-sm text-gray-500 mt-1">per annum on savings</div>
                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm font-semibold text-gray-600">Goal-Based Savings</div>
                      <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                      </div>
                    </div>
                    <div className="text-4xl font-bold text-pink-600">Up to 3.5%</div>
                    <div className="text-sm text-gray-500 mt-1">with Savings Circles</div>
                  </div>

                  <div className="bg-white rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-sm font-semibold text-gray-600">Mobile Experience</div>
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                    <div className="text-4xl font-bold text-purple-600">100%</div>
                    <div className="text-sm text-gray-500 mt-1">Digital, No Branches</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why MariBank Users Need Excel */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why MariBank Customers Convert to Excel
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Track your goal-based savings and optimize your financial achievements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group bg-gradient-to-br from-indigo-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border-2 border-indigo-100 hover:border-indigo-300">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Monitor Savings Goals</h3>
              <p className="text-gray-600 leading-relaxed">
                MariBank&apos;s Goal Saver feature lets you create multiple savings goals (travel, emergency fund, gadgets). Convert statements to Excel to track progress toward each goal, calculate achievement timelines, and optimize automatic transfers for faster goal completion.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-pink-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border-2 border-pink-100 hover:border-pink-300">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Track Savings Circles</h3>
              <p className="text-gray-600 leading-relaxed">
                Savings Circles offer up to 3.5% interest when you lock in funds for 1-12 months. Use Excel conversion to monitor multiple circles, track maturity dates, compare returns across different durations, and plan your circle creation strategy for maximum earnings.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-purple-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border-2 border-purple-100 hover:border-purple-300">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Analyze Spending Patterns</h3>
              <p className="text-gray-600 leading-relaxed">
                MariBank integrates with SeaMoney and Shopee for seamless transactions. Convert statements to Excel to analyze spending across the Sea ecosystem, identify shopping trends, track seasonal purchases, and optimize your budget for better savings allocation.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-green-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border-2 border-green-100 hover:border-green-300">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Interest Verification</h3>
              <p className="text-gray-600 leading-relaxed">
                With 2.00% base interest and up to 3.5% in Savings Circles, verify your earnings are calculated correctly. Excel conversion provides detailed interest breakdowns, helps identify discrepancies, and gives you confidence in your digital banking returns.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-orange-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border-2 border-orange-100 hover:border-orange-300">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Financial Planning</h3>
              <p className="text-gray-600 leading-relaxed">
                Use historical statement data in Excel for comprehensive financial planning. Create budgets, forecast future savings based on past behavior, model different goal scenarios, and make data-driven decisions about your financial future with MariBank.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-blue-50 to-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all border-2 border-blue-100 hover:border-blue-300">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Tax Documentation</h3>
              <p className="text-gray-600 leading-relaxed">
                Interest earned from MariBank savings and circles is taxable income in Singapore. Convert statements to Excel for clean, organized records of all interest earnings. Perfect for year-end tax filing and maintaining accurate financial documentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MariBank Features */}
      <section id="maribank-features" className="py-16 px-4 bg-gradient-to-br from-indigo-50 via-pink-50 to-purple-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Understanding MariBank Statement Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Goal-oriented banking statements designed for modern savers
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-3xl shadow-2xl p-10 border-2 border-indigo-100">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mr-4">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Goal Saver Accounts</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-indigo-50 rounded-2xl p-5">
                  <div className="text-sm font-semibold text-indigo-700 mb-2">Multiple Goals Support</div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Create separate savings goals for travel, gadgets, emergency funds, or any financial target. Each goal has its own balance tracking and progress visualization in statements.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="text-gray-700 font-medium">Automatic transfers</span>
                    <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="text-gray-700 font-medium">Progress tracking</span>
                    <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="text-gray-700 font-medium">Goal completion dates</span>
                    <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-10 border-2 border-pink-100">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-pink-600 to-purple-600 rounded-2xl flex items-center justify-center mr-4">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Savings Circles</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-pink-50 rounded-2xl p-5">
                  <div className="text-sm font-semibold text-pink-700 mb-2">Higher Interest Returns</div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Lock in funds for 1, 3, 6, or 12 months to earn up to 3.5% interest. Statements clearly show circle creation dates, maturity dates, locked amounts, and interest earnings.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gradient-to-br from-pink-100 to-pink-50 p-4 rounded-xl text-center">
                    <div className="text-2xl font-bold text-pink-700">1-12</div>
                    <div className="text-xs text-gray-600 mt-1">Months Duration</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-100 to-purple-50 p-4 rounded-xl text-center">
                    <div className="text-2xl font-bold text-purple-700">3.5%</div>
                    <div className="text-xs text-gray-600 mt-1">Max Interest p.a.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-10 border-2 border-purple-100">
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center mr-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Mobile-First Statement Design</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-gradient-to-br from-indigo-50 to-white rounded-2xl">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Instant Access</h4>
                <p className="text-sm text-gray-600">Download statements directly from the MariBank app with no wait time</p>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-pink-50 to-white rounded-2xl">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Transaction Tags</h4>
                <p className="text-sm text-gray-600">Automatic categorization of spending, savings, and goal transfers</p>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-white rounded-2xl">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Visual Progress</h4>
                <p className="text-sm text-gray-600">Goal achievement percentages and savings milestones highlighted</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion Process */}
      <section id="converter" className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Convert MariBank Statements in 3 Simple Steps
          </h2>

          <div className="space-y-8">
            <div className="relative flex items-start gap-8">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold shadow-xl">
                1
              </div>
              <div className="flex-1 bg-gradient-to-r from-indigo-50 to-white p-8 rounded-2xl border-2 border-indigo-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Download Your Statement from MariBank App</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Open MariBank app → Tap &quot;Account&quot; tab → Select your savings account → Tap &quot;Statements&quot; → Choose the month → Download PDF. MariBank provides instant access to all historical statements including Goal Saver and Savings Circle details.
                </p>
                <div className="flex items-start gap-3 bg-indigo-100 text-indigo-900 p-4 rounded-xl">
                  <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm"><strong>Tip:</strong> Download statements for all your Goal Savers and Savings Circles to get a complete financial picture.</span>
                </div>
              </div>
            </div>

            <div className="relative flex items-start gap-8">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-pink-600 to-purple-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold shadow-xl">
                2
              </div>
              <div className="flex-1 bg-gradient-to-r from-pink-50 to-white p-8 rounded-2xl border-2 border-pink-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Upload to Our Secure Browser Converter</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Visit our homepage and drag your MariBank PDF into the converter box. All processing happens locally in your browser—your statement never uploads to any server. Optimized for MariBank&apos;s goal-oriented statement format and mobile design.
                </p>
                <div className="flex items-start gap-3 bg-pink-100 text-pink-900 p-4 rounded-xl">
                  <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm"><strong>100% Secure:</strong> Client-side processing means your MariBank data stays on your device throughout the entire conversion.</span>
                </div>
              </div>
            </div>

            <div className="relative flex items-start gap-8">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold shadow-xl">
                3
              </div>
              <div className="flex-1 bg-gradient-to-r from-purple-50 to-white p-8 rounded-2xl border-2 border-purple-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Download Your Formatted Excel File</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Within seconds, receive an organized Excel file with columns for Date, Description, Amount, Balance, Goal Name, Savings Circle ID, Interest Type, and Transaction Category. Perfect for financial planning, goal tracking, and accounting integration.
                </p>
                <div className="flex items-start gap-3 bg-purple-100 text-purple-900 p-4 rounded-xl">
                  <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v2a2 2 0 100 4v2a2 2 0 01-2 2H4a2 2 0 01-2-2v-2a2 2 0 100-4V6z" />
                  </svg>
                  <span className="text-sm"><strong>Bonus Features:</strong> Automatic formulas for goal progress calculation, interest summaries, and savings velocity analysis.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <a
              href="/"
              className="inline-flex items-center px-12 py-6 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white text-xl font-bold rounded-2xl hover:shadow-2xl transition-all shadow-xl"
            >
              Start Converting Now - Free
              <svg className="w-6 h-6 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 px-4 bg-gradient-to-br from-indigo-50 via-pink-50 to-purple-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            <details className="group bg-white p-8 rounded-3xl shadow-lg border-2 border-indigo-100 hover:border-indigo-300 transition-all">
              <summary className="text-xl font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                <span>How do I download statements from MariBank?</span>
                <svg className="w-6 h-6 text-indigo-600 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="text-gray-700 leading-relaxed mt-4 pt-4 border-t border-gray-100">
                Open the MariBank mobile app, tap the &quot;Account&quot; tab at the bottom, select your savings account, scroll down to find &quot;Statements,&quot; choose the month you need, and tap &quot;Download&quot; to save as PDF. MariBank provides instant statement access for all past months including detailed breakdowns of Goal Saver accounts and Savings Circles. No request or approval process required.
              </p>
            </details>

            <details className="group bg-white p-8 rounded-3xl shadow-lg border-2 border-pink-100 hover:border-pink-300 transition-all">
              <summary className="text-xl font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                <span>Can the converter track my Goal Saver progress?</span>
                <svg className="w-6 h-6 text-pink-600 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="text-gray-700 leading-relaxed mt-4 pt-4 border-t border-gray-100">
                Yes! MariBank statements clearly label transactions by goal name, and our converter extracts this information into dedicated columns. You&apos;ll see which transactions contribute to which goals (e.g., &quot;Vacation Fund,&quot; &quot;Emergency Savings,&quot; &quot;New Laptop&quot;). The Excel output includes formulas to calculate goal progress percentages, estimated completion dates based on current contribution rates, and monthly savings velocity for each goal.
              </p>
            </details>

            <details className="group bg-white p-8 rounded-3xl shadow-lg border-2 border-purple-100 hover:border-purple-300 transition-all">
              <summary className="text-xl font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                <span>How does the converter handle Savings Circles?</span>
                <svg className="w-6 h-6 text-purple-600 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="text-gray-700 leading-relaxed mt-4 pt-4 border-t border-gray-100">
                Savings Circle transactions (lock-ins, interest payments, maturities) are clearly identified in MariBank statements with circle IDs, durations, and interest rates. Our converter captures all this data, creating separate columns for Circle ID, Lock Duration, Interest Rate, Maturity Date, and Principal Amount. You can track multiple circles simultaneously, compare returns across different durations, and plan your circle creation strategy for optimal interest earnings.
              </p>
            </details>

            <details className="group bg-white p-8 rounded-3xl shadow-lg border-2 border-green-100 hover:border-green-300 transition-all">
              <summary className="text-xl font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                <span>Is this tool suitable for business use?</span>
                <svg className="w-6 h-6 text-green-600 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="text-gray-700 leading-relaxed mt-4 pt-4 border-t border-gray-100">
                While MariBank primarily targets personal banking, freelancers and sole proprietors using MariBank for business transactions can benefit from our converter. The Excel output is formatted for easy integration with accounting software like Xero, QuickBooks, or MYOB. You can categorize transactions, track business expenses, and maintain organized financial records for tax filing and business planning purposes.
              </p>
            </details>

            <details className="group bg-white p-8 rounded-3xl shadow-lg border-2 border-orange-100 hover:border-orange-300 transition-all">
              <summary className="text-xl font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between">
                <span>How secure is the conversion process?</span>
                <svg className="w-6 h-6 text-orange-600 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="text-gray-700 leading-relaxed mt-4 pt-4 border-t border-gray-100">
                Your MariBank data security is our highest priority. We use 100% client-side processing—the PDF conversion happens entirely in your web browser using JavaScript. Your statement file never uploads to any server, cloud service, or external system. All processing occurs locally on your device, and no banking data is ever stored, logged, or transmitted anywhere. When you close the browser tab, all data is immediately cleared from memory. This architecture provides bank-level security for your digital banking statements.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white font-bold mb-6">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Trusted by MariBank Users Across Singapore
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Start Converting Your MariBank Statements Today
          </h2>
          <p className="text-xl text-white/90 mb-10 leading-relaxed max-w-2xl mx-auto">
            Track your savings goals, monitor Savings Circles, and optimize your financial strategy with instant Excel conversion. Free, secure, and designed specifically for MariBank&apos;s goal-based banking.
          </p>
          <a
            href="/"
            className="inline-flex items-center px-12 py-6 bg-white text-indigo-600 text-xl font-bold rounded-2xl hover:bg-gray-50 transition-all shadow-2xl hover:shadow-3xl"
          >
            Convert Now - It&apos;s Free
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
