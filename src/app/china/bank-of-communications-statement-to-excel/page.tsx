import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("交通银行", "Bank of Communications", "bank-of-communications-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "交通银行流水转Excel", item: `${siteUrl}/china/bank-of-communications-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "交通银行流水转Excel工具",
  url: `${siteUrl}/china/bank-of-communications-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "交通银行流水PDF一键转Excel，自动提取交易明细，免费安全。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "交通银行手机银行怎么查流水？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开「交通银行手机银行」App，登录后点击「账户」→选择账户→「交易明细」，可设置日期范围查询。单笔交易点击可查看详情并下载电子回单PDF。如需完整账户流水，请登录交通银行网上银行（bankcomm.com）下载电子对账单。",
      },
    },
    {
      "@type": "Question",
      name: "交通银行沃德卡和普通储蓄卡流水格式一样吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "交通银行沃德卡（Waldorf卡）是交行的高端信用卡产品，其账单格式与普通太平洋信用卡类似，但与储蓄账户流水是不同的文件。储蓄账户流水包含存取款、转账等记录；信用卡账单包含消费、还款、利息等记录。两种格式均可用本工具转换。",
      },
    },
    {
      "@type": "Question",
      name: "交行流水PDF可以直接转Excel吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "可以。将从交通银行手机银行或网上银行下载的PDF流水上传至本工具，AI自动识别交通银行的表格格式，提取所有交易记录，几秒内生成Excel文件。",
      },
    },
    {
      "@type": "Question",
      name: "多页流水可以一次性转换吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "可以。本工具支持多页PDF一次性转换，所有页面的交易记录将合并到同一个Excel文件中，按日期顺序排列，无需分页处理。",
      },
    },
    {
      "@type": "Question",
      name: "转换后的Excel有哪些列？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "转换后的Excel标准列包含：交易日期、交易摘要（收付款信息、交易类型）、借方金额（支出）、贷方金额（收入）、账户余额。如原始PDF含支票号码，也会单独提取到对应列。",
      },
    },
  ],
};

export default function BOCOMPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-blue-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-blue-800">首页</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-blue-800">中国银行流水转Excel</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">交通银行</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-6">
            国有银行 · 客服热线 95559
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            交通银行流水转Excel
            <span className="block text-blue-800 mt-2">交易明细快速导出</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-10 leading-relaxed">
            交通银行（Bank of Communications）是中国第五大国有控股商业银行，太平洋卡产品系列广受个人用户使用。本工具支持交行手机银行及网上银行流水PDF转换为Excel，自动提取完整交易记录。
          </p>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-blue-800 text-white rounded-xl font-bold text-lg hover:bg-blue-900 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      {/* FAQ-first layout */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">常见问题解答</h2>
          <p className="text-gray-600 mb-10">关于交通银行流水转换，这里是最常见的问题</p>
          <div className="space-y-5">
            {faqSchema.mainEntity.map((faq, i) => (
              <div key={i} className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="font-bold text-gray-900 mb-3">{faq.name}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{faq.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion steps */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">三步完成流水转换</h2>
          <div className="space-y-5">
            {[
              { n: "01", t: "获取交通银行流水PDF", d: "通过交行手机银行App下载电子回单，或登录 bankcomm.com 网上银行下载完整账户对账单PDF。" },
              { n: "02", t: "上传并自动提取", d: "将PDF拖拽上传，AI自动识别交通银行格式，提取交易日期、摘要、借贷金额和余额，支持多页文件。" },
              { n: "03", t: "下载Excel文件", d: "预览核对后下载xlsx或csv，格式标准可导入财务系统，或在Excel中进行数据分析处理。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex-shrink-0 w-14 h-14 bg-blue-800 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-blue-800 text-white text-xl font-bold rounded-xl hover:bg-blue-900 transition-all shadow-xl">
              立即转换交通银行流水
            </Link>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-gray-500 mb-4">相关银行转换指南：</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-blue-50 hover:text-blue-800 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/icbc-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-blue-50 hover:text-blue-800 transition-colors">工商银行流水转换</Link>
            <Link href="/china/postal-savings-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-blue-50 hover:text-blue-800 transition-colors">邮储银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
