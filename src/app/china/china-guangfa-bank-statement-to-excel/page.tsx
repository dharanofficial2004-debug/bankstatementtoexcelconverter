import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("广发银行", "Guangfa Bank", "china-guangfa-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "广发银行流水转Excel", item: `${siteUrl}/china/china-guangfa-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "广发银行流水转Excel工具",
  url: `${siteUrl}/china/china-guangfa-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "广发银行流水PDF一键转Excel，自动提取交易明细，免费安全。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "广发银行App如何查询交易明细并下载流水？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开「广发银行」官方App，登录后进入「账户」→选择储蓄账户→「交易明细」，设置日期范围查询记录。可下载单笔电子回单PDF。如需完整账户流水，建议登录广发银行网上银行（cgbchina.com.cn）下载电子对账单。具体操作界面以App实际版本为准。",
      },
    },
    {
      "@type": "Question",
      name: "广发银行储蓄卡和信用卡账单分开管理吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "是的。广发银行储蓄账户流水通过「广发银行」App或网上银行获取；信用卡账单通常在「广发银行信用卡」App中查看和下载。两者是独立管理的，请根据您的需求选择对应渠道。",
      },
    },
    {
      "@type": "Question",
      name: "广发银行流水PDF有什么格式特点？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "广发银行的电子对账单采用标准表格格式，包含账户信息、查询时间段、逐笔交易记录（日期、摘要、借贷金额、余额）和汇总信息。本工具可识别并正确提取所有字段。",
      },
    },
    {
      "@type": "Question",
      name: "广发银行是广东发展银行吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "是的。广发银行全称为「广东发展银行股份有限公司」（Guangdong Development Bank），简称广发银行，总部位于广州，是中国十二家全国性股份制商业银行之一，业务覆盖全国各主要城市。",
      },
    },
    {
      "@type": "Question",
      name: "转换后的Excel文件可以用于哪些用途？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "转换后的Excel可用于：个人记账和收支分析、企业财务报销核对、年度收入统计、税务申报数据整理、与记账软件（用友、金蝶）集成。请注意，本工具导出的Excel不具备银行盖章效力，不可直接用于贷款或签证等需要官方证明的场合。",
      },
    },
  ],
};

export default function GDBPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-pink-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-pink-700">首页</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-pink-700">中国银行流水转Excel</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">广发银行</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-pink-100 text-pink-800 rounded-full text-sm font-semibold mb-6">
            股份制银行 · 客服热线 95508
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            广发银行流水转Excel
            <span className="block text-pink-700 mt-2">账单PDF转换指南</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-6 leading-relaxed">
            广东发展银行（广发银行）是重要的全国性股份制商业银行，以信用卡业务见长。本工具支持广发银行储蓄账户流水和信用卡账单PDF转换为Excel，自动提取完整交易记录。
          </p>
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-800 mb-8 max-w-3xl">
            <strong>说明：</strong>具体App菜单路径以广发银行App实际版本为准，如遇问题可拨打客服 95508 获取帮助。
          </div>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-pink-700 text-white rounded-xl font-bold text-lg hover:bg-pink-800 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">获取广发银行流水步骤</h2>
          <div className="space-y-5">
            {[
              { n: "01", t: "通过广发银行App或网银下载PDF", d: "打开「广发银行」App，进入「账户」→「交易明细」，下载电子回单PDF；或登录 cgbchina.com.cn 网上银行下载完整账户对账单。" },
              { n: "02", t: "上传PDF自动提取数据", d: "将PDF上传至本工具，AI自动识别广发银行格式，提取全部交易字段，支持多页PDF。" },
              { n: "03", t: "核对并下载Excel", d: "在预览界面核对交易数据，确认准确后下载xlsx或csv文件，用于个人财务管理或会计核对。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-pink-50 rounded-2xl p-6 border border-pink-100">
                <div className="flex-shrink-0 w-14 h-14 bg-pink-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-pink-700 text-white text-xl font-bold rounded-xl hover:bg-pink-800 transition-all shadow-xl">
              立即转换广发银行流水
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">常见问题</h2>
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
          <p className="text-sm text-gray-500 mb-4">相关银行转换指南：</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-pink-50 hover:text-pink-700 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/huaxia-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-pink-50 hover:text-pink-700 transition-colors">华夏银行流水转换</Link>
            <Link href="/china/china-zheshang-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-pink-50 hover:text-pink-700 transition-colors">浙商银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
