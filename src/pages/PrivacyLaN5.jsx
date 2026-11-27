import React from 'react';
import { useLanguage } from '../LanguageContext';
import LegalPage, { LegalMarkdown } from '../components/LegalPage';
import { laN5Policy } from './privacy/laN5PolicyText';

const PrivacyLaN5 = () => {
  const { lang } = useLanguage();
  const policy = laN5Policy[lang] ?? laN5Policy.en;

  return (
    <LegalPage title={policy.title} lang={lang === 'jp' ? 'ja' : 'en'}>
      <LegalMarkdown markdown={policy.body} />

      <p className="mt-10 p-4 bg-slate-100 border-l-4 border-slate-400 text-sm">
        {policy.governingNote}
      </p>
    </LegalPage>
  );
};

export default PrivacyLaN5;
