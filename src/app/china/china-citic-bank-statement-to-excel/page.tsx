import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("中信银行", "China CITIC Bank", "china-citic-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "中信银行流水转Excel", item: `${siteUrl}/china/china-citic-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "中信银行流水转Excel工具",
  url: `${siteUrl}/china/china-citic-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "中信银行动卡空间流水PDF一键转Excel，自动提取交易数据。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "中信银行动卡空间App如何下载交易明细？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开「中信银行动卡空间」App，登录后点击底部「账户」→选择储蓄账户→「交易明细」，设置日期范围查询记录。可下载单笔电子回单PDF。如需完整账户流水，建议登录中信银行网上银行（citicbank.com）→「账户管理」→「交易查询」→「导出」。",
      },
    },
    {
      "@type": "Question",
      name: "中信银行储蓄卡和信用卡的流水格式一样吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "不完全相同。储蓄卡流水包含每笔交易的借贷金额和账户余额；信用卡账单包含消费记录、账单日、还款日、已还款金额和未还款金额等字段。两种格式均可转换，但导出的Excel列会有所不同。",
      },
    },
    {
      "@type": "Question",
      name: "中信银行流水PDF转换时中文字符会乱码吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "不会。本工具完全支持中文字符，包括中信银行流水中的中文交易摘要、商户名称和备注信息，均会原样保留在Excel文件中，无需额外字符集设置。",
      },
    },
    {
      "@type": "Question",
      name: "中信银行流水需要多长时间可以查询到？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "中信银行网上银行通常可查询最近2年的交易记录。手机银行App可查询近期交易，具体时间范围以App实际功能为准。如需更长时间的历史记录，可前往中信银行网点申请打印历史流水。",
      },
    },
    {
      "@type": "Question",
      name: "转换后如何验证数据的准确性？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "转换完成后，在预览界面比对原始PDF和Excel数据，重点检查：第一笔和最后一笔余额是否一致、交易总笔数是否相符、关键金额（如工资入账、大额支出）是否正确。确认无误后再下载使用。",
      },
    },
  ],
};

export default function CITICPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-slate-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-slate-700">首页</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-slate-700">中国银行流水转Excel</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">中信银行</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-semibold mb-6">
            股份制银行 · 客服热线 95558
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            中信银行流水转Excel
            <span className="block text-slate-700 mt-2">动卡空间账单一键转换</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-10 leading-relaxed">
            中信银行（CITIC Bank）是中国最早成立的股份制商业银行之一，动卡空间是其官方个人银行App。本工具支持将动卡空间App及网上银行下载的流水和电子回单PDF转换为Excel格式。
          </p>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-slate-700 text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">中信银行流水格式说明</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "储蓄账户流水", items: ["包含交易日期和时间", "交易摘要（收付款方信息）", "借方金额（支出）和贷方金额（收入）", "每笔交易后的账户余额"], tag: "常用" },
              { title: "信用卡月账单", items: ["当期账单日和还款日", "消费商户名称和金额", "还款记录和利息明细", "未还款总额"], tag: "信用卡" },
              { title: "电子回单PDF", items: ["单笔交易的完整凭证", "含银行电子盖章", "通过动卡空间App下载", "适合证明单笔交易"], tag: "回单" },
              { title: "网银电子对账单", items: ["指定时间段完整记录", "支持更长查询周期", "通过citicbank.com下载", "适合完整流水需求"], tag: "对账单" },
            ].map((card) => (
              <div key={card.title} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900">{card.title}</h3>
                  <span className="px-2 py-1 bg-slate-200 text-slate-700 text-xs rounded-lg">{card.tag}</span>
                </div>
                <ul className="space-y-2">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-gray-600 text-sm">
                      <span className="text-slate-500 mt-1">·</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">三步完成转换</h2>
          <div className="space-y-5">
            {[
              { n: "01", t: "下载并上传PDF", d: "通过动卡空间App下载电子回单，或在 citicbank.com 网银下载完整对账单PDF，然后上传至本工具。" },
              { n: "02", t: "AI识别中信格式", d: "自动识别中信银行PDF格式，提取所有交易字段，完整保留中文摘要信息。" },
              { n: "03", t: "下载Excel", d: "预览核对后下载。可选择xlsx或csv格式，均可在Excel或其他财务软件中直接使用。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex-shrink-0 w-14 h-14 bg-slate-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-slate-700 text-white text-xl font-bold rounded-xl hover:bg-slate-800 transition-all shadow-xl">
              立即转换中信银行流水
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
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-slate-50 hover:text-slate-700 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/china-merchants-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-slate-50 hover:text-slate-700 transition-colors">招商银行流水转换</Link>
            <Link href="/china/china-minsheng-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-slate-50 hover:text-slate-700 transition-colors">民生银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
