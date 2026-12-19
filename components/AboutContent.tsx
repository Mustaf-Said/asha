"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { useTranslations } from "@/lib/translations";

const split = (s: string) => s.split("|").map((x) => x.trim());

// Simple line icons (inline SVG, no extra package needed)
function Icon({ children, className = "h-7 w-7" }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}
const icons = {
  stethoscope: (<><path d="M5 3v5a4 4 0 0 0 8 0V3" /><path d="M9 12v2a5 5 0 0 0 10 0v-2" /><circle cx="19" cy="10" r="2" /></>),
  users: (<><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><circle cx="17" cy="9" r="2.5" /><path d="M16 14.2c2.9.4 5 2.8 5 5.8" /></>),
  cap: (<><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" /><path d="M22 9v5" /></>),
  globe: (<><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" /></>),
  award: (<><circle cx="12" cy="9" r="5" /><path d="M8.5 13.2L7 21l5-2.5 5 2.5-1.5-7.8" /></>),
  target: (<><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>),
  flag: (<><path d="M5 21V4" /><path d="M5 4h11l-2 4 2 4H5" /></>),
  book: (<><path d="M3 5c3-1 6-1 9 1v14c-3-2-6-2-9-1z" /><path d="M21 5c-3-1-6-1-9 1v14c3-2 6-2 9-1z" /></>),
  chat: (<><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /></>),
  file: (<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h4" /></>),
  shield: (<><path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>),
};

function Pill({ children }: { children: ReactNode }) {
  return <span className="inline-block rounded-full bg-teal-100 px-4 py-1 text-sm font-semibold text-teal-800">{children}</span>;
}

export default function AboutContent() {
  const { t, lang } = useTranslations();
  const highlights = split(t("aboutHighlights"));
  const highlightIcons = [icons.stethoscope, icons.users, icons.cap, icons.globe];
  const offerTitles = split(t("aboutOfferTitles"));
  const offerDescs = split(t("aboutOfferDescs"));
  const offerIcons = [icons.book, icons.chat, icons.file, icons.shield];
  const facts = [
    { icon: icons.award, label: t("aboutSpecialtiesLabel"), value: t("aboutSpecialties") },
    { icon: icons.globe, label: t("aboutIntlLabel"), value: t("aboutIntl") },
    { icon: icons.users, label: t("aboutLeadershipLabel"), value: t("aboutLeadership") },
  ];
  const btnPrimary = "inline-flex items-center justify-center rounded-lg bg-teal-700 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-teal-800";
  const btnOutline = "inline-flex items-center justify-center rounded-lg border-2 border-teal-700 px-6 py-3 font-semibold text-teal-800 transition hover:bg-teal-50";

  return (
    <main dir={lang === "ar" ? "rtl" : "ltr"} className="bg-linear-to-b from-teal-50/70 via-white to-teal-50/50">
      {/* Section 1: About me */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 lg:pt-14">
        <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-10">
          {/* Profile column */}
          <aside className="text-center lg:text-start">
            <div className="mx-auto w-fit rounded-full bg-white p-2 shadow-md ring-4 ring-teal-200 lg:mx-0">
              <Image src="/asha-regal.jpg" alt={t("aboutName")} width={200} height={200} priority className="h-44 w-44 rounded-full object-cover object-top" />
            </div>
            <h1 className="mt-5 text-3xl font-bold text-slate-900">{t("aboutName")}</h1>
            <p className="mt-1 text-slate-600">{t("aboutRole")}</p>
            <p className="mt-4 inline-block rounded-full bg-teal-100 px-4 py-2 font-semibold text-teal-800">{t("aboutYearsBadge")}</p>
            <ul className="mt-6 divide-y divide-teal-100 text-start">
              {facts.map((f) => (
                <li key={f.label} className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 shrink-0 text-teal-700"><Icon className="h-8 w-8">{f.icon}</Icon></span>
                  <span>
                    <span className="block font-semibold text-slate-900">{f.label}</span>
                    <span className="block text-sm text-slate-600">{f.value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Intro card */}
          <div className="rounded-2xl border border-teal-100 bg-white p-6 shadow-sm sm:p-8">
            <Pill>{t("aboutPillMe")}</Pill>
            <h2 className="mt-4 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">{t("aboutHeading")}</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">{t("aboutIntro")}</p>

            <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-teal-100 sm:grid-cols-4">
              {highlights.map((h, i) => (
                <div key={h} className="flex flex-col items-center gap-2 bg-teal-50 px-3 py-5 text-center">
                  <span className="text-teal-700"><Icon className="h-9 w-9">{highlightIcons[i]}</Icon></span>
                  <span className="text-sm font-semibold text-slate-800">{h}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-0 md:divide-x md:divide-teal-100 rtl:md:divide-x-reverse">
              <div className="md:pe-8">
                <h3 className="flex items-center gap-3 text-xl font-bold text-slate-900">
                  <span className="text-teal-700"><Icon className="h-8 w-8">{icons.target}</Icon></span>{t("aboutPassionTitle")}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-700">{t("aboutPassion")}</p>
              </div>
              <div className="md:ps-8">
                <h3 className="flex items-center gap-3 text-xl font-bold text-slate-900">
                  <span className="text-teal-700"><Icon className="h-8 w-8">{icons.flag}</Icon></span>{t("aboutMissionTitle")}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-700">{t("aboutMission")}</p>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Link href="/consultation" className={btnPrimary}>{t("aboutBookBtn")}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Story and what I offer */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="rounded-2xl border border-teal-100 bg-white p-6 shadow-sm sm:p-10">
          <Pill>{t("aboutPillStory")}</Pill>
          <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">{t("aboutStoryTitle")}</h2>
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
            <div className="space-y-4 border-s-4 border-teal-600 ps-5 text-lg leading-relaxed text-slate-700">
              {split(t("aboutStoryText")).map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className="rounded-xl bg-teal-50 p-6">
              <h3 className="text-xl font-bold text-teal-900">{t("aboutOfferTitle")}</h3>
              <ul className="mt-4 divide-y divide-teal-100">
                {offerTitles.map((title, i) => (
                  <li key={title} className="flex items-start gap-4 py-4">
                    <span className="mt-0.5 shrink-0 text-teal-700"><Icon>{offerIcons[i]}</Icon></span>
                    <span>
                      <span className="block font-semibold text-slate-900">{title}</span>
                      <span className="block text-sm leading-relaxed text-slate-600">{offerDescs[i]}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Call to action */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid items-center gap-8 rounded-2xl border border-teal-100 bg-white p-5 shadow-sm sm:p-6 md:grid-cols-2">
          <div className="relative aspect-3/2 overflow-hidden rounded-xl">
            <Image src="/images/about/journy.png" alt="A road with the word START painted on it" fill loading="eager" className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
          <div className="text-center md:text-start">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{t("aboutCtaTitle")}</h2>
            <p className="mt-3 text-lg text-slate-600">{t("aboutCtaText")}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link href="/guidance" className={btnPrimary}>{t("aboutCtaGuidance")}</Link>
              <Link href="/consultation" className={btnOutline}>{t("aboutBookBtn")}</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
