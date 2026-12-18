"use client";

import { useState } from "react";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/contexts/LanguageContext";

// Public Web3Forms access key (not a secret): sends form messages to hello@arabnursementor.com
const WEB3FORMS_ACCESS_KEY = "594ae98b-d550-4d71-bc53-51da6bc4ce16";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const { t } = useTranslations();
  const { language } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", WEB3FORMS_ACCESS_KEY);
    data.append("subject", "New message from arabnursementor.com");
    data.append("from_name", "Arab Nurse Mentor website");
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const input = "w-full rounded-lg border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-500";

  return (
    <main dir={language === "ar" ? "rtl" : "ltr"}>
      <section className="bg-linear-to-br from-teal-50 to-slate-50 py-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold text-teal-900">{t("contactTitle")}</h1>
          <p className="mt-4 text-lg text-slate-600">{t("contactDesc")}</p>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-6 py-12">
        {status === "sent" ? (
          <div className="rounded-xl border border-teal-200 bg-teal-50 p-8 text-center">
            <p className="text-xl font-semibold text-teal-900">{t("contactSentTitle")}</p>
            <p className="mt-2 text-slate-700">{t("contactSentDesc")}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 bg-white rounded-xl border border-slate-200 p-6">
            <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">{t("contactName")} *</label>
              <input id="name" name="name" required className={input} />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">{t("contactEmail")} *</label>
              <input id="email" name="email" type="email" required className={input} dir="ltr" />
            </div>
            <div>
              <label htmlFor="whatsapp" className="block text-sm font-medium text-slate-700 mb-1">{t("contactWhatsapp")}</label>
              <input id="whatsapp" name="whatsapp" type="tel" className={input} dir="ltr" placeholder="+971 50 123 4567" />
            </div>
            <div>
              <label htmlFor="package" className="block text-sm font-medium text-slate-700 mb-1">{t("contactPackage")}</label>
              <select id="package" name="package" className={input} defaultValue={t("contactPackageNotSure")}>
                <option>{t("contactPackageNotSure")}</option>
                <option>{t("quickCallBtn")}</option>
                <option>{t("pkgBasicName")}</option>
                <option>{t("pkgStandardName")}</option>
                <option>{t("pkgPremiumName")}</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">{t("contactMessage")} *</label>
              <textarea id="message" name="message" required rows={5} className={input} />
            </div>
            <p className="text-sm text-slate-500">{t("contactPrivacy")}</p>
            {status === "error" && <p className="text-sm text-red-600">{t("contactError")}</p>}
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full bg-teal-600 text-white py-3 rounded-lg font-medium hover:bg-teal-700 transition disabled:opacity-60"
            >
              {status === "sending" ? t("contactSending") : t("contactSend")}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
