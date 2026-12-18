"use client";

import Link from 'next/link';
import { useTranslations } from '@/lib/translations';

export default function Footer() {
  const { t } = useTranslations();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-6xl mx-auto px-6 py-16 grid gap-10 md:grid-cols-4">

        {/* Brand / Mission */}
        <div>
          <h3 className="text-white font-semibold text-lg">
            {t('footerBrandTitle')}
          </h3>
          <p className="mt-4 text-sm text-slate-400 leading-relaxed">
            {t('footerBrandDesc')}
          </p>
        </div>

        {/* Guidance */}
        <div>
          <h4 className="text-white font-medium mb-4">
            {t('footerGuidance')}
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/guidance?category=path-to-ireland" className="hover:text-white">{t('topicPath')}</Link></li>
            <li><Link href="/guidance?category=english-tests" className="hover:text-white">{t('topicEnglish')}</Link></li>
            <li><Link href="/guidance?category=jobs-and-interviews" className="hover:text-white">{t('topicJobs')}</Link></li>
            <li><Link href="/guidance?category=life-in-ireland" className="hover:text-white">{t('topicLife')}</Link></li>
            <li><Link href="/guidance?category=leadership-wellbeing" className="hover:text-white">{t('topicLeadership')}</Link></li>
          </ul>
        </div>

        {/* Community */}
        <div>
          <h4 className="text-white font-medium mb-4">
            {t('footerCommunity')}
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/community" className="hover:text-white">{t('footerJoinCommunity')}</Link></li>
            <li><Link href="/community/rules" className="hover:text-white">{t('footerCommunityGuidelines')}</Link></li>
            <li><Link href="/about" className="hover:text-white">{t('footerAboutFounder')}</Link></li>
            <li><Link href="/contact" className="hover:text-white">{t('contactNav')}</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h4 className="text-white font-medium mb-4">
            {t('footerLegal')}
          </h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">{t('footerDisclaimer')}</a></li>
            <li><a href="#" className="hover:text-white">{t('footerPrivacy')}</a></li>
            <li><a href="#" className="hover:text-white">{t('footerTerms')}</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
          <p>
            © 2025–{new Date().getFullYear()} {t('footerCopyright')}
          </p>
          <p className="mt-2 md:mt-0">
            {t('footerEducational')}
          </p>
        </div>
      </div>
    </footer>
  );
}
