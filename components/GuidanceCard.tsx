"use client";

import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/lib/sanity.image";
import { useTranslations } from "@/lib/translations";
import { categoryKey } from "@/lib/categoryLabel";

type GuidanceCardProps = {
  title: string;
  excerpt: string;
  titleAr?: string;
  excerptAr?: string;
  category: string;
  categorySlug?: string;
  slug: string;
  mainImage?: any;
};

export default function GuidanceCard({
  title,
  excerpt,
  titleAr,
  excerptAr,
  category,
  categorySlug,
  slug,
  mainImage,
}: GuidanceCardProps) {
  const { t, lang } = useTranslations();
  const isAr = lang === "ar";
  const shownTitle = (isAr && titleAr) || title;
  const shownExcerpt = (isAr && excerptAr) || excerpt;
  const key = categoryKey(categorySlug);
  const shownCategory = key ? t(key) : category;

  return (
    <Link
      href={`/guidance/${slug}`}
      dir={isAr ? "rtl" : "ltr"}
      className="block bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition"
    >
      {mainImage && (
        <div className="relative h-40 w-full bg-slate-100">
          <Image
            src={urlFor(mainImage).width(400).url()}
            alt={shownTitle}
            fill
            className="object-cover"
          />
        </div>
      )}

      <div className="p-6">
        <span className="inline-block text-xs font-medium text-teal-700 bg-teal-50 px-3 py-1 rounded-full">
          {shownCategory}
        </span>

        <h3 className="mt-2 text-xl font-semibold text-teal-900">
          {shownTitle}
        </h3>

        <p className="mt-2 text-base text-slate-600 leading-relaxed">
          {shownExcerpt}
        </p>

        <span className="mt-4 inline-block text-teal-600 font-medium">
          {t("readMore")}
        </span>
      </div>
    </Link>
  );
}
