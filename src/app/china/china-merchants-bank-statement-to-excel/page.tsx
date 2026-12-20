import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("招商银行", "China Merchants Bank", "china-merchants-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "招商银行流水转Excel", item: `${siteUrl}/china/china-merchants-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "招商银行流水转Excel工具",
  url: `${siteUrl}/china/china-merchants-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "招商银行流水PDF一键转Excel，支持一网通明细，自动提取交易数据。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "招商银行App如何导出交易流水？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开「招商银行」App，登录后进入「账户」→选择账户→「交易明细」，设置日期范围查询记录。点击右上角可选择按条件筛选。如需完整流水PDF，建议通过招商银行网上银行一网通（cmbchina.com）下载电子对账单，支持更长时间段的历史记录。",
      },
    },
    {
      "@type": "Question",
      name: "招行一网通和App获取的流水有什么区别？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "招商银行App适合查看近期交易和下载单笔电子回单；一网通（PC端网上银行）支持下载长达数年的完整账户对账单PDF，格式更完整，适合贷款申请、财务审计等正式用途。两种来源的流水均可用本工具转换为Excel。",
      },
    },
    {
      "@type": "Question",
      name: "招商银行信用卡账单也能转Excel吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "可以。招商银行信用卡账单（掌上生活App或一网通下载的月度账单PDF）可单独上传转换。信用卡账单和储蓄卡流水的列格式有所不同——账单包含账单日、还款日、消费商户、金额等字段，转换后Excel会保留这些信息。",
      },
    },
    {
      "@type": "Question",
      name: "招行流水PDF格式有加密吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "招商银行部分电子对账单设有PDF开启密码，通常密码为您的证件号码后六位或其他指定规则（下载时会有说明）。请先确认PDF可正常打开和阅读，再上传进行转换。如遇密码问题请联系招行客服 95555。",
      },
    },
    {
      "@type": "Question",
      name: "转换招行流水需要多长时间？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "数字版招商银行PDF通常在5-10秒内完成转换。扫描版PDF因需OCR识别，可能需要15-30秒。文件越大、页数越多，处理时间略长，但通常不超过1分钟。",
      },
    },
  ],
};

export default function CMBPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-red-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-red-700">首页</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-red-700">中国银行流水转Excel</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">招商银行</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-red-100 text-red-700 rounded-full text-sm font-semibold mb-6">
            股份制银行 · 客服热线 95555
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            招商银行流水转Excel
            <span className="block text-red-700 mt-2">一网通明细一键导出</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-10 leading-relaxed">
            招商银行（CMB）以出色的数字银行体验著称，招商银行App和一网通是国内口碑最好的个人银行产品之一。本工具完全兼容招行App和一网通下载的流水PDF格式，自动提取完整交易记录。
          </p>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-red-700 text-white rounded-xl font-bold text-lg hover:bg-red-800 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">获取招商银行流水的两种方式</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-red-50 rounded-2xl p-8 border border-red-100">
              <h3 className="text-xl font-bold text-gray-900 mb-5">招商银行App</h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-red-600 font-bold">①</span>打开招商银行App，完成登录</li>
                <li className="flex gap-2"><span className="text-red-600 font-bold">②</span>点击「账户」→选择储蓄账户</li>
                <li className="flex gap-2"><span className="text-red-600 font-bold">③</span>进入「交易明细」，设置日期范围</li>
                <li className="flex gap-2"><span className="text-red-600 font-bold">④</span>点击单笔交易可下载电子回单PDF</li>
              </ol>
              <p className="mt-4 text-xs text-gray-500">信用卡账单需在「掌上生活」App中另行下载</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-5">一网通（推荐完整流水）</h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-gray-600 font-bold">①</span>登录 cmbchina.com 一网通</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">②</span>进入「查询」→「账户流水查询」</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">③</span>选择账户和日期范围（支持多年历史）</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">④</span>点击「导出」→「PDF格式」</li>
              </ol>
              <p className="mt-4 text-xs text-gray-500">一网通支持下载最长数年的完整账户流水</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">三步完成转换</h2>
          <div className="space-y-5">
            {[
              { n: "01", t: "上传招行流水PDF", d: "将从招商银行App或一网通下载的PDF上传。支持储蓄账户流水和信用卡账单，支持多页文件。" },
              { n: "02", t: "AI识别招行格式", d: "自动识别招商银行PDF格式，提取交易日期、摘要信息、借贷金额和账户余额，准确处理招行标准字段。" },
              { n: "03", t: "下载Excel", d: "预览核对无误后，下载xlsx或csv文件，可直接用于个人财务分析、报销整理或会计核对。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-sm">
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
              立即转换招商银行流水
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">常见问题</h2>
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
          <p className="text-sm text-gray-500 mb-4">相关银行转换指南：</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-red-50 hover:text-red-700 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/ping-an-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-red-50 hover:text-red-700 transition-colors">平安银行流水转换</Link>
            <Link href="/china/china-citic-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-red-50 hover:text-red-700 transition-colors">中信银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
