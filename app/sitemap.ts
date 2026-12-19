import { sanityClient } from "@/lib/sanity.client";
import { NOT_HIDDEN } from "@/lib/hiddenArticles";
import { groq } from "next-sanity";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.arabnursementor.com";
// ⬆️ ändra till din riktiga domän senare

interface Article {
  slug: string;
  _updatedAt: string;
}

export default async function sitemap() {
  // Hämta alla publicerade artiklar
  const articles = await sanityClient.fetch(groq`
    *[_type == "article" && ${NOT_HIDDEN}]{
      "slug": slug.current,
      _updatedAt
    }
  `);

  const articleUrls = articles.map((article: Article) => ({
    url: `${SITE_URL}/guidance/${article.slug}`,
    lastModified: article._updatedAt,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
    },
    {
      url: `${SITE_URL}/guidance`,
      lastModified: new Date(),
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
    },
    {
      url: `${SITE_URL}/disclaimer`,
      lastModified: new Date(),
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: new Date(),
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: new Date(),
    },
    ...articleUrls,
  ];
}
