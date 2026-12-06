import React from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import RelatedLinks from '../components/RelatedLinks';
import RelatedArticles from '../components/RelatedArticles';
import HeroBanner from '../components/HeroBanner';
import CtaBox from '../components/CtaBox';
import StepList from '../components/StepList';
import SectionDivider from '../components/SectionDivider';
import IconCardGrid from '../components/IconCardGrid';
import ComparisonTable from '../components/ComparisonTable';
import SummaryBlock from '../components/SummaryBlock';
import { useMeta } from '../lib/useMeta';
import { SEO_YEAR } from '../lib/seoDate';
import FaqSection from '../components/FaqSection';
import { FileText, Calendar, Globe, Users, CheckCircle, AlertTriangle, Clock } from 'lucide-react';

export default function CenomarGuideJa() {
  useMeta(
    `CENOMAR（独身証明書）取得代行｜日本からの申請・費用【${SEO_YEAR}年】`,
    'CENOMAR（フィリピン独身証明書）の取得代行。日本から日本語で相談でき、電子版30,000円〜、フルセット60,000円（税込・DHL送料別）。提出先に応じてe-Apostille・紙原本の要否、有効期限、本人確認資料をご案内します。',
  );
  return (
    <PageLayout
      breadcrumbs={[{ label: 'ホーム', href: '/ja/' }, { label: 'CENOMAR（独身証明書）取得代行' }]}
      jsonLd={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'CENOMAR（独身証明書）取得代行',
          description: 'フィリピンのCENOMAR（独身証明書）を、必要書類の確認からPSAオンライン申請・DFA e-Apostille（電子認証）申請まで日本語で代行。国際結婚・配偶者ビザ・帰化申請に対応。',
          url: 'https://ph-document.com/ja/cenomar/',
          provider: {
            '@type': 'Organization',
            name: 'IGRS Inc.',
            url: 'https://ph-document.com/ja/',
          },
          areaServed: { '@type': 'Country', name: 'JP' },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'JPY',
            price: '60000',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '60000',
              priceCurrency: 'JPY',
              description: 'PSA CENOMAR e-Certificate・DFA e-Apostille・SECPA紙原本を含む税込料金（DHL国際送料別）',
            },
          },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'CENOMARとは何ですか？独身証明書と同じですか？',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'CENOMARはCertificate of No Marriage Recordの略で、フィリピン統計局（PSA）が発行する公的書類です。日本語では「独身証明書」に相当し、現在フィリピンに婚姻記録がないことを証明します。国際結婚の手続き、配偶者ビザ申請、帰化申請などで提出を求められることがあります。',
              },
            },
            {
              '@type': 'Question',
              name: 'CENOMARはどこで発行してもらえますか？',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'CENOMARはフィリピン統計局（PSA）が発行します。フィリピン国内では、PSAのオフィスまたはPSAHelplineのオンラインサービスから申請できます。日本国内にいる場合は、代理人や代行サービスを利用して取得するのが一般的です。',
              },
            },
            {
              '@type': 'Question',
              name: 'CENOMARの有効期限はありますか？',
              acceptedAnswer: {
                '@type': 'Answer',
                text: '提出先によって異なります。在東京フィリピン大使館の婚姻関連手続きでは、CENOMARは発行から6ヶ月以内と案内されています。手元の書類が今回の提出先で通るかは、提出先の要件を確認することが大切です。',
              },
            },
            {
              '@type': 'Question',
              name: 'DFA Apostille（アポスティーユ）は必要ですか？',
              acceptedAnswer: {
                '@type': 'Answer',
                text: '提出先によって必要かどうか変わります。日本の市区町村役場への提出では不要なことが多いですが、入管（出入国在留管理局）や外国の機関への提出では必要な場合があります。提出先の要件を確認したうえで判断することをおすすめします。',
              },
            },
            {
              '@type': 'Question',
              name: 'CENOMARの取得にはどのくらいかかりますか？',
              acceptedAnswer: {
                '@type': 'Answer',
                text: '電子版は約1週間、紙原本の国際発送が必要な場合は約3〜4週間が目安です。現地機関の状況によって前後することがあります。',
              },
            },
            {
              '@type': 'Question',
              name: '取得には何が必要ですか？',
              acceptedAnswer: {
                '@type': 'Answer',
                text: '案件に応じて本人確認資料や委任状等をお願いする場合があります。必要な書類はご相談内容を確認したうえでご案内します。',
              },
            },
            {
              '@type': 'Question',
              name: 'CENOMARと出生証明書（PSA Birth Certificate）は何が違いますか？',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'CENOMARは婚姻記録がないことを証明する書類です。出生証明書（PSA Birth Certificate）は生年月日・出生地・両親の情報を証明する書類です。手続きによっては両方必要になる場合があります。',
              },
            },
          ],
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['#faqsection-heading', "[id^='faqsec-panel-']"],
          },
        },
      ]}
    >
      <HeroBanner
        title="CENOMAR（独身証明書）取得代行"
        subtitle="日本にお住まいの方のCENOMAR取得を日本語でサポート。電子版30,000円〜、e-Apostille付き電子版40,000円、紙原本まで揃うフルセット60,000円（税込・DHL国際送料別）。用途と提出先に合うプランをご案内します。"
        badges={['日本から取得相談', '電子版・紙原本に対応', '日本語でご相談OK']}
        ctaText="CENOMARの取得を相談・見積もり"
        ctaHref="#contact"
        lastUpdated="2026年11月6日"
      />
      <SummaryBlock
        conclusion="CENOMARはPSAが発行する、婚姻記録がないことを示す書類です。日本からの取得依頼を受け付け、提出先に合う形式と必要資料を確認して手配します。"
        points={[
          '料金：電子版のみ30,000円／e-Apostille付き電子版40,000円／フルセット60,000円（税込・DHL国際送料別）',
          '納期：電子版は約1週間、紙原本のDHL配送は約3〜4週間',
          '必要資料：本人確認書類や委任状など。ご本人による対応が必要な内容も申請前に個別案内',
          '有効期限：提出先によって異なり、婚姻関連手続きでは発行6ヶ月以内が一般的',
        ]}
        ctaText="無料で相談する（24時間以内に返信）"
      />
      <div className="max-w-2xl mx-auto px-4 my-6">
        <div className="rounded-xl border-2 border-amber-400 bg-amber-50 p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-900 text-sm mb-2">【2026年3月16日以降】PSAのe-certificate移行について</p>
              <p className="text-sm text-amber-800 leading-relaxed mb-2">
                2026年3月16日より、PSAはデジタル証明書（e-certificate）とDFA電子アポスティーユ（e-Apostille）の発行に完全移行しました。
              </p>
              <p className="text-sm text-amber-800 leading-relaxed mb-2">
                <strong>日本の市区町村役場・法務局・出入国在留管理庁は、e-Apostilleのプリントアウトを原則として受け付けません。</strong>
                日本側にQRコードでオンライン検証する内部マニュアルが整備されておらず、「原本のコピー」として不受理になるリスクがあります。
              </p>
              <p className="text-sm text-amber-800 leading-relaxed">
                2026年3月以降、DFAの認証は<strong>e-Apostille（電子）のみ</strong>で、物理アポスティーユは発行されません。当社はPSAオンライン申請とDFA e-Apostille申請を日本語で代行し、提出先がe-Apostilleを受理するかの確認や、紙のPSA原本（SECPA）が必要な場合の進め方までご案内します。まずはご相談ください。
              </p>
            </div>
          </div>
        </div>
      </div>

      <article className="max-w-2xl mx-auto px-4">

        <SectionDivider variant="beige">
          <h2 className="text-xl font-bold text-gray-900 mb-3">
            CENOMARとは何か（独身証明書）
          </h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            CENOMARは <strong>Certificate of No Marriage Record</strong> の略称で、<a href="https://psa.gov.ph" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">フィリピン統計局（PSA公式サイト）</a>が発行する公的書類です。日本語では<strong>「独身証明書」</strong>に相当し、現在フィリピンに婚姻記録がないことを証明します。
          </p>
          <p className="text-gray-700 leading-relaxed mb-3">
            国際結婚の手続き・配偶者ビザ申請・帰化申請・フィリピンでの婚姻手続きなど、フィリピン人の婚姻状況を確認する必要がある場面で提出を求められることがあります。
          </p>
          <dl className="grid grid-cols-2 gap-3 mt-4 text-sm">
            <div className="bg-white rounded-lg border border-gray-100 p-3">
              <dt className="text-gray-500 text-xs mb-1">正式名称</dt>
              <dd className="font-medium text-gray-800">Certificate of No Marriage Record</dd>
            </div>
            <div className="bg-white rounded-lg border border-gray-100 p-3">
              <dt className="text-gray-500 text-xs mb-1">発行機関</dt>
              <dd className="font-medium text-gray-800">Philippine Statistics Authority（PSA）</dd>
            </div>
            <div className="bg-white rounded-lg border border-gray-100 p-3">
              <dt className="text-gray-500 text-xs mb-1">フルセット料金（税込）</dt>
              <dd className="font-medium text-gray-800">60,000円（DHL国際送料別）</dd>
              <dd className="text-gray-400 text-xs mt-1">電子版のみ30,000円／紙原本のみ（認証なし）40,000円</dd>
            </div>
            <div className="bg-white rounded-lg border border-gray-100 p-3">
              <dt className="text-gray-500 text-xs mb-1">所要期間の目安</dt>
              <dd className="font-medium text-gray-800">電子版：約1週間／紙原本：約3〜4週間</dd>
            </div>
          </dl>
          <div className="overflow-hidden rounded-xl border border-gray-100 shadow-sm text-sm mt-4">
            <div className="grid grid-cols-[2fr_1fr] bg-secondary text-white">
              <div className="px-4 py-3 font-bold">内容</div>
              <div className="px-4 py-3 font-bold text-center">料金（税込）</div>
            </div>
            {[
              { label: 'CENOMAR e-Certificateのみ（電子納品）', price: '30,000円' },
              { label: 'SECPA紙原本（認証なし）', price: '40,000円＋DHL送料' },
              { label: 'e-Certificate＋DFA e-Apostille（電子納品）', price: '40,000円' },
              { label: 'フルセット（電子版・e-Apostille・紙原本）', price: '60,000円＋DHL送料', bold: true },
            ].map((row, i) => (
              <div key={row.label} className={`grid grid-cols-[2fr_1fr] border-b border-gray-100 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/60'}`}>
                <div className={`px-4 py-3 text-gray-700 ${row.bold ? 'font-bold' : ''}`}>{row.label}</div>
                <div className={`px-4 py-3 text-center ${row.bold ? 'font-bold text-primary' : 'text-gray-600'}`}>{row.price}</div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-2">※正確な金額は無料相談後にご提示します。</p>
        </SectionDivider>

        <SectionDivider variant="white">
          <h2 className="text-xl font-bold text-gray-900 mb-3">
            CENOMARが必要になる主な場面
          </h2>
          <ul className="space-y-2 text-gray-700 text-sm">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
              <span><strong>国際結婚の手続き</strong>：日本の市区町村役場への婚姻届提出時、またはフィリピン大使館の手続き時</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
              <span><strong>配偶者ビザ（日本・米国・カナダ等）の申請</strong>：入管やビザ機関への提出書類として</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
              <span><strong>帰化申請</strong>：法務省への申請書類として</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
              <span><strong>フィリピンでの婚姻手続き</strong>：現地自治体（LCR）への提出</span>
            </li>
          </ul>
        </SectionDivider>

        <p className="text-gray-700 leading-relaxed mb-8">
          ただし、実際に困るのは「書類そのもの」より、提出先に合う状態で、必要な時期に間に合わせることです。古い書類を出して受け付けられなかったり、必要な追加手続きの確認が後回しになったりすると、取り直しや再発送が発生しやすくなります。
        </p>

        <SectionDivider variant="beige">
          <h2 className="text-xl font-bold text-gray-900 mb-3">
            CENOMARで先に知っておきたいこと
          </h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            CENOMARは「一度取ればずっと使える書類」ではありません。提出先によって、発行日の新しさを求められることがあります。たとえば、在東京フィリピン大使館の婚姻関連手続きでは、CENOMARは<strong>発行から6ヶ月以内</strong>と案内されています。つまり、手元にあるから安心ではなく、<strong>その書類が今回の提出先で通るか</strong>が大事です。
          </p>
          <p className="text-gray-700 leading-relaxed">
            また、必要に応じて <strong>DFA Apostille（アポスティーユ）</strong> が関わることがあります。フィリピンでは、いわゆる昔の「red ribbon」ではなく、現在は Apostille の制度で案内されています。
          </p>
        </SectionDivider>

        <SectionDivider variant="blue">
          <h2 className="text-xl font-bold text-gray-900 mb-3">
            IGRSのCENOMAR取得サポート
          </h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            当社では、単に「CENOMARを取る」だけではなく、どの書類が必要か、追加認証がいるか、どの順番で進めるかを整理したうえで手配します。
          </p>
          <p className="text-gray-700 leading-relaxed">
            特に、海外手続きで不安になりやすい<strong>進捗の見えにくさ</strong>を減らすため、申請、取得、発送準備などの節目ごとに状況をご案内します。「今どこまで進んでいるのか分からない」という状態をできるだけ避け、婚姻手続きやその後の予定を立てやすくするためのサポートです。
          </p>
        </SectionDivider>

        <section className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3">
            ご依頼時にお願いしていること
          </h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            当社は、「何もせず完全丸投げで終わります」といった誇大な案内はしていません。案件に応じて、<strong>本人確認資料や委任状等</strong>のご提出をお願いしています。
          </p>
          <p className="text-gray-700 leading-relaxed mb-3">
            これは、実際の公式導線でも、代理受領の設定に先立って本人確認書類の提出や liveness check が案内されているためです。誰でも自由に受け取れるわけではなく、本人確認を前提に進めるのが基本です。
          </p>
          <p className="text-gray-700 leading-relaxed">
            必要な資料は案件ごとに異なります。ご相談内容を確認したうえで、当社から必要書類をご案内します。
          </p>
        </section>

        <IconCardGrid
          heading="こんな方に向いています"
          columns={2}
          cards={[
            { icon: AlertTriangle, title: "手元のCENOMARが通るか不安", description: "有効期限と提出先の条件を先に確認します", accent: 'gold' },
            { icon: Calendar, title: "婚姻手続きの期限が迫っている", description: "必要時期から逆算したスケジュールで手配", accent: 'blue' },
            { icon: Globe, title: "現地に行かず代行してほしい", description: "フィリピンに行かずに日本から依頼できます", accent: 'teal' },
            { icon: Users, title: "家族に頼みにくい事情がある", description: "専門スタッフが代わりに対応します", accent: 'purple' },
          ]}
        />

        <ComparisonTable
          heading="自分で手配 vs IGRS代行"
          rows={[
            { item: "日本語でのやりとり", self: "英語が必要", agency: true },
            { item: "有効期限の事前確認", self: "自己調査が必要", agency: true },
            { item: "DFAアポスティーユ手配", self: false, agency: true },
            { item: "進捗レポート", self: "—", agency: true },
            { item: "追加書類の調整", self: false, agency: true },
          ]}
        />

      </article>

      <CtaBox
        title="まずは無料相談"
        description="ご自身のケースでCENOMARだけで足りるのか、DFA Apostilleまで必要なのか、今ある書類が使える可能性があるのかを確認したい方は、まずはご相談ください。内容を確認したうえで、必要な書類と進め方をご案内します。"
        buttonText="自分の用途を相談する"
        href="#contact"
        variant="primary"
        trustNote="着手金50%・書類写し確認後に残金50%"
      />

      <StepList
        variant="visual"
        heading="ご依頼から完了までの流れ"
        steps={[
          {
            title: '無料相談・お見積もり',
            description: '用途、希望部数、提出予定先、必要時期を確認し、お見積もりをご案内します。',
          },
          {
            title: '着手金50%のお支払い',
            description: '内容に問題がなければ、着手金をご入金いただき、手続きを開始します。',
          },
          {
            title: '必要書類のご案内とオンライン申請',
            description: '案件に応じて本人確認資料等をご案内し、PSA・DFA e-Apostilleのオンライン申請の入力・支払いを代行します。',
          },
          {
            title: '申請完了後、写しをご確認',
            description: '書類が発行された段階で、写し（PDF等）をご確認いただきます。',
          },
          {
            title: '残金50%のお支払い',
            description: '内容に問題がなければ、残額をご入金いただきます。',
          },
          {
            title: 'e-Apostille交付・完了',
            description: 'DFA e-Apostille（電子）を受領します。紙のPSA原本が必要な場合の受け取り方法もご案内します。',
          },
        ]}
      />

      <div className="max-w-2xl mx-auto px-4 mt-8">
        <FaqSection
          items={[
            {
              q: 'CENOMARとは何ですか？独身証明書と同じですか？',
              a: 'CENOMARはCertificate of No Marriage Recordの略で、フィリピン統計局（PSA）が発行する公的書類です。日本語では「独身証明書」に相当し、現在フィリピンに婚姻記録がないことを証明します。国際結婚の手続き、配偶者ビザ申請、帰化申請などで提出を求められることがあります。',
            },
            {
              q: 'CENOMARはどこで発行してもらえますか？',
              a: 'CENOMARはフィリピン統計局（PSA）が発行します。フィリピン国内では、PSAのオフィスまたはPSAHelplineのオンラインサービスから申請できます。日本国内にいる場合は、代理人や代行サービスを利用して取得するのが一般的です。',
            },
            {
              q: 'CENOMARの有効期限はありますか？',
              a: '提出先によって異なります。在東京フィリピン大使館の婚姻関連手続きでは、CENOMARは発行から6ヶ月以内と案内されています。手元の書類が今回の提出先で通るかは、提出先の要件を確認することが大切です。',
            },
            {
              q: 'DFA Apostille（アポスティーユ）は必要ですか？',
              a: '提出先によって必要かどうか変わります。日本の市区町村役場への提出では不要なことが多いですが、入管（出入国在留管理局）や外国の機関への提出では必要な場合があります。まずはご相談ください。',
            },
            {
              q: 'CENOMARの取得にはどのくらいかかりますか？',
              a: '電子版は約1週間、紙原本の国際発送が必要な場合は約3〜4週間が目安です。現地機関の状況によって前後することがあります。',
            },
            {
              q: 'CENOMARだけあれば手続きが進められますか？',
              a: '提出先によって異なります。CENOMARだけで足りる場合もありますが、出生証明書（PSA Birth Certificate）や婚姻証明書、DFAアポスティーユなどが追加で必要になる場合もあります。手続きの種類と提出先をお知らせいただければ、必要な書類を整理してご案内します。',
            },
            {
              q: 'CENOMARと出生証明書（PSA Birth Certificate）は何が違いますか？',
              a: 'CENOMARは婚姻記録がないことを証明する書類です。出生証明書（PSA Birth Certificate）は生年月日・出生地・両親の情報を証明する書類です。手続きによっては両方必要になる場合があります。',
            },
          ]}
          ctaTitle="CENOMARについてご不明な点はお気軽にご相談ください"
          ctaButton="無料で相談する"
        />
      </div>

      <RelatedLinks links={[
        { path: '/ja/kokusai-kekkon-guide/', label: '国際結婚の書類一括代行（CENOMAR・PSA・NBI）' },
        { path: '/ja/cenomar-apostille/', label: 'CENOMARのDFAアポスティーユ取得代行' },
        { path: '/ja/cenomar-koyukigen/', label: 'CENOMARの有効期限と取得タイミング' },
        { path: '/ja/haigusha-visa/', label: '配偶者ビザの書類代行' },
        { path: '/ja/kika-shinsei-guide/', label: '帰化申請の書類代行' },
      ]} />
      <RelatedArticles
        items={[
          { href: '/ja/cenomar-vs-marriage-certificate/', title: 'CENOMARと婚姻証明書の違い', description: 'K-1やCR-1で迷いやすい書類の違いを整理します。' },
          { href: '/ja/document-checklist-by-visa/', title: 'ビザ別書類チェックリスト', description: 'K-1、CR-1、日本向けに必要な書類をまとめて確認できます。' },
          { href: '/ja/psa-shussei-shomeisho/', title: 'PSA出生証明書取得代行', description: '婚姻関連以外の基本書類もあわせて確認できます。' },
          { href: '/ja/cenomar-apostille/', title: 'CENOMARのアポスティーユ', description: '提出先に合わせてアポスティーユが必要か確認できます。' },
          { href: '/ja/apostille-ryokin/', title: 'アポスティーユの料金・費用', description: 'Regular・Express別の料金とPSA・CENOMAR別の費用内訳を確認できます。' },
          { href: '/ja/apostille-shori-kikan/', title: 'アポスティーユの処理期間', description: '認証経路に応じた処理期間と、書類取得・配送を含む提出期限からの逆算を解説。' },
        ]}
      />
    </PageLayout>
  );
}
