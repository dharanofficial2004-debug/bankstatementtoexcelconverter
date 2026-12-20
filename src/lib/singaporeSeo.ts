import type { Metadata } from "next";

const siteUrl = "https://www.bankstatementtoexcelconverter.com";

export const singaporeAlternates = {
  "en-SG": `${siteUrl}/singapore`,
  "x-default": siteUrl,
};

export function singaporeMainMetadata(): Metadata {
  const title = "Singapore Bank Statement to Excel Converter | Convert PDF to Excel";
  const description =
    "Convert Singapore bank statements from DBS, POSB, OCBC, UOB and 8 more banks to Excel or CSV. Fast PDF extraction, preview transactions, export clean spreadsheets. Free to try.";
  const url = `${siteUrl}/singapore`;
  
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: singaporeAlternates,
    },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: "StatementToExcel",
      locale: "en_SG",
      type: "website",
      images: [
        {
          url: `${siteUrl}/icon-512.png`,
          width: 512,
          height: 512,
          alt: "Singapore Bank Statement to Excel Converter",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}/icon-512.png`],
    },
  };
}

export function singaporeBankMetadata(
  bankName: string,
  slug: string
): Metadata {
  const title = `${bankName} Statement to Excel | Singapore Bank Converter`;
  const description = `Convert ${bankName} bank statements to Excel or CSV instantly. Upload PDF, preview transactions in SGD, export clean spreadsheets. Works with ${bankName} accounts in Singapore.`;
  const url = `${siteUrl}/singapore/${slug}`;
  
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: {
        "en-SG": url,
      },
    },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: "StatementToExcel",
      locale: "en_SG",
      type: "website",
      images: [
        {
          url: `${siteUrl}/icon-512.png`,
          width: 512,
          height: 512,
          alt: `${bankName} Statement to Excel Converter`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}/icon-512.png`],
    },
  };
}
