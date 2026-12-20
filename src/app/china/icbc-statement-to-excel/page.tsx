import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("工商银行", "ICBC", "icbc-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "工商银行流水转Excel", item: `${siteUrl}/china/icbc-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "工商银行流水转Excel工具",
  url: `${siteUrl}/china/icbc-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "工商银行流水PDF一键转Excel，自动提取交易明细，免费安全。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "工商银行手机银行在哪里下载流水？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开工银e生活App，点击底部「账户」→选择账户→「交易明细」→右上角「筛选」可设置日期范围→点击「下载」或「分享」即可获取交易记录。如需带银行公章的完整流水，建议通过工商银行网上银行（www.icbc.com.cn）下载电子对账单，或前往柜台开具盖章流水。",
      },
    },
    {
      "@type": "Question",
      name: "工商银行电子回单和完整流水有什么区别？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "电子回单是单笔交易的凭证，包含交易金额、对方账户、交易时间等信息，以单页PDF格式下载。完整账户流水是指定时间段内所有交易的汇总记录，可用于贷款申请、签证办理、财务核对等用途。两种格式均可用本工具转换为Excel。",
      },
    },
    {
      "@type": "Question",
      name: "工商银行流水PDF能直接转Excel吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "可以。将从工银e生活App或工商银行网上银行下载的PDF流水上传至本工具，AI自动识别工商银行的表格格式，提取交易日期、摘要、借方金额、贷方金额和余额，几秒内生成Excel文件。",
      },
    },
    {
      "@type": "Question",
      name: "转换后的数据格式是什么？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "导出的Excel文件包含以下列：交易日期、交易摘要（收款方/付款方信息）、借方金额（支出）、贷方金额（收入）、账户余额。日期格式遵循原始流水，金额保留两位小数，可直接用于记账或财务软件导入。",
      },
    },
    {
      "@type": "Question",
      name: "工商银行盖章流水能用这个工具吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "可以，但盖章流水通常是扫描版PDF，工具会自动启用OCR识别模式处理扫描件。扫描质量越高（建议300DPI以上），识别准确率越高。识别完成后请在预览页面核对数据，确认无误后再导出。",
      },
    },
  ],
};

export default function ICBCPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-red-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-red-600">首页</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-red-600">中国银行流水转Excel</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">工商银行</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-red-100 text-red-700 rounded-full text-sm font-semibold mb-6">
            国有银行 · 客服热线 95588
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            工商银行流水转Excel
            <span className="block text-red-600 mt-2">交易明细一键导出</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-10 leading-relaxed">
            中国工商银行（ICBC）是全球资产规模最大的商业银行。本工具支持将工银e生活App及网上银行下载的流水PDF自动转换为Excel，提取每笔交易的日期、金额、余额，几秒完成。
          </p>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-red-600 text-white rounded-xl font-bold text-lg hover:bg-red-700 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      {/* Download Guide */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">如何下载工商银行流水</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-red-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                <span className="w-8 h-8 bg-red-600 text-white rounded-lg flex items-center justify-center text-sm font-bold">1</span>
                工银e生活App（手机端）
              </h3>
              <ol className="space-y-3 text-gray-700">
                <li className="flex gap-3"><span className="font-bold text-red-600 flex-shrink-0">①</span>打开工银e生活App并登录</li>
                <li className="flex gap-3"><span className="font-bold text-red-600 flex-shrink-0">②</span>点击底部导航「账户」标签</li>
                <li className="flex gap-3"><span className="font-bold text-red-600 flex-shrink-0">③</span>选择需要查询的银行卡账户</li>
                <li className="flex gap-3"><span className="font-bold text-red-600 flex-shrink-0">④</span>点击「交易明细」查看历史记录</li>
                <li className="flex gap-3"><span className="font-bold text-red-600 flex-shrink-0">⑤</span>点击单笔交易可下载该笔电子回单PDF</li>
                <li className="flex gap-3"><span className="font-bold text-red-600 flex-shrink-0">⑥</span>如需完整流水，建议使用网上银行</li>
              </ol>
              <p className="mt-4 text-sm text-gray-500">注：手机银行电子回单为单笔交易PDF，完整账户流水请通过网上银行下载。</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-3">
                <span className="w-8 h-8 bg-gray-700 text-white rounded-lg flex items-center justify-center text-sm font-bold">2</span>
                网上银行（PC端）
              </h3>
              <ol className="space-y-3 text-gray-700">
                <li className="flex gap-3"><span className="font-bold text-gray-700 flex-shrink-0">①</span>访问 icbc.com.cn 登录个人网银</li>
                <li className="flex gap-3"><span className="font-bold text-gray-700 flex-shrink-0">②</span>点击「我的账户」→「查询明细」</li>
                <li className="flex gap-3"><span className="font-bold text-gray-700 flex-shrink-0">③</span>选择账户和查询日期范围</li>
                <li className="flex gap-3"><span className="font-bold text-gray-700 flex-shrink-0">④</span>点击「查询」获取交易列表</li>
                <li className="flex gap-3"><span className="font-bold text-gray-700 flex-shrink-0">⑤</span>点击「打印」或「导出」保存为PDF</li>
              </ol>
              <p className="mt-4 text-sm text-gray-500">网上银行可下载较长时间段的完整账户流水，适合贷款申请或年度财务整理。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion steps */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">三步完成流水转换</h2>
          <div className="space-y-6">
            {[
              { n: "01", t: "上传工商银行流水PDF", d: "将从工银e生活或网上银行下载的PDF拖拽上传，或点击选择文件。支持电子回单和完整账户流水，支持扫描版PDF（OCR识别）。" },
              { n: "02", t: "AI自动提取交易数据", d: "系统自动识别工商银行的表格格式，提取交易日期、交易摘要（GIRO、转账、消费等）、借方金额、贷方金额和账户余额，准确处理人民币格式。" },
              { n: "03", t: "预览并下载Excel", d: "在实时预览表格中核对每笔交易数据。确认准确后，选择下载xlsx（Excel）或csv格式。文件格式标准，可直接导入用友、金蝶或Excel进行财务处理。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex-shrink-0 w-14 h-14 bg-red-600 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-red-600 text-white text-xl font-bold rounded-xl hover:bg-red-700 transition-all shadow-xl">
              立即转换工商银行流水
            </Link>
          </div>
        </div>
      </section>

      {/* Format notes */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">工商银行流水格式说明</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "数字版PDF（推荐）", items: ["工银e生活App直接生成的电子回单", "网上银行导出的交易明细PDF", "文字可选中，识别精度最高", "通常无密码保护"] },
              { title: "扫描版PDF", items: ["柜台打印的盖章流水扫描件", "需OCR技术识别", "扫描清晰度影响准确率", "建议300DPI以上扫描"] },
              { title: "常见交易类型", items: ["网银转账（汇款）", "消费扣款（POS/网购）", "工资薪酬入账", "利息收入、手续费"] },
              { title: "注意事项", items: ["多页PDF可一次性上传转换", "中文字符自动识别，无需特殊设置", "转换结果与原始流水核对", "建议核对首末余额是否匹配"] },
            ].map((card) => (
              <div key={card.title} className="bg-gray-50 rounded-2xl p-6">
                <h3 className="font-bold text-gray-900 mb-4">{card.title}</h3>
                <ul className="space-y-2">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-gray-600 text-sm">
                      <span className="text-red-500 mt-1">✓</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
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

      {/* Internal links */}
      <section className="py-10 px-4 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-gray-500 mb-4">相关银行转换指南：</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-red-50 hover:text-red-600 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/china-construction-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-red-50 hover:text-red-600 transition-colors">建设银行流水转换</Link>
            <Link href="/china/agricultural-bank-of-china-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-red-50 hover:text-red-600 transition-colors">农业银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
