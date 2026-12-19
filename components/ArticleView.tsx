"use client";

import Image from "next/image";
import { PortableText } from "@portabletext/react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { urlFor } from "@/lib/sanity.image";
import { useTranslations } from "@/lib/translations";
import { categoryKey } from "@/lib/categoryLabel";

type Related = { _id: string; slug: string; title: string; excerpt?: string; title_ar?: string; excerpt_ar?: string };

// Shows an article in the visitor's chosen language (Arabic falls back to English when not translated yet).
export default function ArticleView({ article, related }: { article: any; related: Related[] }) {
  const { t, lang } = useTranslations();
  const isAr = lang === "ar";
  const title = (isAr && article.title_ar) || article.title;
  const excerpt = (isAr && article.excerpt_ar) || article.excerpt;
  const content = (isAr && article.arContent?.length ? article.arContent : null) || article.content;
  const contentIsAr = isAr && !!article.arContent?.length;
  const key = categoryKey(article.category?.slug);
  const categoryName = key ? t(key) : article.category?.title;

  return (
    <article className="pt-6 pb-16" dir={isAr ? "rtl" : "ltr"}>
      <div className="max-w-6xl mx-auto px-6 mb-6">
        <Breadcrumbs
          items={[
            { label: t("home"), href: "/" },
            { label: t("guidance"), href: "/guidance" },
            { label: categoryName, href: `/guidance?category=${article.category?.slug}` },
            { label: title },
          ]}
        />
      </div>

      <div className="max-w-3xl mx-auto px-6">
        <span className="inline-block text-xs font-medium text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
          {categoryName}
        </span>

        <h1 className="mt-4 text-3xl md:text-4xl font-semibold text-teal-900 leading-tight">{title}</h1>

        {excerpt && <p className="mt-4 text-lg text-slate-600 max-w-2xl">{excerpt}</p>}

        {article.mainImage && (
          <div className="mt-10 rounded-xl overflow-hidden shadow-md">
            <Image
              src={urlFor(article.mainImage).width(800).url()}
              alt={title}
              width={800}
              height={400}
              priority
              className="w-full h-auto"
            />
          </div>
        )}

        <div className={`prose prose-slate prose-lg max-w-none mt-10 prose-headings:font-semibold prose-headings:text-teal-900 prose-a:text-teal-700 ${contentIsAr ? "leading-loose" : ""}`} dir={contentIsAr ? "rtl" : "ltr"}>
          <PortableText value={content} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-slate-200 pt-10 max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-semibold text-teal-900 mb-6">{t("relatedArticles")}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => {
              const rTitle = (isAr && item.title_ar) || item.title;
              const rExcerpt = (isAr && item.excerpt_ar) || item.excerpt;
              return (
                <a key={item._id} href={`/guidance/${item.slug}`} className="block border border-slate-200 rounded-xl p-5 hover:shadow-md transition">
                  <h3 className="text-lg font-semibold text-teal-900">{rTitle}</h3>
                  {rExcerpt && <p className="mt-2 text-base text-slate-600">{rExcerpt}</p>}
                  <span className="mt-4 inline-block text-teal-600 font-medium">{t("readMore")}</span>
                </a>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
}
