"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "@/lib/translations";

const categories = [
  { titleKey: "topicPath" as const, descKey: "topicPathDesc" as const, slug: "path-to-ireland", image: "/images/categories/international.png" },
  { titleKey: "topicEnglish" as const, descKey: "topicEnglishDesc" as const, slug: "english-tests", image: "/images/categories/career.png" },
  { titleKey: "topicJobs" as const, descKey: "topicJobsDesc" as const, slug: "jobs-and-interviews", image: "/images/categories/leadership.png" },
  { titleKey: "topicLife" as const, descKey: "topicLifeDesc" as const, slug: "life-in-ireland", image: "/images/categories/wellbeing.png" },
  { titleKey: "topicLeadership" as const, descKey: "topicLeadershipDesc" as const, slug: "leadership-wellbeing", image: "/images/categories/students.png" },
];

export default function CategoryGrid() {
  const { t } = useTranslations();
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold text-teal-900 mb-10">
          {t('categoriesTitle')}
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/guidance?category=${cat.slug}`}
              className="group rounded-xl border border-teal-200 p-6 bg-white hover:shadow-md transition block"
            >
              {/* Image */}
              <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden bg-teal-100">
                <Image
                  src={cat.image}
                  alt={t(cat.titleKey)}
                  fill
                  loading="eager"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>


              {/* Text */}
              <h3 className="text-lg font-medium text-teal-900">
                {t(cat.titleKey)}
              </h3>
              <p className="mt-2 text-teal-600 text-sm">
                {t(cat.descKey)}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
