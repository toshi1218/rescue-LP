import React from 'react';
import PageLayout from '../components/PageLayout';
import RelatedLinks from '../components/RelatedLinks';
import HeroBanner from '../components/HeroBanner';
import CtaBox from '../components/CtaBox';
import StepList from '../components/StepList';
import FaqSection from '../components/FaqSection';
import SummaryBlock from '../components/SummaryBlock';
import SectionDivider from '../components/SectionDivider';
import { CheckCircle, XCircle, FileText, AlertTriangle } from 'lucide-react';
import { useMeta } from '../lib/useMeta';

const FAQ_ITEMS = [
  {
    q: '何を確認するサービスですか？',
    a: 'お持ちのフィリピン運転免許について、フィリピン陸運局（LTO）に記録があるかを現地で照会し、結果を書面でご報告します。記録が確認できれば、外免切替に必要な証明書の取得へそのまま進めます。',
  },
  {
    q: '料金と期間はどのくらいですか？',
    a: '記録確認は1件40,000円（税込）、期間の目安は1〜2週間です。記録が確認でき、続けて外免切替用の書類取得（80,000円・税込）をご依頼いただく場合は、確認料を充当します。紙原本の日本宛てDHL国際送料は別途6,000円です。',
  },
  {
    q: 'LTOに記録がなかった場合はどうなりますか？',
    a: 'LTOに記録が確認できなかった旨を書面でご報告します。この場合、LTOは証明書を発行できないため、その免許を使った外免切替の手続きには進めません。確認料の返金はありません。',
  },
  {
    q: '免許が本物かどうかを保証してもらえますか？',
    a: 'いいえ。免許の真偽を判断できるのはLTOだけです。当社は、LTOに記録があるかどうか、証明書が発行されるかどうかをご報告します。日本の運転免許センターでの審査結果を保証するものでもありません。',
  },
  {
    q: '従業員や採用予定者の免許を、会社から依頼できますか？',
    a: 'ご本人の委任状と同意がある場合に限り、お受けします。ご本人の同意がない照会はお受けできません。',
  },
];

export default function LtoRecordCheckJa() {
  useMeta(
    'フィリピン運転免許のLTO記録確認｜外免切替の前に【IGRS】',
    'お持ちのフィリピン運転免許がLTO（陸運局）に記録されているかを現地で照会し、書面で報告します。1件40,000円（税込）・目安1〜2週間。記録がなく証明書が発行されなかった実例も紹介。外免切替の申請前の確認に。',
  );

  return (
    <PageLayout
      breadcrumbs={[{ label: 'ホーム', href: '/ja/' }, { label: 'フィリピン運転免許のLTO記録確認' }]}
      jsonLd={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'フィリピン運転免許のLTO記録確認',
          description: 'フィリピン運転免許がLTO（陸運局）に記録されているかを現地で照会し、結果を書面で報告するサービス。外免切替の申請前の確認に対応。',
          url: 'https://ph-document.com/ja/lto-menkyo-kiroku-kakunin/',
          provider: {
            '@type': 'Organization',
            name: 'IGRS Inc.',
            url: 'https://ph-document.com/ja/',
          },
          areaServed: { '@type': 'Country', name: 'JP' },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'JPY',
            price: '40000',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '40000',
              priceCurrency: 'JPY',
              description: 'LTOでの記録照会と書面での結果報告（税込）',
            },
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        },
      ]}
    >
      <HeroBanner
        title="フィリピン運転免許のLTO記録確認"
        subtitle="外免切替を申請する前に、その免許がLTO（フィリピン陸運局）に記録されているかを現地で照会し、書面でご報告します。"
        badges={['1件40,000円（税込）', '目安1〜2週間', '結果を書面で報告']}
        ctaText="無料相談はこちら"
        ctaHref="#contact"
        lastUpdated="2026年12月4日"
      />

      <SummaryBlock
        conclusion="外免切替は、LTOに免許の記録があり、証明書が発行されて初めて進められます。申請の準備に入る前に、記録の有無を確認できます。"
        points={[
          'セブの当社スタッフがLTOで記録を照会',
          '記録の有無と、証明書が発行できるかを書面で報告',
          '記録が確認できれば、外免切替用の書類取得へそのまま進行（確認料を充当）',
          '照会にはご本人の委任状と免許証の写しが必要',
        ]}
        ctaText="無料で相談する"
      />

      {/* 実際にあった事例 */}
      <section className="mb-10 rounded-2xl bg-white border border-gray-200 p-6">
        <h2 className="text-base font-bold text-gray-900 mb-3">実際にあった事例：証明書を取りに行ったら、LTOに記録がなかった</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          フィリピンの運転免許をお持ちの方から、LTOの免許証明書（License Certification）を取得してほしいというご依頼を受けました。
          当社スタッフがLTOで照会したところ、その免許はLTOのデータベースに記録がありませんでした。
        </p>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          記録がない免許について、LTOは証明書を発行できません。証明書がなければ、他国の免許への切替手続きには進めません。
          このご依頼は、書類を取得できないまま終了しました。
        </p>
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-gray-700 leading-relaxed">
            免許証のカードを持っていることと、LTOに記録があることは別です。切替の準備（翻訳、予約、渡航や休暇の手配）に入る前に、記録の有無を確認しておくと、時間と費用の損失を避けられます。
          </p>
        </div>
        <p className="text-xs text-gray-500 mt-3">※ご依頼者が特定されないよう、時期や国籍などの詳細は記載していません。</p>
      </section>

      {/* なぜ起きるか */}
      <SectionDivider variant="beige">
        <h2 className="text-base font-bold text-gray-900 mb-3">記録がない免許は、なぜ生まれるのか</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          フィリピンの運転免許は、原則としてご本人がLTOに出向いて取得します。写真・署名などの登録や試験は、ご本人がその場にいなければ行えません。
        </p>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          そのため、次のような経緯で手に入れた免許は、LTOに記録がない可能性が高くなります。
        </p>
        <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
          <li className="flex items-start gap-2">
            <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
            <span>フィリピンに一度も渡航せずに取得した</span>
          </li>
          <li className="flex items-start gap-2">
            <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
            <span>LTOに出向かず、第三者に費用を払って受け取った</span>
          </li>
          <li className="flex items-start gap-2">
            <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
            <span>取得の経緯をご本人がはっきり説明できない</span>
          </li>
        </ul>
        <p className="text-xs text-gray-500 mt-3">
          ※上記に当てはまっても記録がある場合や、当てはまらなくても記録に不一致がある場合があります。確かめる方法は、LTOでの照会だけです。
        </p>
      </SectionDivider>

      {/* 確認できること・できないこと */}
      <section className="mb-10 rounded-2xl bg-white border border-gray-200 p-6">
        <h2 className="text-base font-bold text-gray-900 mb-4">このサービスで確認できること・できないこと</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-gray-100 p-4">
            <p className="text-sm font-bold text-gray-900 mb-2">確認できること</p>
            <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>LTOにその免許の記録があるか</span></li>
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>LTOが証明書（License Certification）を発行できるか</span></li>
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>記録の氏名や免許番号が、お手元の免許証と一致しているか</span></li>
            </ul>
          </div>
          <div className="rounded-xl border border-gray-100 p-4">
            <p className="text-sm font-bold text-gray-900 mb-2">確認できないこと</p>
            <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
              <li className="flex items-start gap-2"><XCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" /><span>免許の真偽を当社が鑑定・保証すること（判断できるのはLTOだけです）</span></li>
              <li className="flex items-start gap-2"><XCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" /><span>記録がない場合の、その理由の特定</span></li>
              <li className="flex items-start gap-2"><XCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" /><span>日本の運転免許センターでの審査結果の保証</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* 料金・期間 */}
      <SectionDivider variant="beige">
        <h2 className="text-base font-bold text-gray-900 mb-4">料金・期間</h2>
        <div className="overflow-hidden rounded-xl border border-gray-100 shadow-sm text-sm bg-white">
          {[
            { label: 'LTO記録確認（1件）', value: '40,000円（税込）' },
            { label: '期間の目安', value: '1〜2週間' },
            { label: 'ご報告の形式', value: '書面（PDF）' },
            { label: '記録が確認できた場合', value: '外免切替用の書類取得（80,000円・税込）に確認料40,000円を充当' },
            { label: '紙原本の日本宛てDHL国際送料', value: '別途6,000円（書類取得に進む場合）' },
          ].map((row, i) => (
            <div key={row.label} className={`grid grid-cols-[1fr_1.2fr] border-b border-gray-100 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/60'}`}>
              <div className="px-4 py-3 text-gray-700 font-medium">{row.label}</div>
              <div className="px-4 py-3 text-gray-700">{row.value}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-3">
          ※記録が確認できなかった場合も、照会の作業は完了しているため確認料の返金はありません。
        </p>
      </SectionDivider>

      {/* ご用意いただくもの */}
      <section className="mb-10 rounded-2xl bg-white border border-gray-200 p-6">
        <h2 className="text-base font-bold text-gray-900 mb-3">ご用意いただくもの</h2>
        <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>フィリピン運転免許証の写し（表・裏）</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>パスポートの写し</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>ご本人の署名がある委任状（書式は当社からお送りします）</span></li>
        </ul>
        <p className="text-sm text-gray-600 leading-relaxed mt-3">
          照会は、免許の名義人ご本人からの委任に基づいて行います。企業や行政書士の方からのご依頼も、ご本人の委任状と同意がある場合に限りお受けします。
        </p>
      </section>

      <CtaBox
        title="申請の準備に入る前に、記録を確認しませんか"
        description="免許証の写しをお送りいただければ、必要書類と進め方をご案内します。"
        buttonText="無料で相談する"
        href="#contact"
        variant="primary"
      />

      <SectionDivider variant="blue">
        <StepList
          heading="ご依頼の流れ"
          variant="visual"
          steps={[
            { title: 'フォームで相談', description: '免許証の写しと、切替を予定している国・都道府県をお知らせください。' },
            { title: '委任状のご用意', description: '当社から書式をお送りします。ご署名のうえご返送ください。' },
            { title: 'LTOで照会', description: 'セブの当社スタッフがLTOで記録を照会します。目安は1〜2週間です。' },
            { title: '書面でご報告', description: '記録の有無をご報告します。記録があれば、書類取得へ進むかをお選びいただけます。' },
          ]}
        />
      </SectionDivider>

      <FaqSection
        items={FAQ_ITEMS}
        ctaTitle="まずは状況をお聞かせください"
        ctaButton="無料相談フォームへ"
      />

      <RelatedLinks links={[
        { path: '/ja/gaimen-kirikae-guide/', label: 'フィリピン免許の外免切替ガイド（必要書類と手続きの流れ）' },
        { path: '/ja/driver-record/', label: 'LTO運転経歴証明書 取得代行' },
        { path: '/ja/lto-sm-seaside-genchi-report/', label: 'LTO セブ（SMシーサイド）現地レポート' },
      ]} />
    </PageLayout>
  );
}
