import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaMainMetadata } from "@/lib/chinaSeo";
import { chinaBanks, majorStateBanks, jointStockBanks } from "@/lib/chinaBanks";

export const metadata = chinaMainMetadata();

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "中国银行流水转Excel工具",
  url: `${siteUrl}/china`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "支持16家中国主流银行流水PDF转Excel，自动提取交易明细，免费安全。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "银行流水PDF怎么转成Excel？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "上传银行流水PDF至本工具，AI自动提取交易日期、金额、余额等信息，几秒内生成Excel文件，支持xlsx和csv格式下载。",
      },
    },
    {
      "@type": "Question",
      name: "支持哪些中国银行的流水？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "支持工商银行、农业银行、建设银行、中国银行、交通银行、邮储银行六大国有银行，以及招商银行、中信银行、平安银行等10家股份制银行，共16家主流银行。",
      },
    },
    {
      "@type": "Question",
      name: "银行流水转换安全吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "文件处理完全在您的浏览器本地进行，PDF文件不会上传至任何服务器，转换完成后无任何数据留存，请放心使用。",
      },
    },
    {
      "@type": "Question",
      name: "电子回单和银行流水有什么区别？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "电子回单是单笔交易的凭证PDF，银行流水是账户在一段时间内所有交易的完整记录。两者均可使用本工具转换为Excel格式。",
      },
    },
    {
      "@type": "Question",
      name: "转换后的Excel格式适合做账吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "是的。导出的Excel文件包含交易日期、交易描述、借方金额、贷方金额和账户余额等标准列，可直接导入用友、金蝶、Excel等财务软件。",
      },
    },
  ],
};

export default function ChinaHubPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-red-50 via-white to-orange-50 pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block px-4 py-2 bg-red-100 text-red-700 rounded-full text-sm font-semibold mb-6">
            支持16家中国主流银行
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            中国银行流水转Excel
            <span className="block text-red-600 mt-2">银行对账单PDF一键转换</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
            上传工商银行、建设银行、招商银行等16家银行的流水PDF，AI自动提取每一笔交易明细，导出整洁的Excel或CSV文件。全程在浏览器完成，文件不上传服务器，安全可靠。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/app"
              className="px-10 py-4 bg-red-600 text-white rounded-xl font-bold text-lg hover:bg-red-700 transition-all shadow-xl"
            >
              立即免费转换
            </Link>
            <Link
              href="/pdf-to-excel-bank-statement"
              className="px-10 py-4 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-bold text-lg hover:border-red-600 hover:text-red-600 transition-all"
            >
              了解更多转换技巧
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 px-4 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "支持银行", value: "16家" },
            { label: "转换速度", value: "< 10秒" },
            { label: "数据安全", value: "本地处理" },
            { label: "费用", value: "免费试用" },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-4 bg-red-50 rounded-2xl">
              <div className="text-3xl font-bold text-red-600 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Six Major State-Owned Banks */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">六大国有银行</h2>
            <p className="text-gray-600">中国六家国有控股商业银行，服务全国超过数十亿账户</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {majorStateBanks.map((slug) => {
              const bank = chinaBanks[slug];
              return (
                <Link
                  key={slug}
                  href={`/china/${slug}`}
                  className="group block bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-red-300 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-xl font-bold text-gray-900 group-hover:text-red-600 transition-colors">
                        {bank.nameZh}
                      </div>
                      <div className="text-sm text-gray-500 mt-1">{bank.nameEn}</div>
                    </div>
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-lg">
                      {bank.type}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mb-3">
                    <span className="font-medium">官方App：</span>{bank.appName}
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    <span className="font-medium">客服热线：</span>{bank.hotline}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {bank.statementTypes.slice(0, 2).map((type) => (
                      <span key={type} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg">
                        {type}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 text-sm text-red-600 font-medium group-hover:underline">
                    查看转换指南 →
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Joint Stock Banks */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">全国性股份制银行</h2>
            <p className="text-gray-600">10家全国性股份制商业银行，涵盖招商、平安、中信等主流银行</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jointStockBanks.map((slug) => {
              const bank = chinaBanks[slug];
              return (
                <Link
                  key={slug}
                  href={`/china/${slug}`}
                  className="group block bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-orange-300 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                        {bank.nameZh}
                      </div>
                      <div className="text-sm text-gray-500 mt-1">{bank.nameEn}</div>
                    </div>
                    <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-semibold rounded-lg">
                      {bank.type}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mb-3">
                    <span className="font-medium">官方App：</span>{bank.appName}
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    <span className="font-medium">客服热线：</span>{bank.hotline}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {bank.statementTypes.slice(0, 2).map((type) => (
                      <span key={type} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg">
                        {type}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 text-sm text-orange-600 font-medium group-hover:underline">
                    查看转换指南 →
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">如何转换银行流水</h2>
          <div className="space-y-6">
            {[
              { step: "01", title: "下载银行流水PDF", desc: "登录手机银行或网上银行，查询交易明细并下载PDF格式的电子回单或账户流水。各银行操作路径详见下方银行专页。" },
              { step: "02", title: "上传PDF文件", desc: "点击「立即免费转换」，将银行流水PDF拖拽上传或点击选择文件。支持最大20MB，支持数字版PDF和扫描件。" },
              { step: "03", title: "AI自动提取数据", desc: "系统AI自动识别交易日期、交易摘要、借方金额、贷方金额和账户余额，支持中文字符和人民币格式。" },
              { step: "04", title: "预览核对数据", desc: "转换结果以表格形式实时展示，可在导出前核对每笔交易金额和日期，发现问题可手动修正。" },
              { step: "05", title: "导出Excel或CSV", desc: "确认无误后，选择下载xlsx（Excel）或csv格式。导出文件标准列格式，可直接导入财务软件。" },
              { step: "06", title: "文件安全销毁", desc: "转换全程在您的浏览器本地完成，PDF文件不经过任何服务器，关闭页面后数据自动清除。" },
            ].map((item) => (
              <div key={item.step} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-14 h-14 bg-red-600 text-white rounded-2xl flex items-center justify-center font-bold text-lg">
                  {item.step}
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/app"
              className="inline-flex items-center px-12 py-5 bg-red-600 text-white text-xl font-bold rounded-xl hover:bg-red-700 transition-all shadow-xl"
            >
              立即免费转换 →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">常见问题</h2>
          <div className="space-y-6">
            {faqSchema.mainEntity.map((faq, i) => (
              <div key={i} className="bg-white p-7 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.name}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-red-600 to-orange-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">准备好转换您的银行流水了吗？</h2>
          <p className="text-red-100 text-xl mb-8">免费、安全、几秒完成——支持16家中国主流银行</p>
          <Link
            href="/app"
            className="inline-flex items-center px-12 py-5 bg-white text-red-600 text-xl font-bold rounded-xl hover:bg-red-50 transition-all shadow-xl"
          >
            立即免费转换
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
