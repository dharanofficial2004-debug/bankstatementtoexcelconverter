import { MetadataRoute } from "next";

const baseUrl = "https://www.bankstatementtoexcelconverter.com";

const bankSlugs = [
  "standard-bank-statement-to-excel",
  "fnb-bank-statement-to-excel",
  "absa-bank-statement-to-excel",
  "nedbank-statement-to-excel",
  "capitec-bank-statement-to-excel",
  "discovery-bank-statement-to-excel",
  "investec-bank-statement-to-excel",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${baseUrl}/south-africa`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...bankSlugs.map((slug) => ({
      url: `${baseUrl}/south-africa/${slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
