import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("浦发银行", "Shanghai Pudong Development Bank", "shanghai-pudong-development-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "浦发银行流水转Excel", item: `${siteUrl}/china/shanghai-pudong-development-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "浦发银行流水转Excel工具",
  url: `${siteUrl}/china/shanghai-pudong-development-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "浦发银行浦大喜奔流水PDF一键转Excel，自动提取交易明细，免费安全。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "浦发银行浦大喜奔App如何下载交易明细？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开「浦大喜奔」App（浦发银行官方个人银行App），登录后进入「账户」→选择储蓄账户→「交易明细」，设置日期范围查询。可下载单笔电子回单PDF。如需完整账户流水，建议登录浦发银行网上银行（spdb.com.cn）→「账户查询」→「交易明细查询」→导出PDF。",
      },
    },
    {
      "@type": "Question",
      name: "浦发银行电子回单和完整对账单有什么区别？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "电子回单是单笔交易的PDF凭证，通过浦大喜奔App直接下载，适合证明某一笔具体交易。完整对账单包含指定时间段内所有交易记录，通过网上银行下载，适合贷款申请或年度财务整理。两种格式均可用本工具转换为Excel。",
      },
    },
    {
      "@type": "Question",
      name: "浦发银行流水能同时转换储蓄和信用卡吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "储蓄卡流水和信用卡账单需分别下载，然后分别上传转换。浦大喜奔App主要管理储蓄账户；浦发银行信用卡账单需通过浦发银行信用卡App或网上银行信用卡页面单独下载。",
      },
    },
    {
      "@type": "Question",
      name: "浦发银行流水转换时有哪些注意事项？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "建议使用数字版PDF（非扫描件）以确保最高准确率。转换完成后请在预览界面核对：①交易总笔数是否与原始PDF一致；②首末余额是否匹配；③关键交易（如工资、大额转账）金额是否正确。如发现差异，可手动修正后再下载。",
      },
    },
    {
      "@type": "Question",
      name: "浦发银行流水可以查几年的记录？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "浦发银行手机银行通常可查近1年交易记录，网上银行可查更长时间段。如需2年以上历史记录，可前往浦发银行网点开具历史流水证明，或拨打客服 95528 了解具体可查询范围。",
      },
    },
  ],
};

export default function SPDBPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-teal-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-teal-700">首页</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-teal-700">中国银行流水转Excel</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">浦发银行</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-semibold mb-6">
            股份制银行 · 客服热线 95528
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            浦发银行流水转Excel
            <span className="block text-teal-700 mt-2">浦大喜奔App操作指南</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-6 leading-relaxed">
            上海浦东发展银行（SPDB）简称浦发银行，浦大喜奔是其官方个人银行App。本工具支持浦发银行流水和电子回单PDF转换为Excel，自动提取完整交易记录。
          </p>
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-800 mb-8 max-w-3xl">
            <strong>提示：</strong>完整账户流水（多笔汇总）建议通过浦发银行网上银行（spdb.com.cn）下载，浦大喜奔App主要支持单笔电子回单。
          </div>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-teal-700 text-white rounded-xl font-bold text-lg hover:bg-teal-800 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">获取浦发银行流水步骤</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-teal-50 rounded-2xl p-8 border border-teal-100">
              <h3 className="text-xl font-bold text-gray-900 mb-5">浦大喜奔App（电子回单）</h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-teal-600 font-bold">①</span>打开「浦大喜奔」App并登录</li>
                <li className="flex gap-2"><span className="text-teal-600 font-bold">②</span>进入「账户」→选择账户</li>
                <li className="flex gap-2"><span className="text-teal-600 font-bold">③</span>查看「交易明细」列表</li>
                <li className="flex gap-2"><span className="text-teal-600 font-bold">④</span>点击单笔交易下载电子回单</li>
              </ol>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-5">网上银行（完整流水）</h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-gray-600 font-bold">①</span>登录 spdb.com.cn 个人网银</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">②</span>「账户查询」→「交易明细查询」</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">③</span>选择账户和日期范围</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">④</span>导出PDF格式完整流水</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">流水转Excel步骤</h2>
          <div className="space-y-5">
            {[
              { n: "01", t: "上传浦发银行PDF", d: "将从浦大喜奔App或网上银行下载的PDF上传，支持电子回单和完整对账单，支持多页文件。" },
              { n: "02", t: "AI自动识别提取", d: "工具识别浦发银行PDF格式，提取交易日期、摘要、借贷金额和余额，支持中文字段。" },
              { n: "03", t: "核对并下载Excel", d: "在预览界面核对数据无误后，下载xlsx或csv文件，可用于记账、报销或财务整理。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex-shrink-0 w-14 h-14 bg-teal-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-teal-700 text-white text-xl font-bold rounded-xl hover:bg-teal-800 transition-all shadow-xl">
              立即转换浦发银行流水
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
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-teal-50 hover:text-teal-700 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/china-everbright-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-teal-50 hover:text-teal-700 transition-colors">光大银行流水转换</Link>
            <Link href="/china/huaxia-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-teal-50 hover:text-teal-700 transition-colors">华夏银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
