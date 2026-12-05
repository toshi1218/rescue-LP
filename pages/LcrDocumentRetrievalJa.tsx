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
    q: 'LCR（地方民事登録局）とは何ですか。PSAとどう違いますか。',
    a: 'フィリピンでは、出生・婚姻・死亡の届出を、まず市や町の役場にある地方民事登録局（Local Civil Registrar＝LCR）が登録簿に記録します。PSA（フィリピン統計庁）が持っているのは、その写しを全国分まとめたものです。PSAに記録がない、印字が読めない、提出先に受理されないといった場合は、登録地のLCRの窓口で請求することになります。',
  },
  {
    q: '料金はいくらですか。',
    a: '登録済みの記録の写しを1か所のLCRで1回の訪問で取得する場合は、60,000円（税込）からです。古い登録簿の捜索、記録が存在しないことの証明、2回以上の訪問、離島や遠方の町、お急ぎの場合は80,000円（税込）からです。役場の手数料は料金に含みます。日本宛てのDHL国際送料は別途6,000円です。',
  },
  {
    q: 'フィリピンに行く必要はありますか。',
    a: 'ありません。ご本人が署名した委任状と身分証明書の写しを持って、代理人が窓口で請求します。委任状の書式は当社からお送りします。役場によっては特別委任状（Special Power of Attorney）を求められることがあり、その場合はお支払いの前にお知らせします。',
  },
  {
    q: '記録が見つからなかった場合はどうなりますか。',
    a: '記録がない旨を、分かる範囲の理由とあわせて書面にしてもらうよう役場に依頼します。大使館や領事館が求めているのがこの証明そのもの、という場合も少なくありません。料金は訪問と請求の作業に対するものですので、記録が見つからなかった場合も返金はできません。',
  },
  {
    q: '提出先で受理されることを保証してもらえますか。',
    a: '保証はできません。受理するかどうかは提出先が判断します。提出先からの書面の指示をお送りいただければ、その指定に沿った書類を請求します。',
  },
  {
    q: 'どのくらいの日数がかかりますか。',
    a: '役場と記録の古さによって変わります。窓口へ行く予定日は、お見積もりの時点でお伝えします。登録済みの記録の写しは当日から数日で出ることが多く、古い登録簿の捜索はそれより長くかかることがあります。',
  },
];

export default function LcrDocumentRetrievalJa() {
  useMeta(
    'フィリピンLCR（地方民事登録局）の書類を現地で取得｜60,000円〜【IGRS】',
    'PSAに記録がない、PSAの写しが読めない、大使館からLCRの書類を求められた。そのような場合に、登録地の市役所・町役場の民事登録局へ代理人が出向いて書類を取得します。60,000円（税込）から、役場の手数料込み。',
  );

  return (
    <PageLayout
      breadcrumbs={[{ label: 'ホーム', href: '/ja/' }, { label: 'LCR書類の現地取得' }]}
      jsonLd={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'フィリピンLCR（地方民事登録局）書類の現地取得',
          description: 'フィリピンの市役所・町役場の地方民事登録局（LCR）に代理人が出向き、出生・婚姻・死亡の記録の認証謄本、登録簿の捜索、記録が存在しないことの証明を取得するサービス。',
          url: 'https://ph-document.com/ja/lcr-shorui-shutoku/',
          provider: {
            '@type': 'Organization',
            name: '株式会社IGRS',
            url: 'https://ph-document.com/ja/',
          },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'JPY',
            price: '60000',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '60000',
              priceCurrency: 'JPY',
              description: '1か所のLCRへ1回訪問し、登録済みの記録の写しを取得する場合。役場の手数料込み、DHL国際送料別。',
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
        title="フィリピンLCR（地方民事登録局）の書類を現地で取得"
        subtitle="PSAに記録がない。大使館から市役所・町役場の写しを求められた。そのときは、誰かがその窓口へ行く必要があります。当社が代理人を手配します。"
        badges={['60,000円（税込）〜', '窓口で代理請求', '役場の手数料込み']}
        ctaText="無料で相談する"
        ctaHref="#contact"
        lastUpdated="2026年12月6日"
      />

      <SummaryBlock
        conclusion="LCRの書類はオンラインでは請求できません。出生・婚姻・死亡を登録した市または町の窓口で請求します。"
        points={[
          'ご本人の委任状と身分証明書の写しを持って、代理人が窓口へ行きます',
          '認証謄本、登録簿の捜索、記録が存在しないことの証明に対応します',
          '60,000円（税込）から。役場の手数料込み、日本宛てDHL国際送料は別途6,000円',
          '窓口へ行く予定日を、お支払いの前にお見積もりでお伝えします',
        ]}
        ctaText="自分のケースを相談する"
      />

      {/* こんなときに必要です */}
      <section className="mb-10 rounded-2xl bg-white border border-gray-200 p-6">
        <h2 className="text-base font-bold text-gray-900 mb-3">PSAの証明書だけでは足りないとき</h2>
        <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
          <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" /><span>PSAから「記録なし」の証明（Negative Certification）が出た</span></li>
          <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" /><span>PSAの写しがかすれていて、記載が読めない</span></li>
          <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" /><span>DFA・大使館・領事館・ビザセンターから、PSAの証明書に加えてLCRの写しを求められた</span></li>
          <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" /><span>古い記録、遅延登録の記録、PSAへ送られていない記録である</span></li>
        </ul>
        <p className="text-sm text-gray-600 leading-relaxed mt-3">
          どの場合も、次にすることは同じです。登録地のLCRの窓口で請求します。
        </p>
      </section>

      {/* 実際に寄せられているご依頼 */}
      <SectionDivider variant="beige">
        <h2 className="text-base font-bold text-gray-900 mb-3">実際に寄せられているご依頼</h2>
        <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
          <div className="rounded-xl bg-white border border-gray-100 p-4">
            <p className="font-bold text-gray-900 mb-1">PSAで見つからない1940年代の出生記録</p>
            <p>米国在住の方が、血統によるフィリピン国籍の申請を進めています。お父様の出生記録についてPSAから「記録なし」の証明が出ました。フィリピン領事館からは、記録がない理由を説明する証明を出生地の市から取るよう求められています。ご依頼は、古い登録簿の捜索と、市の民事登録局の署名入り証明の取得です。</p>
          </div>
          <div className="rounded-xl bg-white border border-gray-100 p-4">
            <p className="font-bold text-gray-900 mb-1">町の民事登録局が発行するForm 1A</p>
            <p>海外在住の方から、ケソン州の町の民事登録局でForm 1A（出生登録の認証謄本）を取得し、米国へ送ってほしいというご依頼です。</p>
          </div>
          <div className="rounded-xl bg-white border border-gray-100 p-4">
            <p className="font-bold text-gray-900 mb-1">大使館認証に出す出生記録</p>
            <p>ヨーロッパでの婚姻手続きのため、書類をDFA認証と大使館認証に通す案件です。PSAの出生証明書を認証に出したところ、DFAから補足書類として、登録地であるミンダナオの町の民事登録局が発行するForm 1Aを求められました。</p>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-3">個人が特定されないよう、氏名・日付などは省いています。</p>
      </SectionDivider>

      {/* できること・できないこと */}
      <section className="mb-10 rounded-2xl bg-white border border-gray-200 p-6">
        <h2 className="text-base font-bold text-gray-900 mb-4">できること・できないこと</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-gray-100 p-4">
            <p className="text-sm font-bold text-gray-900 mb-2">できること</p>
            <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>出生・婚姻・死亡の記録の認証謄本を請求する</span></li>
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>古い記録について、登録簿の捜索を役場に依頼する</span></li>
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>記録が存在しない場合に、その旨の証明を書面で取得する</span></li>
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>原本をDHLでお送りする。必要な場合はDFA認証・大使館認証まで続けて手配する</span></li>
            </ul>
          </div>
          <div className="rounded-xl border border-gray-100 p-4">
            <p className="text-sm font-bold text-gray-900 mb-2">できないこと</p>
            <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
              <li className="flex items-start gap-2"><XCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" /><span>記録が存在すること、特定の書類が発行されることの保証</span></li>
              <li className="flex items-start gap-2"><XCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" /><span>記載内容の変更や訂正（訂正は別の法的手続きです）</span></li>
              <li className="flex items-start gap-2"><XCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" /><span>大使館・領事館など提出先の判断の保証</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* 料金 */}
      <SectionDivider variant="beige">
        <h2 className="text-base font-bold text-gray-900 mb-4">料金</h2>
        <div className="overflow-hidden rounded-xl border border-gray-100 shadow-sm text-sm bg-white">
          {[
            { label: '通常のご依頼', value: '60,000円（税込）〜　1か所のLCRへ1回訪問し、登録済みの記録の写しを取得' },
            { label: '捜索・特別対応', value: '80,000円（税込）〜　下の条件に当てはまる場合' },
            { label: '役場の手数料', value: '料金に含みます' },
            { label: '日本宛てDHL国際送料', value: '別途6,000円' },
            { label: 'DFA認証・アポスティーユ・大使館認証', value: '必要な場合に別途お見積もり' },
          ].map((row, i) => (
            <div key={row.label} className={`grid grid-cols-[1fr_1.4fr] border-b border-gray-100 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/60'}`}>
              <div className="px-4 py-3 text-gray-700 font-medium">{row.label}</div>
              <div className="px-4 py-3 text-gray-700">{row.value}</div>
            </div>
          ))}
        </div>
        <p className="text-sm font-bold text-gray-900 mt-5 mb-2">次のいずれかに当てはまる場合は80,000円からになります</p>
        <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>古い登録簿の捜索、または記録が存在しないことの証明が必要</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>2回以上の訪問が見込まれる</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>離島、または市街地から遠い町</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>提出期限が迫っている</span></li>
        </ul>
        <p className="text-xs text-gray-500 mt-3">
          料金は訪問と請求の作業に対するものです。記録が見つからなかった場合も返金はできません。お支払いの条件は、書面のお見積もりに記載します。
        </p>
      </SectionDivider>

      {/* ご用意いただくもの */}
      <section className="mb-10 rounded-2xl bg-white border border-gray-200 p-6">
        <h2 className="text-base font-bold text-gray-900 mb-3">ご用意いただくもの</h2>
        <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>記録上の氏名、出来事の年月日と場所、ご両親の氏名</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>記録のご本人の有効な身分証明書の写し。親や親族の記録を請求する場合は、請求する方の身分証明書と続柄を示す書類</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>署名済みの委任状（書式は当社からお送りします）</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>お手元にあるPSAの写し、またはPSAの「記録なし」の証明</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>大使館・領事館など提出先からの書面の指示</span></li>
        </ul>
      </section>

      <CtaBox
        title="登録地の市・町の名前と、提出先から求められた内容をお知らせください"
        description="その役場に対応できるか、役場が何を求めるか、料金はいくらかを、お支払いの前に確認してお伝えします。"
        buttonText="無料で相談する"
        href="#contact"
        variant="primary"
      />

      <SectionDivider variant="blue">
        <StepList
          heading="ご依頼の流れ"
          variant="visual"
          steps={[
            { title: 'ご相談', description: '登録地、必要な記録、提出先からの指示をお知らせください。' },
            { title: 'お見積もりと訪問予定日', description: '料金と、代理人が窓口へ行く予定日をお伝えします。' },
            { title: '委任状', description: '当社からお送りする委任状に署名し、身分証明書の写しと一緒にご返送ください。' },
            { title: '窓口で請求', description: '代理人が請求を出し、手数料を支払い、書類を受け取ります。' },
            { title: 'お届け', description: '先にスキャンをお送りし、原本をDHLで発送します。認証が必要な場合はそのまま続けます。' },
          ]}
        />
      </SectionDivider>

      <FaqSection
        items={FAQ_ITEMS}
        ctaTitle="状況をお知らせいただければ、次の一歩をご案内します"
        ctaButton="お問い合わせフォームへ"
      />

      <RelatedLinks links={[
        { path: '/ja/psa-late-registration/', label: 'PSA出生証明書の遅延登録' },
        { path: '/ja/apostille/', label: 'DFAアポスティーユ・認証・VFS手続き' },
        { path: '/ja/ryokin/', label: '料金一覧' },
        { path: '/ja/psa-shussei-shomeisho/', label: 'PSA出生証明書の取得代行' },
      ]} />
    </PageLayout>
  );
}
