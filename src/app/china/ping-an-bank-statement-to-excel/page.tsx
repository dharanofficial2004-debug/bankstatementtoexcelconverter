import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("平安银行", "Ping An Bank", "ping-an-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "平安银行流水转Excel", item: `${siteUrl}/china/ping-an-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "平安银行流水转Excel工具",
  url: `${siteUrl}/china/ping-an-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "平安口袋银行流水PDF一键转Excel，自动提取交易明细，免费安全。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "平安口袋银行App如何下载账户流水？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开「平安口袋银行」App（注意与「平安金融壹账通」区分），登录后进入「账户」→选择储蓄账户→「交易记录」，设置日期范围查询记录。可下载单笔电子回单PDF。如需完整账户流水，建议登录平安银行网上银行（bank.pingan.com）下载电子对账单。",
      },
    },
    {
      "@type": "Question",
      name: "平安银行储蓄卡和信用卡的流水在哪里下载？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "储蓄卡流水在「平安口袋银行」App中下载；信用卡账单需在「平安好车主」或平安银行信用卡专属App中下载，或通过平安银行网上银行信用卡账单页面获取。两者是不同App，请勿混淆。",
      },
    },
    {
      "@type": "Question",
      name: "平安银行流水PDF格式有什么特点？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "平安银行数字版PDF采用标准表格格式，包含交易日期、交易描述（收付款方信息）、借方金额、贷方金额和账户余额。格式清晰，本工具可高精度识别提取，通常无需人工校对。",
      },
    },
    {
      "@type": "Question",
      name: "平安银行口袋银行的账单导出功能是什么？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "平安口袋银行App内置一定的账单统计功能，支持查看月度收支概览。如需完整交易数据的Excel文件（包含每笔明细），需要先从App或网银下载PDF流水，再通过本工具转换为Excel，以便进行更灵活的数据分析。",
      },
    },
    {
      "@type": "Question",
      name: "转换平安银行流水需要提供任何账户信息吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "完全不需要。本工具只处理您已经下载好的PDF文件，不需要您的平安银行账号、密码、手机号或任何个人信息。所有处理在浏览器本地完成，数据不上传至服务器。",
      },
    },
  ],
};

export default function PingAnPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-orange-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-orange-600">首页</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-orange-600">中国银行流水转Excel</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">平安银行</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold mb-6">
            股份制银行 · 客服热线 95511
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            平安银行流水转Excel
            <span className="block text-orange-600 mt-2">口袋银行账单导出指南</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-10 leading-relaxed">
            平安银行（Ping An Bank）隶属于平安集团，依托集团金融科技优势，口袋银行App功能丰富。本工具支持将平安口袋银行App及网上银行下载的流水PDF转换为Excel，提取完整交易记录。
          </p>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-orange-600 text-white rounded-xl font-bold text-lg hover:bg-orange-700 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">平安银行App使用指南</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-orange-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-5">平安口袋银行（储蓄账户）</h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-orange-600 font-bold">①</span>打开「平安口袋银行」App并登录</li>
                <li className="flex gap-2"><span className="text-orange-600 font-bold">②</span>点击「账户」→选择储蓄账户</li>
                <li className="flex gap-2"><span className="text-orange-600 font-bold">③</span>进入「交易记录」，筛选日期范围</li>
                <li className="flex gap-2"><span className="text-orange-600 font-bold">④</span>点击单笔交易下载电子回单PDF</li>
                <li className="flex gap-2"><span className="text-orange-600 font-bold">⑤</span>完整流水通过网银下载</li>
              </ol>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-5">平安银行网上银行</h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-gray-600 font-bold">①</span>访问 bank.pingan.com 登录个人网银</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">②</span>进入「账户查询」→「交易明细」</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">③</span>选择账户和日期范围</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">④</span>点击「导出」→选择PDF格式</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">三步完成流水转换</h2>
          <div className="space-y-5">
            {[
              { n: "01", t: "下载平安银行流水PDF", d: "通过平安口袋银行App下载电子回单，或通过 bank.pingan.com 网银下载完整账户对账单PDF。" },
              { n: "02", t: "上传PDF自动提取", d: "将PDF拖拽上传，AI自动识别平安银行格式，提取所有交易字段，支持多页文件。" },
              { n: "03", t: "下载Excel文件", d: "预览核对无误后下载xlsx或csv，格式标准可直接用于个人财务分析和记账软件。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex-shrink-0 w-14 h-14 bg-orange-600 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-orange-600 text-white text-xl font-bold rounded-xl hover:bg-orange-700 transition-all shadow-xl">
              立即转换平安银行流水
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
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-orange-50 hover:text-orange-600 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/china-merchants-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-orange-50 hover:text-orange-600 transition-colors">招商银行流水转换</Link>
            <Link href="/china/china-minsheng-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-orange-50 hover:text-orange-600 transition-colors">民生银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
