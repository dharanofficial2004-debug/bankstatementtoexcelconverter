import { MetadataRoute } from "next";

const baseUrl = "https://www.bankstatementtoexcelconverter.com";

const bankSlugs = [
  "icbc-statement-to-excel",
  "agricultural-bank-of-china-statement-to-excel",
  "china-construction-bank-statement-to-excel",
  "bank-of-china-statement-to-excel",
  "bank-of-communications-statement-to-excel",
  "postal-savings-bank-statement-to-excel",
  "china-merchants-bank-statement-to-excel",
  "industrial-bank-statement-to-excel",
  "china-citic-bank-statement-to-excel",
  "china-minsheng-bank-statement-to-excel",
  "ping-an-bank-statement-to-excel",
  "china-everbright-bank-statement-to-excel",
  "shanghai-pudong-development-bank-statement-to-excel",
  "huaxia-bank-statement-to-excel",
  "china-guangfa-bank-statement-to-excel",
  "china-zheshang-bank-statement-to-excel",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${baseUrl}/china`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...bankSlugs.map((slug) => ({
      url: `${baseUrl}/china/${slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
