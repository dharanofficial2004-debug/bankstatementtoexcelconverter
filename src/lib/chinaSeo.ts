import type { Metadata } from "next";

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

export function chinaMainMetadata(): Metadata {
  const title = "中国银行流水转Excel | 银行对账单PDF转换工具";
  const description =
    "支持工商银行、建设银行、农业银行、中国银行等16家主流银行流水转Excel。上传PDF，AI自动提取交易明细，免费导出Excel或CSV，安全可靠。";
  const url = `${siteUrl}/china`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: { "zh-CN": url } },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: "StatementToExcel",
      locale: "zh_CN",
      type: "website",
      images: [{ url: `${siteUrl}/icon-512.png`, width: 512, height: 512, alt: "中国银行流水转Excel" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`${siteUrl}/icon-512.png`] },
  };
}

export function chinaBankMetadata(bankNameZh: string, bankNameEn: string, slug: string): Metadata {
  const title = `${bankNameZh}流水转Excel | 银行对账单PDF转换`;
  const description = `${bankNameZh}（${bankNameEn}）银行流水PDF一键转Excel/CSV。自动提取交易日期、金额、余额，支持电子回单和对账单，免费使用。`;
  const url = `${siteUrl}/china/${slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: { "zh-CN": url } },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: "StatementToExcel",
      locale: "zh_CN",
      type: "website",
      images: [{ url: `${siteUrl}/icon-512.png`, width: 512, height: 512, alt: `${bankNameZh}流水转Excel` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`${siteUrl}/icon-512.png`] },
  };
}
