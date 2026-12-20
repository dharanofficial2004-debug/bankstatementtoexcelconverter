import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("华夏银行", "Huaxia Bank", "huaxia-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "华夏银行流水转Excel", item: `${siteUrl}/china/huaxia-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "华夏银行流水转Excel工具",
  url: `${siteUrl}/china/huaxia-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "华夏银行流水PDF一键转Excel，自动提取交易明细，免费安全。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "华夏银行手机银行如何查询和下载流水？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开「华夏手机银行」App，登录后进入「账户」→选择储蓄账户→「交易明细」，设置日期范围查询记录。可下载单笔电子回单PDF。如需完整账户流水，建议登录华夏银行网上银行（hxb.com.cn）查询并下载对账单。具体操作界面以App实际版本为准。",
      },
    },
    {
      "@type": "Question",
      name: "华夏银行流水PDF格式是否标准？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "华夏银行的电子对账单和电子回单采用标准PDF格式，包含账户信息、交易日期、交易描述、借贷金额和账户余额等标准字段。本工具可正常识别处理，建议使用从官方渠道下载的原始PDF以确保最佳识别效果。",
      },
    },
    {
      "@type": "Question",
      name: "华夏银行相比其他大型银行有哪些特点？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "华夏银行是中国12家全国性股份制商业银行之一，总部位于北京，与其他股份制银行相比规模相对较小但服务网络覆盖全国主要城市。其手机银行功能相对基础，建议对于重要的完整流水需求优先使用网上银行下载。",
      },
    },
    {
      "@type": "Question",
      name: "如何确保转换结果准确？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "转换完成后，对照原始PDF核对以下几点：①交易笔数是否一致；②第一笔余额和最后一笔余额是否与原PDF匹配；③大额或关键交易金额是否准确。预览界面支持手动修正，确认无误后再下载Excel文件。",
      },
    },
    {
      "@type": "Question",
      name: "华夏银行流水转换免费吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "本工具提供免费试用，可转换一定页数的流水。对于大多数普通账户的月度流水，免费额度通常已足够使用。如需转换更长时间段或更多页数的流水，可选择付费方案，价格详见定价页面。",
      },
    },
  ],
};

export default function HXBPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-indigo-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-indigo-700">首页</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-indigo-700">中国银行流水转Excel</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">华夏银行</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-indigo-100 text-indigo-800 rounded-full text-sm font-semibold mb-6">
            股份制银行 · 客服热线 95577
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            华夏银行流水转Excel
            <span className="block text-indigo-700 mt-2">交易明细提取指南</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-6 leading-relaxed">
            华夏银行（Huaxia Bank）是全国性股份制商业银行，华夏手机银行是其官方个人银行App。本工具支持将华夏银行流水PDF转换为Excel，自动提取完整交易记录。
          </p>
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-800 mb-8 max-w-3xl">
            <strong>建议：</strong>如需完整多月流水，优先通过华夏银行网上银行（hxb.com.cn）下载电子对账单，网银支持更长时间段的查询导出。
          </div>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-indigo-700 text-white rounded-xl font-bold text-lg hover:bg-indigo-800 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">获取流水与转换步骤</h2>
          <div className="space-y-5">
            {[
              { n: "01", t: "下载华夏银行流水PDF", d: "通过华夏手机银行App查询交易明细并下载电子回单，或登录 hxb.com.cn 网上银行下载完整账户对账单PDF。" },
              { n: "02", t: "上传PDF并自动提取", d: "将PDF文件拖拽上传至本工具，AI自动识别华夏银行格式，提取所有交易字段，支持多页PDF。" },
              { n: "03", t: "核对并下载", d: "在预览界面核对交易数据，确认无误后下载xlsx或csv格式文件，可直接用于财务整理或记账软件。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
                <div className="flex-shrink-0 w-14 h-14 bg-indigo-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-indigo-700 text-white text-xl font-bold rounded-xl hover:bg-indigo-800 transition-all shadow-xl">
              立即转换华夏银行流水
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
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-indigo-50 hover:text-indigo-700 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/shanghai-pudong-development-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-indigo-50 hover:text-indigo-700 transition-colors">浦发银行流水转换</Link>
            <Link href="/china/china-guangfa-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-indigo-50 hover:text-indigo-700 transition-colors">广发银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
