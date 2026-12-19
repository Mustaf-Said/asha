"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { legalContent, legalUpdatedLabel, type LegalPageKey } from "@/lib/legal";

export default function LegalPage({ page }: { page: LegalPageKey }) {
  const { language } = useLanguage();
  const lang = language === "ar" || language === "so" ? language : "en";
  const doc = legalContent[page][lang];

  return (
    <main dir={lang === "ar" ? "rtl" : "ltr"} className="bg-white">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">{doc.title}</h1>
        <p className="mt-2 text-sm text-slate-500">{legalUpdatedLabel[lang]}</p>
        <p className="mt-6 text-lg text-slate-700 leading-relaxed">{doc.intro}</p>
        <div className="mt-10 space-y-8">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold text-slate-900">{section.heading}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="mt-3 text-slate-700 leading-relaxed">{p}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
