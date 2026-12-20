import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("邮储银行", "Postal Savings Bank of China", "postal-savings-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "邮储银行流水转Excel", item: `${siteUrl}/china/postal-savings-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "邮储银行流水转Excel工具",
  url: `${siteUrl}/china/postal-savings-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "邮储银行流水PDF一键转Excel，自动提取交易明细，免费安全。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "邮储银行App叫什么名字，在哪里下载？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "官方App名称为「邮储银行」，可在苹果App Store（搜索「邮储银行」）或安卓各大应用商店（华为应用市场、小米应用商店等）免费下载。请认准中国邮政储蓄银行官方出品，注意辨别仿冒App。客服热线 95580 可确认官方App信息。",
      },
    },
    {
      "@type": "Question",
      name: "邮储银行流水怎么下载成PDF？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开「邮储银行」App，登录后点击底部「账户」→选择账户→「交易明细」，设置日期范围查询记录。点击单笔交易可下载该笔电子回单PDF。如需完整账户流水，请登录邮储银行网上银行（psbc.com）→「账户查询」→「电子对账单」下载PDF格式。如使用网银遇到困难，可拨打客服 95580 获取协助。",
      },
    },
    {
      "@type": "Question",
      name: "我不太会用手机，能转换流水吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "可以，操作非常简单。第一步：在银行App或网上银行下载流水PDF（不会操作可请家人协助或前往邮储银行网点）。第二步：打开本网站，点击上传PDF。第三步：等待几秒后下载Excel文件。如果您不确定下载的PDF是否正确，可以先用手机查看PDF内容，确认有交易日期和金额即可。",
      },
    },
    {
      "@type": "Question",
      name: "邮储银行流水转换免费吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "本工具提供免费试用，可转换一定页数的流水。对于大多数普通账户的月度流水，免费额度通常已足够。如需转换更长时间段或更多页数的流水，可选择按次付费或订阅方案，价格详情请查看定价页面。",
      },
    },
    {
      "@type": "Question",
      name: "转换后的文件可以打印吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "可以。下载的Excel文件可以在Excel软件中打开，调整格式后直接打印。如果需要打印成PDF格式，在Excel中选择「文件」→「导出」→「创建PDF」即可。请注意，本工具导出的Excel不具有银行盖章效力，如需用于贷款、签证等官方用途，请前往银行柜台开具正式盖章流水。",
      },
    },
  ],
};

export default function PSBCPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-green-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-green-800">首页</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-green-800">中国银行流水转Excel</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">邮储银行</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold mb-6">
            国有银行 · 客服热线 95580
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            邮储银行流水转Excel
            <span className="block text-green-800 mt-2">简单三步完成转换</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-10 leading-relaxed">
            中国邮政储蓄银行（PSBC）是中国网点数量最多的银行之一，服务覆盖城乡，拥有超过6亿个人客户。无论您是在城市还是乡镇，本工具都能将邮储银行流水PDF快速转换为Excel，操作简单，三步即可完成。
          </p>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-green-800 text-white rounded-xl font-bold text-lg hover:bg-green-900 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      {/* What is 银行流水 — educational section for less tech-savvy users */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">什么是银行流水？</h2>
          <div className="bg-green-50 rounded-2xl p-8 mb-8">
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong>银行流水</strong>，也叫「账户交易明细」或「对账单」，是您的银行账户在某段时间内所有收入和支出的完整记录。每一行记录包含：交易日期、交易描述（如转账来自谁、在哪里消费）、金额和账户余额。
            </p>
            <p className="text-gray-700 leading-relaxed">
              <strong>电子回单</strong>是单笔交易的凭证，只记录一笔交易的详情。银行流水是多笔交易的汇总。如果您需要证明最近三个月的收支情况，需要下载账户流水而不是单笔电子回单。
            </p>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">为什么要将流水转为Excel？</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "个人记账：整理收支，制作月度预算",
              "财务报税：整理年度收入和支出数据",
              "贷款申请：自查流水数据（非官方用途）",
              "企业对账：核对收付款记录",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 bg-gray-50 rounded-xl p-4">
                <span className="text-green-600 font-bold text-lg flex-shrink-0">✓</span>
                <span className="text-gray-700 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simple download guide */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">如何下载邮储银行流水</h2>
          <div className="space-y-5">
            {[
              { n: "01", t: "打开「邮储银行」App", d: "在手机上找到「邮储银行」App并打开（绿色图标）。如没有安装，可在App Store或应用商店搜索「邮储银行」下载，或拨打95580由客服指引下载。" },
              { n: "02", t: "查询交易明细", d: "登录后点击底部「账户」标签，选择您的储蓄账户，点击「交易明细」，设置开始日期和结束日期，点击查询。" },
              { n: "03", t: "下载PDF", d: "查看到交易列表后，点击右上角的「下载」或「分享」按钮，选择保存为PDF文件。如需完整流水，也可登录 psbc.com 网上银行下载电子对账单。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex-shrink-0 w-14 h-14 bg-green-800 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion steps */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">三步完成流水转Excel</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: "1", t: "上传PDF", d: "点击下方「立即免费转换」按钮，将邮储银行流水PDF拖入上传区域，或点击选择文件。" },
              { n: "2", t: "AI提取数据", d: "系统自动识别邮储银行PDF格式，提取所有交易记录，通常在10秒内完成。" },
              { n: "3", t: "下载Excel", d: "预览确认无误后，点击下载按钮，获取xlsx或csv格式文件。" },
            ].map((item) => (
              <div key={item.n} className="text-center bg-green-50 rounded-2xl p-8">
                <div className="w-16 h-16 bg-green-800 text-white rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-5">{item.n}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{item.t}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-green-800 text-white text-xl font-bold rounded-xl hover:bg-green-900 transition-all shadow-xl">
              立即转换邮储银行流水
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
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-green-50 hover:text-green-800 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/agricultural-bank-of-china-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-green-50 hover:text-green-800 transition-colors">农业银行流水转换</Link>
            <Link href="/china/bank-of-communications-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-green-50 hover:text-green-800 transition-colors">交通银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
