"use client";

import { useTranslations } from "@/lib/translations";

// Page heading for /guidance, same style as the Consultation and About pages.
export default function GuidanceHeader() {
  const { t, lang } = useTranslations();
  return (
    <section dir={lang === "ar" ? "rtl" : "ltr"} className="bg-linear-to-br from-teal-50 to-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-semibold text-teal-900 leading-tight">{t("guidancePageTitle")}</h1>
        <p className="mt-4 text-lg text-slate-600">{t("guidancePageDesc")}</p>
      </div>
    </section>
  );
}
