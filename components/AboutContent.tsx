"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "@/lib/translations";

const split = (s: string) => s.split("|").map((x) => x.trim());

export default function AboutContent() {
  const { t, lang } = useTranslations();
  const offerTitles = split(t("aboutOfferTitles"));
  const offerDescs = split(t("aboutOfferDescs"));
  const facts = [
    { label: t("aboutYearsLabel"), value: t("aboutYearsBadge") },
    { label: t("aboutSpecialtiesLabel"), value: t("aboutSpecialties") },
    { label: t("aboutIntlLabel"), value: t("aboutIntl") },
    { label: t("aboutLeadershipLabel"), value: t("aboutLeadership") },
  ];
  const eyebrow = "text-sm font-semibold uppercase tracking-wider text-teal-700";
  const btnPrimary = "inline-flex items-center justify-center rounded-md bg-teal-700 px-6 py-3 font-semibold text-white transition hover:bg-teal-800";
  const btnOutline = "inline-flex items-center justify-center rounded-md border border-teal-700 px-6 py-3 font-semibold text-teal-800 transition hover:bg-teal-50";

  return (
    <main dir={lang === "ar" ? "rtl" : "ltr"} className="bg-white text-slate-800">
      {/* Section 1: professional introduction */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-20">
        <div className="grid items-start gap-10 md:grid-cols-[5fr_7fr] lg:gap-16">
          <figure>
            <Image
              src="/asha-regal.jpg"
              alt={t("aboutName")}
              width={600}
              height={600}
              priority
              className="aspect-4/5 w-full rounded-lg object-cover object-top"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
            <figcaption className="mt-4">
              <span className="block text-xl font-semibold text-slate-900">{t("aboutName")}</span>
              <span className="block text-slate-600">{t("aboutRole")}</span>
            </figcaption>
          </figure>

          <div>
            <p className={eyebrow}>{t("aboutPillMe")}</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">{t("aboutHeading")}</h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-700">{t("aboutIntro")}</p>

            <dl className="mt-8 border-t border-slate-200">
              {facts.map((f) => (
                <div key={f.label} className="grid gap-1 border-b border-slate-200 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                  <dt className="text-sm font-semibold text-teal-800">{f.label}</dt>
                  <dd className="text-slate-700">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">{t("aboutPassionTitle")}</h2>
                <p className="mt-2 leading-relaxed text-slate-600">{t("aboutPassion")}</p>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">{t("aboutMissionTitle")}</h2>
                <p className="mt-2 leading-relaxed text-slate-600">{t("aboutMission")}</p>
              </div>
            </div>

            <div className="mt-10">
              <Link href="/consultation" className={btnPrimary}>{t("aboutBookBtn")}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: story and what I offer */}
      <section className="border-t border-slate-100 bg-teal-50/40">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className={eyebrow}>{t("aboutPillStory")}</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900">{t("aboutStoryTitle")}</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
              {split(t("aboutStoryText")).map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>

          <h3 className="mt-14 text-2xl font-bold text-slate-900">{t("aboutOfferTitle")}</h3>
          <ol className="mt-6 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {offerTitles.map((title, i) => (
              <li key={title} className="border-t-2 border-teal-700 pt-4">
                <span className="text-sm font-semibold text-teal-700">0{i + 1}</span>
                <h4 className="mt-1 text-lg font-semibold text-slate-900">{title}</h4>
                <p className="mt-2 leading-relaxed text-slate-600">{offerDescs[i]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 3: start your journey */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <div className="relative aspect-3/2 overflow-hidden rounded-lg">
            <Image src="/images/about/road-start.svg" alt="" fill unoptimized loading="eager" className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900">{t("aboutCtaTitle")}</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">{t("aboutCtaText")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/guidance" className={btnPrimary}>{t("aboutCtaGuidance")}</Link>
              <Link href="/consultation" className={btnOutline}>{t("aboutBookBtn")}</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
