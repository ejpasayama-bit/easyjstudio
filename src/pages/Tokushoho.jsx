import React from 'react';
import LegalPage, { LegalMarkdown } from '../components/LegalPage';
import { tokushoho } from './tokushohoText';

// 日本の法律に基づく表示なので、サイトの表示言語にかかわらず日本語で出す
const Tokushoho = () => (
  <LegalPage title={tokushoho.title} lang="ja" subtitle={tokushoho.englishNote} subtitleLang="en">
    <LegalMarkdown markdown={tokushoho.body} />
  </LegalPage>
);

export default Tokushoho;
