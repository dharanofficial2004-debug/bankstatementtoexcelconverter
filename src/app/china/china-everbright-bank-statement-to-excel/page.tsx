import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("光大银行", "China Everbright Bank", "china-everbright-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "光大银行流水转Excel", item: `${siteUrl}/china/china-everbright-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "光大银行流水转Excel工具",
  url: `${siteUrl}/china/china-everbright-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "光大银行流水PDF一键转Excel，自动提取交易明细，免费安全。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "光大银行手机银行如何查询交易明细？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开「光大手机银行」App（官方App名称），登录后进入「账户」→选择储蓄账户→「交易明细」，设置日期范围查询记录。可下载单笔电子回单PDF。如需完整账户流水，建议登录光大银行网上银行（cebbank.com）下载电子对账单。具体操作界面以App实际版本为准。",
      },
    },
    {
      "@type": "Question",
      name: "光大银行流水和阳光惠生活的交易是分开的吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "是的。「阳光惠生活」是光大银行的信用卡App，管理信用卡账单和积分。储蓄账户流水通过「光大手机银行」App获取。两者是独立的App，账单格式不同，请根据需要选择对应的App下载相应流水。",
      },
    },
    {
      "@type": "Question",
      name: "光大银行流水PDF转Excel需要多久？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "数字版光大银行PDF通常在5-15秒内完成转换。转换速度取决于文件大小和交易笔数。扫描件因需OCR处理，时间略长，通常不超过30秒。",
      },
    },
    {
      "@type": "Question",
      name: "转换后的Excel可以导入记账软件吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "可以。导出的Excel文件采用标准列格式（日期、描述、借方、贷方、余额），与主流财务软件（用友、金蝶、Excel）的导入格式兼容。部分软件可能需要调整列顺序，可在Excel中拖动列位置后再导入。",
      },
    },
    {
      "@type": "Question",
      name: "光大银行的流水查询时间范围有限制吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "光大银行手机银行通常支持查询近1年的交易记录，网上银行支持更长时间范围。如需更早的历史记录，可前往光大银行网点申请打印历史流水，或拨打客服 95595 查询具体可查询范围。",
      },
    },
  ],
};

export default function CEBPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-yellow-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-yellow-700">首页</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-yellow-700">中国银行流水转Excel</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">光大银行</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold mb-6">
            股份制银行 · 客服热线 95595
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            光大银行流水转Excel
            <span className="block text-yellow-700 mt-2">手机银行明细导出指南</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-6 leading-relaxed">
            中国光大银行（CEB）是国内重要的全国性股份制商业银行，光大手机银行是其官方个人银行App。本工具支持光大银行流水PDF转换为Excel，自动提取完整交易记录。
          </p>
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-800 mb-8 max-w-3xl">
            <strong>说明：</strong>「光大手机银行」管理储蓄账户，「阳光惠生活」管理信用卡，两者是独立App。请根据需要选择对应App下载流水。
          </div>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-yellow-700 text-white rounded-xl font-bold text-lg hover:bg-yellow-800 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">获取光大银行流水步骤</h2>
          <div className="space-y-5">
            {[
              { n: "01", t: "打开光大手机银行App", d: "下载并登录「光大手机银行」官方App（储蓄账户）。进入「账户」→「交易明细」，设置查询时间范围，获取交易列表。" },
              { n: "02", t: "下载电子回单或对账单", d: "点击单笔交易可下载电子回单PDF。如需完整流水，登录 cebbank.com 网上银行→「账户查询」→「交易明细」→导出PDF。" },
              { n: "03", t: "上传PDF并转换", d: "将下载的PDF上传至本工具，AI自动识别光大银行格式，提取所有交易字段，生成Excel文件。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-yellow-50 rounded-2xl p-6 border border-yellow-100">
                <div className="flex-shrink-0 w-14 h-14 bg-yellow-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-yellow-700 text-white text-xl font-bold rounded-xl hover:bg-yellow-800 transition-all shadow-xl">
              立即转换光大银行流水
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
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-yellow-50 hover:text-yellow-700 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/ping-an-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-yellow-50 hover:text-yellow-700 transition-colors">平安银行流水转换</Link>
            <Link href="/china/shanghai-pudong-development-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-yellow-50 hover:text-yellow-700 transition-colors">浦发银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
