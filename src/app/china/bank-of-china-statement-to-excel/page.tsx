import Script from "next/script";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { chinaBankMetadata } from "@/lib/chinaSeo";

export const metadata = chinaBankMetadata("中国银行", "Bank of China", "bank-of-china-statement-to-excel");

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "首页", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "中国银行流水转Excel", item: `${siteUrl}/china` },
    { "@type": "ListItem", position: 3, name: "中国银行流水转Excel", item: `${siteUrl}/china/bank-of-china-statement-to-excel` },
  ],
};

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "中国银行流水转Excel工具",
  url: `${siteUrl}/china/bank-of-china-statement-to-excel`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "CNY" },
  description: "中国银行流水PDF一键转Excel，支持人民币和外汇账户，自动提取交易明细。",
  inLanguage: "zh-CN",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "中国银行手机银行如何下载流水？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "打开中国银行手机银行App，登录后点击「账户」→选择账户→「交易查询」，设置日期范围查询明细，点击单笔可下载电子回单。如需完整账户流水PDF，请登录中国银行网上银行（boc.cn）→「个人金融」→「电子银行」→「账户查询」→「交易明细」→导出。",
      },
    },
    {
      "@type": "Question",
      name: "外汇账户流水可以转Excel吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "可以。中国银行提供多币种账户服务，外汇账户（美元、欧元、港币等）的流水PDF格式与人民币账户类似。上传外汇账户流水PDF后，工具会保留原始币种符号，不做自动换算，以确保数据准确性。",
      },
    },
    {
      "@type": "Question",
      name: "中国银行的电子回单PDF格式是什么样的？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "中国银行电子回单包含：交易日期和时间、交易类型（转账/消费/存款等）、交易金额、币种、对方账户信息（如有）、交易后余额、交易流水号。格式为标准PDF，本工具可识别并提取所有关键字段。",
      },
    },
    {
      "@type": "Question",
      name: "中行流水能用于海外签证申请吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "签证机构通常要求银行盖章的官方流水证明。本工具生成的Excel用于个人财务整理和核对。如需用于签证申请，请前往中国银行柜台开具加盖公章的纸质流水，或通过网上银行下载含银行电子印章的官方PDF格式流水证明。",
      },
    },
    {
      "@type": "Question",
      name: "转换外汇流水时金额会自动换算成人民币吗？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "不会。为保证数据准确性，转换后的Excel保留原始流水中的币种和金额，不做任何汇率换算。如您需要人民币换算，可在Excel中手动添加汇率列进行计算。",
      },
    },
  ],
};

export default function BOCChinaPage() {
  return (
    <div className="min-h-screen bg-white">
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="webapp-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <section className="bg-gradient-to-br from-red-50 to-white pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-red-700">首页</Link>
            <span className="mx-2">/</span>
            <Link href="/china" className="hover:text-red-700">中国银行流水转Excel</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">中国银行（大陆）</span>
          </nav>
          <div className="inline-block px-4 py-2 bg-red-100 text-red-800 rounded-full text-sm font-semibold mb-6">
            国有银行 · 客服热线 95566 · 官网 boc.cn
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            中国银行流水转Excel
            <span className="block text-red-700 mt-2">人民币与外汇账户均支持</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mb-6 leading-relaxed">
            中国银行（Bank of China，官网 boc.cn）是历史最悠久的国有银行之一，在国际业务和外汇服务方面具有突出优势。本页面介绍中国大陆地区中国银行个人账户流水的PDF转Excel方法。
          </p>
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-800 mb-8 max-w-3xl">
            <strong>注意：</strong>本页面仅适用于中国大陆地区中国银行账户。中银香港（BOCHK）、中国银行澳门分行及台湾地区业务为独立机构，操作流程不同。
          </div>
          <Link href="/app" className="inline-flex items-center px-10 py-4 bg-red-700 text-white rounded-xl font-bold text-lg hover:bg-red-800 transition-all shadow-xl">
            立即免费转换
          </Link>
        </div>
      </section>

      {/* Account types */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">中国银行支持的账户类型</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "人民币活期账户", items: ["日常收支流水记录", "工资入账、消费、转账", "网上银行可导出完整对账单"], color: "red" },
              { title: "外汇储蓄账户", items: ["美元、欧元、港币等多币种", "外汇兑换记录", "国际转账和汇款记录"], color: "yellow" },
              { title: "信用卡账单", items: ["龙卡信用卡月账单", "人民币及外币消费", "分期还款记录"], color: "orange" },
            ].map((card) => (
              <div key={card.title} className={`bg-${card.color}-50 rounded-2xl p-6 border border-${card.color}-100`}>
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

      {/* Download guide */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">如何下载中国银行流水</h2>
          <div className="space-y-5">
            {[
              { n: "01", t: "手机银行下载电子回单", d: "打开「中国银行手机银行」App → 账户 → 交易查询 → 选择日期范围 → 点击单笔交易 → 下载电子回单PDF。适合单笔或少量交易记录。" },
              { n: "02", t: "网上银行下载完整流水", d: "登录 boc.cn 网上银行 → 个人金融 → 电子银行 → 账户查询 → 交易明细 → 选择时间段 → 下载PDF。适合需要完整流水记录的场景。" },
              { n: "03", t: "外汇账户单独查询", d: "外汇账户流水需在网上银行「个人金融」→「个人汇兑」→「外汇账户查询」中单独获取。外汇账户流水格式与人民币账户一致。" },
            ].map((item) => (
              <div key={item.n} className="flex gap-6 items-start bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex-shrink-0 w-14 h-14 bg-red-700 text-white rounded-2xl flex items-center justify-center font-bold text-lg">{item.n}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.t}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/app" className="inline-flex items-center px-12 py-5 bg-red-700 text-white text-xl font-bold rounded-xl hover:bg-red-800 transition-all shadow-xl">
              立即转换中国银行流水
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
            <Link href="/china" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-red-50 hover:text-red-700 transition-colors">← 返回中国银行转换首页</Link>
            <Link href="/china/bank-of-communications-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-red-50 hover:text-red-700 transition-colors">交通银行流水转换</Link>
            <Link href="/china/icbc-statement-to-excel" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-red-50 hover:text-red-700 transition-colors">工商银行流水转换</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
