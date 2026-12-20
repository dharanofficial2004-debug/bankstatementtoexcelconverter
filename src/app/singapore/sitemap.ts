import { MetadataRoute } from "next";

const baseUrl = "https://www.bankstatementtoexcelconverter.com";

const bankPages = [
  "dbs-bank-statement-to-excel",
  "posb-bank-statement-to-excel",
  "ocbc-bank-statement-to-excel",
  "uob-bank-statement-to-excel",
  "standard-chartered-bank-statement-to-excel",
  "citibank-bank-statement-to-excel",
  "hsbc-bank-statement-to-excel",
  "maybank-bank-statement-to-excel",
  "trust-bank-statement-to-excel",
  "gxs-bank-statement-to-excel",
  "maribank-bank-statement-to-excel",
  "bank-of-china-statement-to-excel",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/singapore`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...bankPages.map((slug) => ({
      url: `${baseUrl}/singapore/${slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];

  return routes;
}
