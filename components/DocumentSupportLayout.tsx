import React from 'react';
import PageLayout from './PageLayout';
import { documentSupportPages, type DocumentSupportKind, type DocumentSupportLang } from '../lib/documentSupportPages';

type Props = {
  kind: DocumentSupportKind;
  lang: DocumentSupportLang;
  children: React.ReactNode;
};

export default function DocumentSupportLayout({ kind, lang, children }: Props) {
  const page = documentSupportPages[kind][lang];
  const ja = lang === 'ja';
  return (
    <PageLayout
      breadcrumbs={[{ label: ja ? 'ホーム' : 'Home', href: `/${lang}/` }, { label: page.label }]}
      description={page.description}
      jsonLd={{
        '@context': 'https://schema.org', '@type': 'Service',
        name: page.label, description: page.description,
        url: `https://ph-document.com${page.path}`,
        provider: { '@type': 'Organization', name: 'IGRS Inc.', url: 'https://ph-document.com/en/' },
        offers: { '@type': 'Offer', url: `https://ph-document.com/${lang}/contact/`, description: ja ? '内容と対応可否を確認して個別見積' : 'Individual quotation after requirements and feasibility review' },
      }}
    >
      {children}
      <p className="mt-8 text-base text-gray-600 leading-relaxed">
        {ja ? 'IGRS Inc.は独立した民間の書類手配会社です。VFS Global・PSA・DFA・各国大使館の公式機関、認定代理店または提携窓口ではありません。発行・認証・受理の最終判断は各機関が行います。' : 'IGRS Inc. is an independent private document service, not VFS Global, PSA, DFA, an embassy, or an accredited or affiliated agent of those organizations. Issuance, authentication and acceptance decisions remain with the relevant authorities.'}
      </p>
    </PageLayout>
  );
}
