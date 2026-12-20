import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("浙商银行", "China Zheshang Bank", "china-zheshang-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "浙商银行流水转Excel", item: `${siteUrl}/china/china-zheshang-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "浙商银行流水转Excel工具",
  url: `${siteUrl}/china/china-zheshang-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "浙商银行流水PDF一键转Excel，支持个人和企业账户，自动提取交易明细。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "浙商银行App如何查询个人账户流水？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开「浙商银行」官方App，登录后进入「账户」→选择储蓄账户→「交易明细」，设置日期范围查询记录。可下载单笔电子回单PDF。如需完整账户流水，建议登录浙商银行网上银行（czbank.com）下载电子对账单PDF。具体操作以App实际版本为准。",
      },
    },
    {
      "@type": "Question",
      name: "浙商银行企业账户流水和个人账户流水有什么区别？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "个人账户流水通过浙商银行个人手机银行App或个人网上银行获取，包含日常收支记录。企业账户流水需通过浙商银行企业网上银行获取，格式字段更丰富，包含对方账号、用途、凭证号等。两种格式均可用本工具转换为Excel。",
      },
    },
    {
      "@type": "Question",
      name: "浙商银行主要服务哪些客户？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "浙商银行（China Zheshang Bank）总部位于杭州，是中国12家全国性股份制商业银行之一。在浙江地区具有较强的业务基础，对中小企业（SME）金融服务具有特色优势。个人业务覆盖全国主要城市。",
      },
    },
    {
      "@type": "Question",
      name: "浙商银行流水PDF转换时企业账户字段能完整保留吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "可以。企业账户流水通常包含更多字段（付款方/收款方账号、用途、交易类型等），本工具会尽可能提取所有可识别字段，并以对应列保存在Excel中。具体字段覆盖率取决于原始PDF的信息完整度。",
      },
    },
    {
      "@type": "Question",
      name: "如何联系浙商银行客服获取流水帮助？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "浙商银行客服热线为 95527，工作日可拨打咨询流水下载和账户查询相关问题。如需历史流水（超过网银可查范围），也可前往浙商银行网点申请开具，工作人员会协助打印或提供电子版盖章流水。",
      },
    },
  ],
};

export default function ZSBPage() {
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
            <span className="text-gray-900">浙商银行</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-6">
            股份制银行 · 客服热线 95527
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            浙商银行流水转Excel
            <span className="block text-blue-700 mt-2">个人与企业账户明细导出</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-10 leading-relaxed">
            浙商银行（China Zheshang Bank）总部位于杭州，对中小企业金融服务具有区域特色优势。本工具支持浙商银行个人和企业账户流水PDF转换为Excel，自动提取完整交易记录。
          </p>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-blue-700 text-white rounded-xl font-bold text-lg hover:bg-blue-800 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      {/* SME-aware guide */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">个人账户 vs 企业账户流水获取</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="text-2xl">👤</span> 个人账户
              </h3>
              <ol className="space-y-3 text-sm text-gray-700 mb-4">
                <li className="flex gap-2"><span className="text-blue-600 font-bold">①</span>打开「浙商银行」个人App并登录</li>
                <li className="flex gap-2"><span className="text-blue-600 font-bold">②</span>进入「账户」→「交易明细」</li>
                <li className="flex gap-2"><span className="text-blue-600 font-bold">③</span>设置日期范围查询记录</li>
                <li className="flex gap-2"><span className="text-blue-600 font-bold">④</span>下载单笔回单或登录网银下载完整流水</li>
              </ol>
              <p className="text-xs text-gray-500">适合：日常记账、个人收支分析</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="text-2xl">🏢</span> 企业账户
              </h3>
              <ol className="space-y-3 text-sm text-gray-700 mb-4">
                <li className="flex gap-2"><span className="text-gray-600 font-bold">①</span>登录浙商银行企业网上银行</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">②</span>进入账户管理→交易明细查询</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">③</span>选择账户和日期范围查询</li>
                <li className="flex gap-2"><span className="text-gray-600 font-bold">④</span>导出PDF格式完整流水</li>
              </ol>
              <p className="text-xs text-gray-500">适合：财务对账、企业记账、税务整理</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">流水转Excel步骤</h2>
          <div className="space-y-5">
            {[
              { n: "01", t: "下载浙商银行流水PDF", d: "通过手机银行App下载电子回单，或通过 czbank.com 网上银行（个人/企业）下载完整账户流水PDF。" },
              { n: "02", t: "上传并自动提取", d: "将PDF上传至本工具，AI识别浙商银行格式，提取所有交易字段。企业账户字段（对方账号、用途等）同样支持。" },
              { n: "03", t: "下载Excel文件", d: "预览核对无误后，下载xlsx或csv文件。可直接用于企业财务系统导入，或个人记账软件使用。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-sm">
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
              立即转换浙商银行流水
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
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-blue-50 hover:text-blue-700 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/china-guangfa-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-blue-50 hover:text-blue-700 transition-colors">广发银行流水转换</Link>
            <Link href="/china/china-merchants-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-blue-50 hover:text-blue-700 transition-colors">招商银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
