"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "@/lib/translations";

const guidanceItems = [
  { titleKey: "topicPath", descKey: "topicPathDesc" },
  { titleKey: "topicEnglish", descKey: "topicEnglishDesc" },
  { titleKey: "topicJobs", descKey: "topicJobsDesc" },
  { titleKey: "topicLife", descKey: "topicLifeDesc" },
  { titleKey: "topicLeadership", descKey: "topicLeadershipDesc" },
] as const;

export default function GuidanceHeader() {
  const { t } = useTranslations();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % guidanceItems.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-slate-100 py-10">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/*   <h2 className="text-3xl font-semibold text-slate-900">
          Nursing Guidance
        </h2> */}

        <div className="relative mt-4 h-50 overflow-hidden text-start">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: "0%", opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0  rounded-2xl shadow-lg px-10"
            >
              <h3 className="text-2xl font-semibold text-emerald-700">
                {t(guidanceItems[index].titleKey)}
              </h3>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {t(guidanceItems[index].descKey)}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
