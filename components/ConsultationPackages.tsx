"use client";

import { useTranslations } from "@/lib/translations";

// Payment links for each package (Ziina).
// Leave a link empty ("") and its button shows "Booking opens soon".
const QUICK_CALL_LINK = "https://pay.ziina.com/arabnursementor/l1ephh7Bq";

const PAYMENT_LINKS = {
  basic: "https://pay.ziina.com/arabnursementor/to33a43IG",
  standard: "https://pay.ziina.com/arabnursementor/mXhKKfTDJ",
  premium: "https://pay.ziina.com/arabnursementor/SouHNYLT_",
};

// End-of-year offer ends at midnight on 31 December 2026 (UAE time).
// After that, the regular prices show automatically.
const OFFER_ENDS = new Date("2027-01-01T00:00:00+04:00");


const splitItems = (value: string) => value.split("|").map((item) => item.trim());

export default function ConsultationPackages() {
  const { t, lang } = useTranslations();
  const isRtl = lang === "ar";
  const offerActive = new Date() < OFFER_ENDS;

  const packages = [
    { id: "basic", name: t("pkgBasicName"), tag: t("pkgBasicTag"), price: offerActive ? t("pkgBasicPrice") : t("pkgBasicRegular"), priceAed: offerActive ? t("pkgBasicPriceAed") : t("pkgBasicRegularAed"), regular: t("pkgBasicRegular"), regularAed: t("pkgBasicRegularAed"), items: t("pkgBasicItems"), link: PAYMENT_LINKS.basic, featured: false },
    { id: "standard", name: t("pkgStandardName"), tag: t("pkgStandardTag"), price: offerActive ? t("pkgStandardPrice") : t("pkgStandardRegular"), priceAed: offerActive ? t("pkgStandardPriceAed") : t("pkgStandardRegularAed"), regular: t("pkgStandardRegular"), regularAed: t("pkgStandardRegularAed"), items: t("pkgStandardItems"), link: PAYMENT_LINKS.standard, featured: false },
    { id: "premium", name: t("pkgPremiumName"), tag: t("pkgPremiumTag"), price: offerActive ? t("pkgPremiumPrice") : t("pkgPremiumRegular"), priceAed: offerActive ? t("pkgPremiumPriceAed") : t("pkgPremiumRegularAed"), regular: t("pkgPremiumRegular"), regularAed: t("pkgPremiumRegularAed"), items: t("pkgPremiumItems"), link: PAYMENT_LINKS.premium, featured: true },
  ];

  return (
    <div dir={isRtl ? "rtl" : "ltr"}>
      {/* Hero */}
      <section className="bg-linear-to-br from-teal-50 to-slate-50 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold text-teal-900 leading-tight">
            {t("consultPageTitle")}
          </h1>
          <p className="mt-4 text-lg text-slate-600">{t("consultPageDesc")}</p>
          <p className="mt-6 inline-block bg-white border border-teal-200 text-teal-800 text-sm font-medium px-4 py-2 rounded-full">
            {t("consultSeatsNote")}
          </p>
          {offerActive && (
            <p className="mt-3 text-base font-semibold text-teal-800">{t("consultOfferNote")}</p>
          )}
        </div>
      </section>

      {/* Packages */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-10 flex flex-col md:flex-row md:items-center gap-4 justify-between rounded-xl border border-teal-200 bg-teal-50 p-6">
          <div>
            <h2 className="text-xl font-semibold text-teal-900">{t("quickCallTitle")}</h2>
            <p className="mt-1 text-slate-700">{t("quickCallDesc")}</p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <p className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-teal-700" dir="ltr">{t("quickCallPrice")}</span>
              <span className="text-sm text-slate-500">{t("quickCallPriceAed")}</span>
            </p>
            <a
              href={QUICK_CALL_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-teal-600 text-teal-700 px-5 py-2.5 rounded-lg font-medium hover:bg-teal-600 hover:text-white transition"
            >
              {t("quickCallBtn")}
            </a>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col bg-white rounded-xl p-6 border ${
                pkg.featured ? "border-teal-500 shadow-lg ring-2 ring-teal-500" : "border-slate-200"
              }`}
            >
              {pkg.featured && (
                <span className="absolute -top-3 start-6 bg-teal-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {t("consultPopular")}
                </span>
              )}
              <h2 className="text-xl font-semibold text-slate-900">{pkg.name}</h2>
              <p className="mt-1 text-sm text-slate-500">{pkg.tag}</p>
              <p className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-bold text-teal-700" dir="ltr">{pkg.price}</span>
                <span className="text-base text-slate-500">{pkg.priceAed}</span>
              </p>
              {offerActive && (
                <p className="mt-1 text-sm text-slate-500">
                  {t("consultFromJan")}: <span dir="ltr">{pkg.regular}</span> ({pkg.regularAed})
                </p>
              )}
              <ul className="mt-6 space-y-3 text-slate-700 flex-1">
                {splitItems(pkg.items).map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-teal-600 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {pkg.link ? (
                <a
                  href={pkg.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 block text-center bg-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-teal-700 transition"
                >
                  {t("consultBookBtn")}
                </a>
              ) : (
                <span className="mt-8 block text-center bg-slate-100 text-slate-500 px-6 py-3 rounded-lg font-medium">
                  {t("consultBookingSoon")}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Package comparison table */}
        <div className="mt-16">
          <h2 className="text-2xl md:text-3xl font-semibold text-teal-900 text-center">{t("compareTitle")}</h2>
          <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-sm sm:text-base md:text-lg">
              <thead>
                <tr className="bg-teal-50 text-teal-900">
                  <th className="px-3 py-3 sm:px-4 sm:py-4 text-start font-semibold">{t("compareService")}</th>
                  <th className="px-1 py-3 sm:px-4 sm:py-4 text-center font-semibold">{t("pkgBasicName")}</th>
                  <th className="px-1 py-3 sm:px-4 sm:py-4 text-center font-semibold">{t("pkgStandardName")}</th>
                  <th className="px-1 py-3 sm:px-4 sm:py-4 text-center font-semibold bg-teal-100">{t("pkgPremiumName")}</th>
                </tr>
              </thead>
              <tbody>
                {splitItems(t("compareRows")).map((row) => {
                  const [label, ...cells] = row.split(";").map((x) => x.trim());
                  return (
                    <tr key={label} className="border-t border-slate-200">
                      <td className="px-3 py-3 sm:px-4 sm:py-4 text-slate-800">{label}</td>
                      {cells.map((cell, i) => (
                        <td key={i} className={`px-1 py-3 sm:px-4 sm:py-4 text-center ${cell === "✓" ? "text-teal-600 font-bold text-xl" : cell === "—" ? "text-slate-400" : "text-slate-800 font-medium"} ${i === 2 ? "bg-teal-50/60" : ""}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-base text-slate-700">{t("consultWhatsAppNote")}</p>
        </div>

        <p className="mt-8 text-center text-sm text-slate-600">{t("consultAedNote")}</p>
      </section>

      {/* How it works + Good to know */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          <div>
            <h2 className="text-2xl font-semibold text-teal-900">{t("consultWhoTitle")}</h2>
            <ul className="mt-6 space-y-3 text-slate-700">
              {splitItems(t("consultWhoItems")).map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-teal-600">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-teal-900">{t("consultHowTitle")}</h2>
            <ol className="mt-6 space-y-4">
              {splitItems(t("consultHowItems")).map((item, index) => (
                <li key={item} className="flex gap-3 items-start">
                  <span className="shrink-0 w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center font-semibold">
                    {index + 1}
                  </span>
                  <span className="pt-1 text-slate-700">{item}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-teal-900">{t("consultRulesTitle")}</h2>
            <ul className="mt-6 space-y-3 text-slate-700">
              {splitItems(t("consultRulesItems")).map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-teal-600">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
