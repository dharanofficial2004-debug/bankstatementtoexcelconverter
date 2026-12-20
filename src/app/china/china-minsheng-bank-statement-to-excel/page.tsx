import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("民生银行", "China Minsheng Bank", "china-minsheng-bank-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "民生银行流水转Excel", item: `${siteUrl}/china/china-minsheng-bank-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "民生银行流水转Excel工具",
  url: `${siteUrl}/china/china-minsheng-bank-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "民生银行流水PDF一键转Excel，自动提取交易明细，免费安全。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "民生银行App如何查询账户流水？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开「民生银行」App，登录后进入「账户」→选择储蓄账户→「交易明细」，设置日期范围查询记录。可下载单笔电子回单。如需完整账户流水，建议登录民生银行网上银行（cmbc.com.cn）下载电子对账单PDF。",
      },
    },
    {
      "@type": "Question",
      name: "民生银行流水下载有哪些格式？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "民生银行提供PDF格式的电子回单（单笔）和电子对账单（多笔汇总）。具体下载格式以App和网上银行实际功能为准。本工具支持PDF格式转换为Excel，处理数字版和扫描版PDF均可。",
      },
    },
    {
      "@type": "Question",
      name: "民生银行流水转换时遇到格式问题怎么办？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "如果上传后预览数据有误或格式异常，可能是PDF来源不同导致格式差异。建议：①确认PDF可正常打开和阅读；②优先使用数字版PDF（非扫描件）；③如是扫描件请确保清晰度足够；④转换后在预览界面手动核对和修正。如仍有问题可联系客服95568。",
      },
    },
    {
      "@type": "Question",
      name: "民生银行的企业账户流水也可以转换吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "可以。民生银行企业账户流水PDF（通过企业网上银行下载）也可上传转换。企业账户流水通常包含更多字段，如对方账号、用途说明等，转换后均会保留。建议企业用户通过网银下载完整流水后再进行转换。",
      },
    },
    {
      "@type": "Question",
      name: "转换的流水数据会被保存吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "不会。本工具所有处理在您的浏览器本地进行，PDF文件不上传至任何服务器，转换完成后无任何数据留存。关闭浏览器标签后所有数据自动清除。",
      },
    },
  ],
};

export default function CMBCPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-purple-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-purple-700">首页</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-purple-700">中国银行流水转Excel</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">民生银行</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold mb-6">
            股份制银行 · 客服热线 95568
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            民生银行流水转Excel
            <span className="block text-purple-700 mt-2">交易明细快速提取</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-6 leading-relaxed">
            中国民生银行（CMBC）是中国第一家主要由非公有制企业入股的全国性股份制商业银行。本工具支持将民生银行App及网上银行下载的流水PDF转换为Excel，自动提取完整交易记录。
          </p>
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-800 mb-8 max-w-3xl">
            <strong>说明：</strong>具体下载菜单路径以民生银行App实际版本为准，如遇问题可拨打客服 95568 获取最新操作指引。
          </div>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-purple-700 text-white rounded-xl font-bold text-lg hover:bg-purple-800 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      {/* Problem/Solution layout */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">常见问题与解决方案</h2>
          <div className="space-y-6">
            {[
              {
                problem: "PDF流水无法上传或识别",
                solution: "确认PDF文件可正常在手机或电脑上打开。如文件有密码保护，请先用密码解锁后再上传。如是扫描件，请确保图像清晰（建议300DPI以上）。",
              },
              {
                problem: "转换后金额有误或部分交易缺失",
                solution: "数字版PDF通常准确率高，扫描件可能因清晰度不足影响识别。在预览界面逐行核对，对有问题的行可手动修正后再下载。",
              },
              {
                problem: "中文字符显示为乱码",
                solution: "本工具原生支持中文字符，正常情况下不会出现乱码。若遇到异常，可能是PDF编码非标准格式，建议尝试从网上银行重新下载原始PDF文件。",
              },
              {
                problem: "多页流水只转换了第一页",
                solution: "本工具支持多页PDF一次性全量转换，请确保上传的是完整PDF文件（非分页截图或图片）。上传完整PDF文件后，所有页面会合并转换。",
              },
            ].map((item, i) => (
              <div key={i} className="bg-purple-50 rounded-2xl p-6 border border-purple-100">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <span className="inline-block w-8 h-8 bg-red-100 text-red-700 rounded-full text-xs font-bold flex items-center justify-center">问</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 mb-3">{item.problem}</p>
                    <div className="flex items-start gap-4">
                      <span className="inline-block w-8 h-8 bg-green-100 text-green-700 rounded-full text-xs font-bold flex-shrink-0 flex items-center justify-center">答</span>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.solution}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">流水转Excel步骤</h2>
          <div className="space-y-5">
            {[
              { n: "01", t: "获取民生银行流水PDF", d: "通过民生银行App查询明细并下载电子回单，或登录 cmbc.com.cn 网上银行下载完整对账单PDF。" },
              { n: "02", t: "上传并自动识别", d: "将PDF上传至本工具，AI自动处理，支持数字版和扫描版PDF，支持多页文件。" },
              { n: "03", t: "核对并下载Excel", d: "在预览界面核对数据无误后，下载xlsx或csv格式文件，可用于记账、报销或财务整理。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex-shrink-0 w-14 h-14 bg-purple-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-purple-700 text-white text-xl font-bold rounded-xl hover:bg-purple-800 transition-all shadow-xl">
              立即转换民生银行流水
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
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-purple-50 hover:text-purple-700 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/china-citic-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-purple-50 hover:text-purple-700 transition-colors">中信银行流水转换</Link>
            <Link href="/china/ping-an-bank-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-purple-50 hover:text-purple-700 transition-colors">平安银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
