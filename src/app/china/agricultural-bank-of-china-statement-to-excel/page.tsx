import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("农业银行", "Agricultural Bank of China", "agricultural-bank-of-china-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "农业银行流水转Excel", item: `${siteUrl}/china/agricultural-bank-of-china-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "农业银行流水转Excel工具",
  url: `${siteUrl}/china/agricultural-bank-of-china-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "农业银行流水PDF一键转Excel，自动提取交易明细，免费安全。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "农业银行掌上银行如何导出交易记录？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开农行掌上银行App，登录后点击底部「账户」→选择账户→「交易明细」，可设置日期范围查询记录。单笔交易可下载电子回单PDF。如需完整账户流水PDF，建议登录农行网上银行（abchina.com）通过「账户查询」→「电子对账单」下载。",
      },
    },
    {
      "@type": "Question",
      name: "农行网上银行和手机银行的流水有什么区别？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "手机银行（掌上银行App）适合查询近期交易和下载单笔电子回单，界面简洁操作方便。网上银行（PC端）支持下载较长时间段的完整账户对账单PDF，适合贷款申请、签证办理等需要完整流水的场景。两种格式均可用本工具转换为Excel。",
      },
    },
    {
      "@type": "Question",
      name: "农业银行流水PDF转Excel准确吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "对于数字版农业银行PDF（非扫描件），转换准确率极高。工具能正确识别农行标准表格格式，包含交易日期、交易摘要、借方（支出）、贷方（收入）和余额列。转换后请在预览界面核对首末余额。",
      },
    },
    {
      "@type": "Question",
      name: "农行流水可以用于签证申请吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "签证申请通常需要银行盖章的纸质流水或带银行数字签名的官方PDF，本工具生成的Excel用于个人财务整理。如需用于签证，请前往农业银行柜台开具加盖公章的流水证明，或在网银下载带有银行电子章的官方PDF流水。",
      },
    },
    {
      "@type": "Question",
      name: "转换时需要输入银行卡密码吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "完全不需要。本工具只处理您已经下载好的PDF文件，不需要您的银行账号、密码或任何个人信息。上传PDF→AI提取数据→下载Excel，全程无需登录或授权。",
      },
    },
  ],
};

export default function ABCPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-green-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-green-700">首页</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-green-700">中国银行流水转Excel</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">农业银行</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold mb-6">
            国有银行 · 客服热线 95599
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            农业银行流水转Excel
            <span className="block text-green-700 mt-2">掌上银行与网银操作指南</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-10 leading-relaxed">
            中国农业银行（ABC）服务覆盖城乡全国，拥有超过10亿个人客户账户。本工具支持将农行掌上银行App及网上银行下载的流水PDF转换为Excel，自动提取每笔交易记录。
          </p>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-green-700 text-white rounded-xl font-bold text-lg hover:bg-green-800 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      {/* Mobile vs Web comparison */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">掌上银行 vs 网上银行：获取流水的两种方式</h2>
          <p className="text-gray-600 mb-10">根据您的需求选择合适的下载方式</p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border-2 border-green-200 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-2xl">📱</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">农行掌上银行App</h3>
                  <span className="text-sm text-green-700 font-medium">适合：单笔回单、近期明细</span>
                </div>
              </div>
              <ol className="space-y-3 text-gray-700 text-sm">
                <li className="flex gap-2"><span className="font-bold text-green-700">①</span>下载并登录「农行掌上银行」App</li>
                <li className="flex gap-2"><span className="font-bold text-green-700">②</span>首页点击账户卡片进入账户详情</li>
                <li className="flex gap-2"><span className="font-bold text-green-700">③</span>选择「交易明细」查看历史记录</li>
                <li className="flex gap-2"><span className="font-bold text-green-700">④</span>点击单笔交易→「电子回单」下载PDF</li>
              </ol>
              <div className="mt-5 p-3 bg-yellow-50 rounded-xl text-xs text-yellow-800">
                注意：手机银行电子回单为单笔交易，如需多笔汇总流水请使用网上银行。
              </div>
            </div>
            <div className="border-2 border-gray-200 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-2xl">💻</div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">网上银行（PC端）</h3>
                  <span className="text-sm text-gray-600 font-medium">适合：完整流水、长期记录</span>
                </div>
              </div>
              <ol className="space-y-3 text-gray-700 text-sm">
                <li className="flex gap-2"><span className="font-bold text-gray-700">①</span>访问 abchina.com 登录个人网银</li>
                <li className="flex gap-2"><span className="font-bold text-gray-700">②</span>进入「账户查询」→「电子对账单」</li>
                <li className="flex gap-2"><span className="font-bold text-gray-700">③</span>选择账户和日期范围（最多一年）</li>
                <li className="flex gap-2"><span className="font-bold text-gray-700">④</span>点击「查询」→「下载PDF」</li>
              </ol>
              <div className="mt-5 p-3 bg-blue-50 rounded-xl text-xs text-blue-800">
                推荐：网银电子对账单包含完整交易记录，适合贷款申请和签证材料。
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion steps */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">三步完成流水转换</h2>
          <div className="space-y-5">
            {[
              { n: "01", t: "上传农行流水PDF", d: "将从掌上银行或网上银行下载的PDF文件上传。支持电子回单和完整对账单，支持多页PDF一次性转换。" },
              { n: "02", t: "AI自动识别提取", d: "工具自动识别农业银行PDF格式，提取交易日期、交易描述、借方金额、贷方金额和账户余额，准确处理中文字符。" },
              { n: "03", t: "下载Excel文件", d: "预览核对数据后，下载xlsx或csv格式文件。标准列格式可直接导入财务软件，或用Excel进行数据分析。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex-shrink-0 w-14 h-14 bg-green-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-green-700 text-white text-xl font-bold rounded-xl hover:bg-green-800 transition-all shadow-xl">
              立即转换农业银行流水
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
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
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-green-50 hover:text-green-700 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/icbc-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-green-50 hover:text-green-700 transition-colors">工商银行流水转换</Link>
            <Link href="/china/china-construction-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-green-50 hover:text-green-700 transition-colors">建设银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
