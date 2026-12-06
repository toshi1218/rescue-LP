import React from 'react';
import PageLayout from '../components/PageLayout';
import HeroBanner from '../components/HeroBanner';
import StepList from '../components/StepList';
import CtaBox from '../components/CtaBox';
import { useMeta } from '../lib/useMeta';
import { SEO_TITLE_BADGE_JA } from '../lib/seoDate';

type Row = {
  name: string;
  desc?: string;
  price: string;
  dhl?: boolean;
  period?: string;
  note?: string;
  href?: string;
  id?: string;
};

function PriceList({ rows }: { rows: Row[] }) {
  return (
    <div className="divide-y divide-gray-100 rounded-2xl border border-gray-200 bg-white">
      {rows.map((r) => (
        <div key={r.name} id={r.id} className="scroll-mt-24 p-4 md:p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-base font-bold leading-snug text-secondary">
                {r.href ? (
                  <a href={r.href} className="underline decoration-gray-300 underline-offset-4 hover:decoration-secondary">{r.name}</a>
                ) : (
                  r.name
                )}
              </p>
              {r.desc && <p className="mt-1 text-sm leading-relaxed text-gray-600">{r.desc}</p>}
            </div>
            <div className="shrink-0 text-right">
              <p className="whitespace-nowrap text-xl font-extrabold leading-none text-primary">{r.price}</p>
              {r.dhl && <p className="mt-1 whitespace-nowrap text-xs text-gray-500">＋DHL送料</p>}
            </div>
          </div>
          {(r.period || r.note) && (
            <p className="mt-2 text-sm text-gray-500">
              {r.period && <>納期の目安：{r.period}</>}
              {r.period && r.note && <>　</>}
              {r.note}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

function Group({ id, title, lead, children }: { id: string; title: string; lead?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className="mb-10 scroll-mt-24">
      <h2 className="text-xl font-bold text-secondary">{title}</h2>
      {lead && <div className="mb-4 mt-2 text-sm leading-relaxed text-gray-600">{lead}</div>}
      {!lead && <div className="mb-4" />}
      {children}
    </section>
  );
}

function More({ summary, children }: { summary: string; children: React.ReactNode }) {
  return (
    <details className="mt-3 rounded-xl border border-gray-100 bg-gray-50/60 px-4 py-3">
      <summary className="cursor-pointer text-sm font-bold text-secondary">{summary}</summary>
      <div className="mt-3 space-y-2 text-sm leading-relaxed text-gray-600">{children}</div>
    </details>
  );
}

const JUMP = [
  ['#psa', 'PSA証明書（出生・婚姻・CENOMAR）'],
  ['#set', 'セットプラン（結婚・ビザ・帰化）'],
  ['#nbi', 'NBIクリアランス'],
  ['#lto', '外免切替（LTO）'],
  ['#apostille', 'アポスティーユのみ'],
  ['#online', 'オンライン申請・支払い代行'],
  ['#support', 'その他のサポート'],
];

export default function PricingJa() {
  useMeta(
    `料金一覧${SEO_TITLE_BADGE_JA}｜フィリピン書類取得代行`,
    'CENOMAR・PSA・NBI・DFAアポスティーユの代行料金一覧。PSA取得・アポスティーユのサービス料金を掲載。紙の書類のDHL国際送料は別途お見積もりします。無料見積もり受付中。',
  );
  return (
    <PageLayout
      breadcrumbs={[{ label: 'ホーム', href: '/ja/' }, { label: '料金案内' }]}
      jsonLd={[{
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'フィリピン書類取得代行',
        description: 'PSA・NBI・LTO等のフィリピン書類取得代行サービス。クレジットカードまたは銀行振込にて、着手金50%・書類写し確認後残金50%の2段階決済。',
        url: 'https://ph-document.com/ja/ryokin/',
        provider: {
          '@type': 'Organization',
          name: 'IGRS Inc.',
          url: 'https://ph-document.com/ja/',
        },
        areaServed: { '@type': 'Country', name: 'JP' },
      }]}
    >
      <HeroBanner
        title="料金"
        subtitle="PSA証明書（出生・婚姻・CENOMAR）は1通 電子版のみ¥30,000、e-Apostille付き電子版¥40,000、紙原本¥40,000、フルセット¥60,000。NBI初回取得・外免切替（LTO）は¥60,000。紙の書類のDHL国際送料は別途（日本宛て¥6,000）です。"
        badges={['オンライン申請代行から対応', '無料お見積もり', '追加費用の後出しなし']}
        ctaText="無料でお見積もり"
        ctaHref="#contact"
        ctaService="料金のお見積もり"
        lastUpdated="2026年12月6日"
      />

      {/* 料金改定・共通の決まり */}
      <div className="mb-8 rounded-2xl border border-amber-300 bg-amber-50/70 p-5 md:p-6">
        <h2 className="mb-3 text-lg font-bold text-secondary">料金改定のお知らせ</h2>
        <ul className="space-y-2 text-[15px] leading-relaxed text-gray-800">
          <li>・このページの料金は、<strong>2026年12月18日のお申込みから</strong>適用します。12月17日までのお申込みは、ご案内済みのお見積もり額を適用します。</li>
          <li>・紙の書類を送る<strong>DHL国際送料は、すべてのプランで別途</strong>です。日本宛ては6,000円、日本以外は送付先の国ごとにお見積もりします。電子版（PDF納品）には送料はかかりません。</li>
          <li>・表示価格はすべて税込です。</li>
        </ul>
      </div>

      {/* 目次 */}
      <nav aria-label="料金の項目" className="mb-10">
        <p className="mb-3 text-sm font-bold text-secondary">探している書類を選んでください</p>
        <div className="flex flex-wrap gap-2">
          {JUMP.map(([href, label]) => (
            <a key={href} href={href} className="rounded-full border border-secondary/20 bg-white px-4 py-2 text-sm font-bold text-secondary hover:border-secondary/50">
              {label}
            </a>
          ))}
        </div>
      </nav>

      <Group
        id="psa"
        title="PSA証明書（出生証明書・婚姻証明書・CENOMAR）"
        lead={<p>3種類とも同じ料金です。1通あたりの料金で、提出先が受け付ける形式に合わせて選べます。</p>}
      >
        <PriceList
          rows={[
            { name: '電子版のみ（e-Certificate）', desc: 'PDFで納品します。送料はかかりません。', price: '¥30,000', period: '約1週間' },
            { name: '電子版＋DFA e-Apostille', desc: 'どちらもPDFで納品します。送料はかかりません。', price: '¥40,000', period: '約1週間' },
            { name: '紙原本のみ（SECPA・認証なし）', desc: '紙の原本をDHLでお送りします。', price: '¥40,000', dhl: true, period: '約3〜4週間' },
            { name: 'フルセット（電子版＋e-Apostille＋紙原本）', desc: '電子版とe-ApostilleはPDFで、紙の原本はDHLでお送りします。', price: '¥60,000', dhl: true, period: '約3〜4週間' },
          ]}
        />
        <p className="mt-3 text-sm text-gray-600">
          書類ごとの説明：
          <a href="/ja/psa-shussei-cost/" className="font-bold text-secondary underline underline-offset-2">出生証明書</a>・
          <a href="/ja/psa-kekkon-shomeisho/" className="font-bold text-secondary underline underline-offset-2">婚姻証明書</a>・
          <a href="/ja/cenomar/" className="font-bold text-secondary underline underline-offset-2">CENOMAR</a>・
          <a href="/ja/psa-input-support/" className="font-bold text-secondary underline underline-offset-2">電子版の申請代行</a>
        </p>
        <More summary="電子版で足りるか、紙原本まで必要か">
          <p>フィリピン書類は、提出先によってe-Certificate・e-Apostille（電子）で足りる場合と、PSA紙原本の取得・国際発送まで必要な場合があります。</p>
          <p><strong>PSA民事書類（出生・婚姻・CENOMAR等）のDFA認証はe-Apostille（電子）が原則</strong>です。NBIは2026年10月23日以降、アポスティーユ条約が適用される提出先向けにはeGovPHのNBI eClearanceにe-Apostilleが発行されます。LTO・PRCなどは書類と提出先ごとに確認します。</p>
          <p>IGRSでは、提出先の要件に合わせて、電子で完結する方法と、紙原本の取得・発送を含む方法を分けてご案内します。不要な取得や発送を前提にせず、必要な範囲でお見積もりします。</p>
          <p>提出先には「e-Certificate・e-Apostilleで受理されますか？PSAの紙原本も必要ですか？」と確認すると、必要なプランを絞り込めます。ご自身での確認が難しい場合は、下の<a href="#support" className="font-bold text-secondary underline underline-offset-2">行政・領事手続きサポート</a>として確認事項の整理や問い合わせも承ります。</p>
        </More>
      </Group>

      <Group
        id="set"
        title="セットプラン（国際結婚・配偶者ビザ・帰化）"
        lead={<p>手続きに必要な書類をまとめて取得します。</p>}
      >
        <PriceList
          rows={[
            { name: '国際結婚準備パック', href: '/ja/kokusai-kekkon-guide/', desc: '出生証明書・CENOMAR 各1通（電子版・e-Apostille・紙原本）', price: '¥80,000', dhl: true, period: '約3〜4週間' },
            { name: '国際結婚準備パック（電子版）', href: '/ja/psa-ecertificate-nihon/', desc: '出生証明書・CENOMAR 各1通（電子版＋e-Apostille）。PDFで納品し、紙原本の発送はありません。', price: '¥65,000', period: '約1週間' },
            { name: '配偶者ビザ準備書類パック', href: '/ja/haigusha-visa-shorui/', desc: '出生証明書・婚姻証明書 各1通（電子版・e-Apostille・紙原本）', price: '¥80,000', dhl: true, period: '約3〜4週間' },
            { name: '帰化申請書類パック', href: '/ja/kika-shinsei-guide/', desc: '3〜5通（PSA出生証明書、PSA婚姻証明書またはCENOMAR、NBIクリアランスなど）＋DFAアポスティーユ', price: '¥132,500〜', dhl: true, period: '約6〜10週間' },
          ]}
        />
      </Group>

      <Group id="nbi" title="NBIクリアランス（無犯罪証明書）">
        <PriceList
          rows={[
            { name: '初回取得＋DFA認証', href: '/ja/nbi-clearance/', desc: 'はじめて取得する方。NBI本局への申請・取得、必要な場合のeGovPH・e-Apostille申請サポート、紙原本の発送まで。', price: '¥60,000', dhl: true, period: '約4〜6週間', note: '着手金30,000円＋残金30,000円' },
            { name: 'アポスティーユ代行', href: '/ja/nbi-clearance/', desc: 'NBIの取得歴がある方。eGovPHのNBI eClearance・DFA e-Apostilleの申請をサポートします。', price: '¥39,000〜', dhl: true, period: '約4〜6週間' },
          ]}
        />
      </Group>

      <Group id="lto" title="外免切替（LTO書類）">
        <PriceList
          rows={[
            { name: '外免切替用のLTO書類一式', href: '/ja/gaimen-kirikae-guide/', desc: 'Certification・License History＋DFAアポスティーユ', price: '¥60,000', dhl: true, period: '約4〜6週間', note: '着手金30,000円＋残金30,000円' },
            { name: 'LTOの免許記録確認', href: '/ja/lto-menkyo-kiroku-kakunin/', desc: 'お持ちの免許がLTOに記録されているかを現地で照会し、書面で報告します。', price: '¥40,000', period: '約1〜2週間' },
          ]}
        />
        <p className="mt-3 text-sm text-gray-600">記録の不一致、Official Receiptの探索・再発行、追加書類が必要な場合は、着手前に別途お見積もりします。</p>
      </Group>

      <Group id="apostille" title="DFAアポスティーユのみ（書類をお持ちの方）">
        <PriceList
          rows={[
            { name: 'DFAアポスティーユ（書類持込み）', desc: 'フィリピン国内で取得済みの書類や、以前取得した書類に後から認証が必要になった方向け。書類の種類と提出先を確認してから、適用される認証と発送をご案内します。NBIは提出先に応じてeGovPHの対象可否を確認します。', price: '¥39,000〜', dhl: true, period: '約4〜6週間' },
          ]}
        />
      </Group>

      <CtaBox
        title="まずは無料でお見積もり"
        description="書類の種類・部数・認証の有無・発送先をお知らせください。見通しのある料金をご案内します。"
        buttonText="無料でお見積もりを依頼する"
        href="#contact"
        variant="primary"
        trustNote="追加費用が出る場合は事前にご相談します"
      />

      <Group
        id="online"
        title="DFA e-Apostille オンライン申請・支払い代行"
        lead={<p>海外発行のカードがLinkBizで使えず支払いが完了しない場合に、フィリピン国内での支払いを代行します。オンライン申請の入力からまとめてお任せいただくこともできます。</p>}
      >
        <PriceList
          rows={[
            { name: 'DFA／LinkBiz支払い代行', desc: 'DFAへの申請を済ませた方向け。支払い参照番号を確認し、フィリピン国内での支払い、確認可能な支払い状況の確認、完了画面の共有まで対応します。支払い完了保証付き。', price: '¥16,500', note: 'DFA／LinkBizの実費は別途' },
            { name: 'オンライン申請入力＋支払い代行', desc: 'お預かりした情報をもとにDFAオンライン申請を入力・送信し、フィリピン国内での支払いと完了確認までまとめて対応します。申請送信・支払い完了保証付き。', price: '¥27,500', note: 'DFA／LinkBizの実費は別途' },
          ]}
        />
        <p className="mt-3 text-xs leading-relaxed text-gray-500">
          正確で不足のない情報と有効期限内の参照番号を受領した後、合意した申請送信または国内支払いを完了できなかった場合は、該当する代行手数料を全額返金します。DFA／LinkBizその他の第三者費用は返金対象外です。DFAによる審査・却下・承認・発行・処理期間は保証対象ではありません。
        </p>
      </Group>

      <Group id="support" title="その他のサポート">
        <PriceList
          rows={[
            { name: '行政・領事手続きの確認・問い合わせサポート', desc: '大使館・領事館・PSA・DFAなどへの英語での問い合わせ、必要書類や手続き順序の確認、提出先に確認すべきポイントの整理をサポートします。', price: '¥33,000', note: '書類取得サービスへの追加・1案件' },
            { name: '難しい案件の取得可否調査', desc: '通常の申請方法では対応可否を判断できない案件について、PSA・DFA・大使館などへの確認を行い、取得可能性と合法的な手続きルートを調査します。', price: '¥55,000〜', period: '約2〜3週間', note: '前払い' },
            { id: 'psa-lcr-endorsement', name: '不鮮明なPSA訂正書類の再発行サポート', desc: '訂正手続きが済んでいても、PSA側の書類が不鮮明で訂正後の証明書を取得できない場合に、登録地の地方民事登録局（LCR）と調整して再取得まで支援します。', price: '¥80,000〜', period: '約2〜3か月' },
            { name: 'LCR書類の現地取得', href: '/ja/lcr-shorui-shutoku/', desc: '市役所・町役場の写しだけが必要な場合。', price: '¥60,000〜' },
          ]}
        />
        <More summary="各サポートの内容と条件">
          <p className="font-bold text-secondary">行政・領事手続きの確認・問い合わせサポート</p>
          <p>・関係機関への英語問い合わせ・回答内容の整理<br />・必要書類、手続き順序、確認事項の整理<br />・提出先ごとの運用確認に必要な質問事項の作成・フォロー</p>
          <p>※本人出頭・本人署名・本人確認など、ご本人にしかできない行為は代行できません。公的機関の判断・回答内容・処理期間を保証するサービスではありません。複雑案件や調査量が多い案件は別途お見積もりします。</p>
          <p className="pt-2 font-bold text-secondary">難しい案件の取得可否調査</p>
          <p>・取得を妨げている条件と必要資料の確認<br />・代理申請の要件、代替記録、別ルートの調査<br />・主要段階の進捗報告と最終書面報告</p>
          <p>※調査は書類の取得を保証するものではありません。書類取得費、公的機関の手数料、弁護士等の専門家費用、その他の第三者費用は含まれません。追加費用が必要な場合は、着手前に内容と金額をご案内し、承認をいただいてから進めます。</p>
          <p className="pt-2 font-bold text-secondary">不鮮明なPSA訂正書類の再発行サポート</p>
          <p>必要に応じて登録地の地方民事登録局（LCR）への現地訪問を手配し、原本に基づく鮮明な認証謄本を取得します。LCRからPSAへの正式送付（Endorsement）が必要な場合は、LCRと調整し、PSAへの反映確認から訂正後の証明書の再取得まで支援します。登録地と書類の状況を確認し、対応範囲・費用・納期をお見積もりします。</p>
          <p><a href="https://psa.gov.ph/civilregistration/problems-and-solutions/blurred" target="_blank" rel="noopener noreferrer" className="underline">PSA公式案内（不鮮明な記録）</a></p>
        </More>
      </Group>

      {/* 2段階決済 */}
      <StepList
        heading="2段階決済の流れ"
        steps={[
          {
            title: '無料お見積もり',
            description: '必要書類とご希望内容を確認し、無料でお見積もりをお出しします。',
          },
          {
            title: '着手金50%のお支払い',
            description: 'クレジットカード（Stripe）または銀行振込でお支払いいただきます。入金確認後に手続きを開始します。',
          },
          {
            title: '書類写しのご確認',
            description: '書類取得が完了した段階で、写し（写真またはPDF）をご確認いただきます。',
          },
          {
            title: '残金50%のお支払い・発送',
            description: '書類写しご確認後、残額50%をクレジットカードまたは銀行振込でお支払いいただきます。入金確認後に原本を発送します。',
          },
        ]}
      />

      <div className="mb-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="mb-2 text-sm font-bold text-secondary">お支払い方法</p>
          <p className="text-sm text-gray-600">クレジットカード（Visa・Mastercard・Amex・Apple Pay・Google Pay）または銀行振込</p>
          <p className="mt-1 text-xs text-gray-500">いずれも着手金50%・書類写し確認後に残金50%の2回払い</p>
        </div>
        <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
          <p className="mb-2 text-sm font-bold text-secondary">キャンセル・返金</p>
          <ul className="space-y-1">
            <li className="text-sm text-gray-600">・着手前：全額返金</li>
            <li className="text-sm text-gray-600">・着手後・書類未取得：実費を除いて返金</li>
            <li className="text-sm text-gray-600">・書類取得後・写し送付前：実費＋作業費を除いて返金</li>
            <li className="text-sm text-gray-600">・DHL発送後：返金不可</li>
          </ul>
        </div>
      </div>

      <div className="mb-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-5">
          <p className="mb-2 text-sm font-bold text-secondary">料金が変わる主な要因</p>
          <ul className="space-y-1 text-sm text-gray-600">
            <li>・必要書類の数</li>
            <li>・アポスティーユの有無</li>
            <li>・特急対応の有無（緊急・急ぎの場合は追加料金をいただくことがあります）</li>
            <li>・記載内容の不一致や補足確認の有無</li>
            <li>・定型案件か個別案件か</li>
          </ul>
        </div>
        <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-5">
          <p className="mb-2 text-sm font-bold text-secondary">すべてのプランに含まれないもの</p>
          <ul className="space-y-1 text-sm text-gray-600">
            <li>・日本の役所、出入国在留管理庁への提出代行</li>
            <li>・行政書士、弁護士業務</li>
            <li>・法的代理やビザ申請代理</li>
            <li>・審査結果や許可の保証</li>
          </ul>
        </div>
      </div>

      <div className="mb-6 rounded-xl border border-gray-100 bg-gray-50/50 p-5">
        <p className="mb-2 text-sm font-bold text-secondary">必要な書類が分からない方へ</p>
        <p className="text-sm leading-relaxed text-gray-600">
          配偶者ビザ、帰化申請、国際結婚、外免切替、相続や各種届出などで必要になるフィリピン書類は、ケースによって異なります。IGRSは申請そのものの代理は行っていませんが、手続きに必要なフィリピン書類の取得をサポートしています。目的を添えてお問い合わせいただければ、必要な書類をご案内します。
        </p>
      </div>
    </PageLayout>
  );
}
