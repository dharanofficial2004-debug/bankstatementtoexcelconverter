import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("建设银行", "China Construction Bank", "china-construction-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "建设银行流水转Excel", item: `${siteUrl}/china/china-construction-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "建设银行流水转Excel工具",
  url: `${siteUrl}/china/china-construction-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "建设银行流水PDF一键转Excel，自动提取交易明细，免费安全。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "建行生活App如何查询和下载交易流水？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开建行生活App，登录后点击底部「金融」→「账户查询」→选择账户→「交易明细」。可按日期筛选，点击单笔交易可查看详情并下载电子回单PDF。如需完整账户流水，登录建设银行网上银行（ccb.com）→「账户管理」→「交易明细查询」→可下载PDF格式对账单。",
      },
    },
    {
      "@type": "Question",
      name: "建设银行龙卡信用卡账单怎么转Excel？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "建设银行龙卡信用卡账单与储蓄卡流水是不同的文件。信用卡账单可在建行生活App的「信用卡」→「账单查询」中下载PDF。将账单PDF上传至本工具，即可转换为Excel，包含账单日期、交易商户、交易金额等信息。",
      },
    },
    {
      "@type": "Question",
      name: "建行流水PDF有密码保护怎么办？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "部分建设银行电子对账单设有PDF密码（通常为您的证件号后六位或其他提示密码）。请先用PDF阅读器输入密码打开文件，确认可正常查看后再上传转换。如不知道密码，请联系建设银行客服95533查询。",
      },
    },
    {
      "@type": "Question",
      name: "建设银行电子回单和完整流水有区别吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "是的。电子回单是单笔交易的凭证PDF，仅显示该笔交易信息。完整账户流水是指定时间段内所有交易的汇总，通常通过网上银行下载电子对账单获取。两种格式均支持转换，但完整流水包含更多交易记录，更适合做账或提交给机构。",
      },
    },
    {
      "@type": "Question",
      name: "导出的Excel是什么格式？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "导出的Excel文件包含：交易日期、交易摘要（收付款方信息、交易类型）、借方金额（支出）、贷方金额（收入）、账户余额。格式标准，可直接在Excel中使用数据透视表分析，或导入金蝶、用友等财务系统。",
      },
    },
  ],
};

export default function CCBPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-blue-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-blue-700">首页</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-blue-700">中国银行流水转Excel</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">建设银行</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-6">
            国有银行 · 客服热线 95533
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            建设银行流水转Excel
            <span className="block text-blue-700 mt-2">龙卡账户明细导出指南</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-10 leading-relaxed">
            中国建设银行（CCB）是中国第二大银行，龙卡产品系列服务数亿用户。本工具支持建行生活App及网上银行下载的流水和电子回单PDF转换为Excel，自动识别龙卡账户格式。
          </p>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-blue-700 text-white rounded-xl font-bold text-lg hover:bg-blue-800 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      {/* Account types */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">支持的建设银行账户类型</h2>
          <p className="text-gray-600 mb-10">不同账户类型流水格式有所不同，均支持转换</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "龙卡储蓄账户", desc: "日常消费和收入记录，含工资入账、转账、消费明细等。是最常见的流水转换需求。", tag: "最常用" },
              { title: "龙卡信用卡账单", desc: "信用卡月账单，含账单日、还款日、消费明细、利息费用。与储蓄卡流水格式不同。", tag: "信用卡" },
              { title: "建行理财账户", desc: "理财产品交易记录，含购买、赎回、收益入账。如需完整理财流水建议通过网银获取。", tag: "理财" },
            ].map((item) => (
              <div key={item.title} className="bg-blue-50 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900">{item.title}</h3>
                  <span className="px-2 py-1 bg-blue-200 text-blue-800 text-xs rounded-lg">{item.tag}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download guide */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">下载建设银行流水步骤</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-5">建行生活App</h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-blue-600 font-bold">①</span>打开建行生活App，完成登录</li>
                <li className="flex gap-2"><span className="text-blue-600 font-bold">②</span>点击底部「金融」→「账户查询」</li>
                <li className="flex gap-2"><span className="text-blue-600 font-bold">③</span>选择龙卡账户，点击「交易明细」</li>
                <li className="flex gap-2"><span className="text-blue-600 font-bold">④</span>设置日期范围，查看交易列表</li>
                <li className="flex gap-2"><span className="text-blue-600 font-bold">⑤</span>点击单笔交易下载电子回单PDF</li>
              </ol>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-5">网上银行（推荐完整流水）</h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-gray-600 font-bold">①</span>访问 ccb.com 登录个人网银</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">②</span>进入「账户管理」→「交易明细查询」</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">③</span>选择账户和日期范围</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">④</span>点击「查询」获取结果</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">⑤</span>点击「打印/导出」保存PDF</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion steps */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">流水转Excel步骤</h2>
          <div className="space-y-5">
            {[
              { n: "01", t: "上传建行流水PDF", d: "将从建行生活App或网上银行下载的PDF上传。支持龙卡储蓄、龙卡信用卡账单，支持带密码保护的PDF（需先解密）。" },
              { n: "02", t: "AI识别建行格式", d: "自动识别建设银行标准PDF格式，提取交易日期、摘要信息、借贷金额和账户余额，支持多页文件。" },
              { n: "03", t: "下载Excel", d: "预览无误后下载xlsx或csv文件，标准列格式可直接用于记账、报税或提交财务审计。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-blue-50 rounded-2xl p-6">
                <div className="flex-shrink-0 w-14 h-14 bg-blue-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-blue-700 text-white text-xl font-bold rounded-xl hover:bg-blue-800 transition-all shadow-xl">
              立即转换建设银行流水
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">常见问题</h2>
          <div className="space-y-5">
            {faqSchema.mainEntity.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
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
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-blue-50 hover:text-blue-700 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/bank-of-china-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-blue-50 hover:text-blue-700 transition-colors">中国银行流水转换</Link>
            <Link href="/china/icbc-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-blue-50 hover:text-blue-700 transition-colors">工商银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
