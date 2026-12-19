import ArticleView from "@/components/ArticleView";
import { sanityClient } from "@/lib/sanity.client";
import { articleBySlugQuery } from "@/lib/queries";
import { notFound } from "next/navigation";
import { relatedArticlesQuery } from "@/lib/queries";
import { normalizeLang, resolveArticleLocalization } from "@/lib/i18n";

import type { Metadata } from "next";

// Type for related articles
type RelatedArticle = {
  _id: string;
  slug: string;
  title: string;
  excerpt?: string;
  title_so?: string;
  title_ar?: string;
  excerpt_so?: string;
  excerpt_ar?: string;
};

/* -----------------------------
   TYPES (params IS A PROMISE)
----------------------------- */
type PageProps = {
  params: Promise<{
    slug: string;
  }>;
  searchParams?: Promise<{
    lang?: string;
  }>;
};

/* -----------------------------
   SEO METADATA
----------------------------- */
export async function generateMetadata(
  { params, searchParams }: { params: Promise<{ slug: string }>; searchParams?: Promise<{ lang?: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const lang = normalizeLang(resolvedSearchParams?.lang);

  const article = await sanityClient.fetch(articleBySlugQuery, {
    slug,
  });

  if (!article) {
    return {};
  }

  const localized = resolveArticleLocalization(article, lang);

  return {
    title: localized.localizedTitle || article.title,
    description: localized.localizedExcerpt || article.excerpt,
    openGraph: {
      title: localized.localizedTitle || article.title,
      description: localized.localizedExcerpt || article.excerpt,
      images: [`/guidance/${slug}/opengraph-image`],
    },
  };
}


/* -----------------------------
   PAGE
----------------------------- */
export default async function ArticlePage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const resolvedSearchParams = searchParams ? await searchParams : undefined;
  const lang = normalizeLang(resolvedSearchParams?.lang);

  const article = await sanityClient.fetch(articleBySlugQuery, {
    slug,
  });

  if (!article) {
    notFound();
  }

  const relatedArticles = await sanityClient.fetch(
    relatedArticlesQuery,
    {
      categoryId: article.category._id,
      slug,
    }
  );

  return <ArticleView article={article} related={relatedArticles as RelatedArticle[]} />;
}
