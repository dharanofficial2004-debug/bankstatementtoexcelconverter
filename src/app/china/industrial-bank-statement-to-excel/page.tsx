import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("兴业银行", "Industrial Bank", "industrial-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "兴业银行流水转Excel", item: `${siteUrl}/china/industrial-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "兴业银行流水转Excel工具",
  url: `${siteUrl}/china/industrial-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "兴业银行流水PDF一键转Excel，支持兴业生活App电子回单，自动提取交易明细。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "兴业银行兴业生活App如何查询交易明细？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开「兴业生活」App，登录后点击底部「财富」→「我的账户」→选择账户→「交易明细」，可按时间筛选查询。点击单笔交易可查看详情并下载该笔电子回单PDF。如需完整账户流水，建议登录兴业银行网上银行（cib.com.cn）下载电子对账单。",
      },
    },
    {
      "@type": "Question",
      name: "兴业银行电子回单和完整流水有什么区别？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "兴业银行的电子回单是单笔交易的证明文件，通过兴业生活App可直接下载。完整账户流水是指定周期内所有交易的汇总，通常通过网上银行获取。如果您仅需证明某一笔具体交易，电子回单即可；如需整体收支记录，请通过网银下载完整对账单。",
      },
    },
    {
      "@type": "Question",
      name: "兴业银行流水转换准确吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "数字版兴业银行PDF转换准确率高。工具可识别兴业银行标准表格格式，提取交易日期、摘要、金额和余额。由于兴业银行部分功能以App实际为准，建议转换后在预览界面核对数据，确认无误后再下载。",
      },
    },
    {
      "@type": "Question",
      name: "兴业银行的账户流水格式有什么特点？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "兴业银行的账户流水PDF通常包含账户基本信息（户名、账号末四位）、查询时间段、交易列表（日期、摘要、借贷金额、余额）以及汇总信息。格式与国内主流银行类似，本工具可正常处理。",
      },
    },
    {
      "@type": "Question",
      name: "兴业银行信用卡账单也可以转换吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "可以。兴业银行信用卡账单可通过兴业生活App中的「信用卡」→「账单查询」下载PDF。上传信用卡账单PDF后，工具会提取账单日期、消费商户、金额等信息，输出为Excel格式。",
      },
    },
  ],
};

export default function CIBPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-orange-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-orange-700">首页</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-orange-700">中国银行流水转Excel</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">兴业银行</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-orange-100 text-orange-800 rounded-full text-sm font-semibold mb-6">
            股份制银行 · 客服热线 95561
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            兴业银行流水转Excel
            <span className="block text-orange-700 mt-2">交易数据提取指南</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-6 leading-relaxed">
            兴业银行（Industrial Bank，CIB）是中国重要的全国性股份制商业银行，总部位于福州。兴业生活App是其官方个人银行App。本工具支持将兴业生活App及网上银行下载的流水PDF转换为Excel。
          </p>
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-800 mb-8 max-w-3xl">
            <strong>说明：</strong>完整账户流水建议通过兴业银行网上银行（cib.com.cn）下载。兴业生活App主要支持单笔电子回单下载，部分功能以App实际为准。
          </div>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-orange-700 text-white rounded-xl font-bold text-lg hover:bg-orange-800 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">获取兴业银行流水</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-orange-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-5">兴业生活App（电子回单）</h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-orange-600 font-bold">①</span>打开「兴业生活」App并登录</li>
                <li className="flex gap-2"><span className="text-orange-600 font-bold">②</span>点击「财富」→「我的账户」</li>
                <li className="flex gap-2"><span className="text-orange-600 font-bold">③</span>选择账户→「交易明细」</li>
                <li className="flex gap-2"><span className="text-orange-600 font-bold">④</span>点击单笔交易下载电子回单</li>
              </ol>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-5">网上银行（完整流水）</h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2"><span className="text-gray-600 font-bold">①</span>登录 cib.com.cn 个人网银</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">②</span>进入「账户查询」→「交易明细」</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">③</span>设置日期范围查询</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">④</span>导出PDF格式流水</li>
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
              { n: "01", t: "上传兴业银行PDF", d: "将从兴业生活App或网上银行获取的PDF上传至本工具。支持电子回单和完整对账单，支持多页PDF。" },
              { n: "02", t: "AI自动提取数据", d: "系统识别兴业银行PDF格式，自动提取所有交易字段，包括日期、交易描述、金额和余额。" },
              { n: "03", t: "预览并下载Excel", d: "在预览界面核对数据（建议核对首末余额是否与原始PDF一致），确认无误后下载xlsx或csv文件。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex-shrink-0 w-14 h-14 bg-orange-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-orange-700 text-white text-xl font-bold rounded-xl hover:bg-orange-800 transition-all shadow-xl">
              立即转换兴业银行流水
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
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-orange-50 hover:text-orange-700 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/china-merchants-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-orange-50 hover:text-orange-700 transition-colors">招商银行流水转换</Link>
            <Link href="/china/china-citic-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-orange-50 hover:text-orange-700 transition-colors">中信银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
