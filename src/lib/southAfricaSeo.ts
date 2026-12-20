import type { Metadata } from "next";

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

export function southAfricaMainMetadata(): Metadata {
  const title = "South Africa Bank Statement to Excel Converter | PDF to Excel";
  const description =
    "Convert South African bank statements to Excel or CSV. Supports Standard Bank, FNB, Absa, Nedbank, Capitec, Discovery Bank and Investec. Upload your PDF eStatement and download clean Excel in seconds.";
  const url = `${siteUrl}/south-africa`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: { "en-ZA": url } },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: "StatementToExcel",
      locale: "en_ZA",
      type: "website",
      images: [{ url: `${siteUrl}/icon-512.png`, width: 512, height: 512, alt: "South Africa Bank Statement to Excel" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`${siteUrl}/icon-512.png`] },
  };
}

export function southAfricaBankMetadata(bankName: string, slug: string): Metadata {
  const title = `${bankName} Statement to Excel | South Africa PDF Converter`;
  const description = `Convert your ${bankName} bank statement PDF to Excel or CSV. Upload your eStatement, extract transactions automatically, and download a clean spreadsheet. Free to try.`;
  const url = `${siteUrl}/south-africa/${slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: { "en-ZA": url } },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: "StatementToExcel",
      locale: "en_ZA",
      type: "website",
      images: [{ url: `${siteUrl}/icon-512.png`, width: 512, height: 512, alt: `${bankName} Statement to Excel` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`${siteUrl}/icon-512.png`] },
  };
}
