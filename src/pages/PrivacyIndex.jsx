import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import LegalPage, { LegalHeading } from '../components/LegalPage';
import { appPolicies, privacyIndex } from './privacy/privacyIndexText';

const PrivacyIndex = () => {
  const { lang } = useLanguage();
  const text = privacyIndex[lang] ?? privacyIndex.en;

  return (
    <LegalPage title={text.title} lang={lang === 'jp' ? 'ja' : 'en'}>
      <div>
        <LegalHeading>{text.appsHeading}</LegalHeading>
        <ul className="list-disc pl-5 space-y-2 my-4">
          {appPolicies.map((app) => (
            <li key={app.path}>
              <Link
                to={app.path}
                className="text-indigo-600 underline underline-offset-2 hover:text-indigo-800"
              >
                {app.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* このサイト自体のポリシー：本文はあとで追加する */}
        <LegalHeading>{text.siteHeading}</LegalHeading>
      </div>
    </LegalPage>
  );
};

export default PrivacyIndex;
