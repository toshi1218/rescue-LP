import React from 'react';
import PageLayout from '../components/PageLayout';
import HeroBanner from '../components/HeroBanner';
import FeatureList from '../components/FeatureList';
import CtaBox from '../components/CtaBox';
import StepList from '../components/StepList';
import FaqSection from '../components/FaqSection';
import SectionDivider from '../components/SectionDivider';
import IconCardGrid from '../components/IconCardGrid';
import ComparisonTable from '../components/ComparisonTable';
import RelatedArticles from '../components/RelatedArticles';
import PaymentTrust from '../components/PaymentTrust';
import { Fingerprint, AlertTriangle, Eye, MessageSquare, ShieldCheck, CheckCircle, XCircle, Clock, Globe, Users, FileText, Mail, Smartphone, PackageSearch } from 'lucide-react';
import { useMeta } from '../lib/useMeta';
import { SEO_YEAR } from '../lib/seoDate';

export default function NbiGuideJa() {
  useMeta(
    `フィリピンNBI Clearance（無犯罪証明書）取得代行【${SEO_YEAR}年】渡航不要・HIT対応`,
    'フィリピンNBIクリアランスの初回取得・更新をサポート。紙原本の郵送と、必要に応じたeGovPHのNBI e-Apostille申請に対応。',
  );
  return (
    <PageLayout
      breadcrumbs={[{ label: 'ホーム', href: '/ja/' }, { label: 'NBI Clearance（無犯罪証明書）申請サポート' }]}
      jsonLd={[{
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'フィリピンNBIクリアランス（無犯罪証明書）取得・更新サポート',
        description: '2014年以降に発行されたNBIクリアランスの取得歴があり、個人情報に変更がない更新案件を中心に対応。初回取得・氏名変更がある場合は在日フィリピン大使館等でのご本人対応が必要です。日本語でご相談いただけます。',
        url: 'https://ph-document.com/ja/nbi-clearance/',
        provider: {
          '@type': 'Organization',
          name: 'IGRS Inc.',
          url: 'https://ph-document.com/ja/',
        },
        areaServed: { '@type': 'Country', name: 'JP' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'JPY',
          price: '55000',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '55000',
            priceCurrency: 'JPY',
            description: '初回申請・Form No.5利用プラン55,000円（税込・必要な場合のDFA e-Apostille申請サポートを含む。紙原本の日本宛てDHL国際送料は別途5,000円）。更新・再発行PDF納品39,800円〜、原本郵送込み45,800円〜（対象案件のDFA e-Apostille申請サポートは+20,000円）',
          },
        },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: '自分が更新対象か分かりません',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'まずは、最後にNBIクリアランスを取った年と、その後に氏名などの変更があったかをお知らせください。更新として進めやすいかどうかを確認してご案内します。',
              },
            },
            {
              '@type': 'Question',
              name: '初めてNBIクリアランスを取るのですが、依頼できますか？',
              acceptedAnswer: {
                '@type': 'Answer',
                text: '初回は、ご本人が在日フィリピン大使館・総領事館などで指紋を採取し、Form No. 5の原本などをマニラのNBI本局へ提出します。当社は指紋採取後の初回取得を代行し、費用を着手前にご案内します。',
              },
            },
            {
              '@type': 'Question',
              name: '結婚して姓が変わりました。更新できますか？',
              acceptedAnswer: {
                '@type': 'Answer',
                text: '個人情報に変更がある場合は、更新ではなく新規・初回側の手順が必要になることがあります。まず状況を確認してご案内します。',
              },
            },
            {
              '@type': 'Question',
              name: 'どのくらいで届きますか？',
              acceptedAnswer: {
                '@type': 'Answer',
                text: '初回取得は、書類準備・国際配送を含めておおむね4〜6週間が目安です。NBIでの照合、eGovPHの本人認証、追加書類などで延びることがあります。',
              },
            },
          ],
        },
      ]}
    >
      <HeroBanner
        title="海外ビザ用NBIクリアランス"
        subtitle="初回申請・更新・紙原本の取得をサポート。アポスティーユが必要な方にはeGovPHの手続きもご案内します。"
        badges={['初回申請・更新', '紙原本の国際配送', '日本語対応']}
        ctaText="無料で相談する"
        ctaHref="#contact"
        lastUpdated="2026年11月11日"
      />

      <SectionDivider variant="beige">
        <h2 className="text-xl font-bold text-gray-900 mb-3">NBI取得とe-Apostilleの流れ</h2>
        <div className="space-y-3 text-sm leading-relaxed text-gray-700">
          <p><strong>初めての方</strong> — 初回は、ご本人が在日フィリピン大使館・総領事館などで指紋を採取し、Form No. 5の原本などをマニラのNBI本局へ提出します。当社は指紋採取後の初回取得を代行し、費用を着手前にご案内します。 <a href="https://nbi.gov.ph/mailed-clearance-abroad/" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">NBI公式の海外申請案内</a></p>
          <p><strong>取得歴がある方</strong> — 最後の取得年と氏名などの変更有無を確認し、更新で進められるかをご案内します。</p>
          <p><strong>アポスティーユが必要な方</strong> — 2026年10月23日以降、アポスティーユ条約が適用される提出先向けのNBI認証は、eGovPHアプリで取得したNBI eClearanceへのe-Apostille（電子認証）です。紙のNBIにDFA窓口でアポスティーユを付ける従来の方法は、この用途には使えません。 eGovPHでの申請可否を確認し、申請準備や入力・支払いをサポートします。アプリ上の本人認証はご本人に行っていただきます。外国籍の方は利用できる本人確認手段を個別に確認します。 <a href="https://www.apostille.gov.ph/documentary-requirements/" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">DFA公式の必要書類</a></p>
          <p><strong>カナダのワーキングホリデー</strong> — カナダ移民局（IRCC）は、フィリピンの警察証明として電子版NBIを受け付けていません。ワーキングホリデー（IEC）では、個別の通知に別の指定がない限り、紙で発行されたNBIを用意します。IRCCの通常案内にアポスティーユの指定はありません。 <a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/application/medical-police/police-certificates/how/philippines.html" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">IRCC公式案内</a></p>
        </div>
      </SectionDivider>

      <div className="max-w-2xl mx-auto px-4">
        <SectionDivider variant="beige">
          <h2 className="text-xl font-bold text-gray-900 mb-3">料金・期間の目安</h2>

          {/* プラン比較カード */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            {/* 初回申請 */}
            <div className="bg-white rounded-2xl border-2 border-secondary p-4 flex flex-col">
              <div className="text-xs font-bold text-white bg-secondary rounded-full px-3 py-0.5 self-start mb-3">初回申請・Form No.5利用</div>
              <p className="text-xs text-gray-500 mb-3 leading-relaxed">指紋採取済みの方。申請・支払い・NBI本局への提出と受け取りをサポート。</p>
              <div className="mt-auto">
                <div className="text-2xl font-bold text-secondary">55,000<span className="text-sm font-normal">円（税込）</span></div>
                <div className="text-xs text-gray-500 mt-0.5">必要な場合のDFA e-Apostille申請サポートを含むパッケージ。紙原本の日本宛てDHL国際送料は別途5,000円</div>
                <div className="text-sm text-gray-700 mt-1.5">初回取得から着手。取得のみの費用は事前にご案内。</div>
              </div>
            </div>

            {/* 更新・再発行 */}
            <div className="bg-white rounded-2xl border border-gray-200 p-4 flex flex-col">
              <div className="text-xs font-bold text-white bg-gray-500 rounded-full px-3 py-0.5 self-start mb-3">更新・再発行</div>
              <p className="text-xs text-gray-500 mb-3 leading-relaxed">2014年以降に取得歴があり、氏名等の変更がない方。指紋採取不要で進められるケース。</p>
              <div className="mt-auto">
                <div className="text-2xl font-bold text-gray-700">39,800<span className="text-sm font-normal">円（税込）〜</span></div>
                <div className="text-xs text-gray-500 mt-0.5">PDF納品プラン</div>
                <div className="text-sm text-gray-700 mt-1.5">原本を日本へ郵送 <span className="font-medium">+6,000円 → 45,800円</span></div>
              </div>
            </div>
          </div>

          {/* 最小プラン */}
          <div className="bg-gray-50 rounded-xl border border-gray-200 p-3 flex items-center justify-between text-sm mb-3">
            <div>
              <span className="font-medium text-gray-800">ポータル入力・支払いのみ</span>
              <span className="text-xs text-gray-500 ml-2">登録〜支払いだけ代行。書類の取得・配送は含まない。</span>
            </div>
            <span className="font-bold text-gray-700 whitespace-nowrap ml-3">19,800円</span>
          </div>

          <p className="text-xs text-gray-500 leading-relaxed">
            初回取得とe-Apostille申請は別の工程です。まず初回取得の作業範囲と費用をご案内し、認証が必要な場合は、取得記録と本人認証の条件を確認して次の工程へ進みます。「更新・再発行」「ポータル入力・支払いのみ」へのe-Apostille申請サポート追加は、対象案件で +20,000円です。HITや緊急対応の費用は事前にお見積もりします。
          </p>

          {/* 所要期間 */}
          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
              <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <span>所要期間の目安</span>
            </div>
            <p className="text-sm text-gray-700">初回取得はおおむね4〜6週間。指紋書類の配送、NBIでの照合、本人認証が必要な場合は日数が前後します。</p>
          </div>
        </SectionDivider>
      </div>

      {/* イントロ */}
      <div className="mb-8 space-y-3 text-sm text-gray-600 leading-relaxed">
        <p className="text-xs text-gray-500">
          NBI Clearanceは<a href="http://nbi.gov.ph" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">フィリピン国家捜査局（NBI公式サイト）</a>が発行する公的書類です。ご依頼前に条件（取得歴・氏名変更の有無）を確認し、進められる案件かどうかを先に整理したうえでご案内します。
        </p>
      </div>

      <CtaBox
        title="まずは無料相談"
        description="過去の取得の有無、提出先、用途、提出期限をお知らせください。取得方法と必要な認証を確認します。"
        buttonText="無料相談はこちら"
        href="#contact"
        variant="primary"
        trustNote="条件確認から対応。返信24時間以内"
      />

      {/* 自力申請で詰まるポイント → 当社が代行して可視化 */}
      <SectionDivider variant="beige">
        <h2 className="text-base font-bold text-gray-900 mb-2">自力申請で「見えない・詰まる」を、当社が代わりに進めます</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          日本から自分でNBIクリアランスを取ろうとすると、特に初めての方は次のような壁にぶつかりがちです。
        </p>
        <IconCardGrid
          columns={3}
          cards={[
            { icon: Mail, title: 'NBIから返信が来ない', description: '海外から問い合わせても返信がなく、進め方が分からないまま止まってしまう。', accent: 'red' },
            { icon: Smartphone, title: 'ポータル登録・支払いで詰まる', description: 'NBIオンライン登録やReference Number取得、フィリピン国内での支払いでつまずきやすい。', accent: 'gold' },
            { icon: PackageSearch, title: '送った後の状況が見えない', description: '書類を送った後、今どこにあるのか・処理されたのかが分からず不安になる。', accent: 'blue' },
          ]}
        />
        <div className="bg-white rounded-xl border border-gray-100 p-4 mt-2">
          <p className="text-sm text-gray-700 leading-relaxed">
            当社では、NBIからの返信を待つだけの状態にせず、フィリピン国内での申請・支払い・書類のやり取りを代行します。
            配送には<span className="font-medium text-gray-900">追跡可能な手段</span>を用い、申請・受理・発送など節目ごとに状況をご報告するので、
            「今どこまで進んでいるか」が見える状態で進められます。
          </p>
          <p className="text-xs text-gray-500 leading-relaxed mt-2">
            ※NBI内部の審査状況そのものをリアルタイムに確認することはできませんが、書類の発送・返送などの配送状況は追跡してご報告します。公式案内では、書類到着後の処理は最大5営業日とされています。これを大きく超える場合は、同名者照合（HIT）が発生している可能性があります。
          </p>
          <p className="text-xs text-gray-600 leading-relaxed mt-2 pt-2 border-t border-gray-100">
            <span className="font-medium text-gray-800">万一の備えについて：</span>返送中の郵送事故などで原本を紛失した場合でも、パスポートのコピーと委任状をお預かりしていれば、当社にて再取得（再発行）を手配できます。
          </p>
        </div>
        <div className="bg-secondary/5 rounded-xl border border-secondary/20 p-4 mt-3">
          <div className="flex items-start gap-2">
            <Fingerprint className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-gray-900 mb-1">日本の大使館で指紋採取（Form No.5）をお済ませの方へ</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                指紋採取はご本人が在日フィリピン大使館・総領事館で行う必要がありますが、
                その後の<span className="font-medium">オンライン申請・支払い・フィリピンでの手続き・書類の受け取り</span>までは当社で代行できます。
                「大使館までは行ったが、その先で止まっている」という方はご相談ください。
              </p>
            </div>
          </div>
        </div>
      </SectionDivider>

      {/* 初回取得：送付前の事前照合と、eGovPHだけでは完結しないケース */}
      <SectionDivider variant="beige">
        <h2 className="text-base font-bold text-gray-900 mb-2">初回取得は、NBI本局へ送る前に当社で書類を照合します</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          初回取得で時間を失う原因の多くは、NBI本局に書類を送った後で不備が見つかり、出し直しになることです。
          日本とフィリピンの間で書類が往復すると、その分だけ取得が遅れます。当社では、送付の前に次の点を確認します。
        </p>
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <span><span className="font-medium text-gray-900">氏名の一致：</span>指紋カード（Form No.5）と委任状の氏名表記が、パスポートと同じかどうか。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <span><span className="font-medium text-gray-900">署名の一致：</span>指紋カードと委任状の署名が、パスポートの署名と一致しているかどうか。AIによる照合と担当者の確認を併用します。</span>
            </li>
          </ul>
          <p className="text-sm text-gray-700 leading-relaxed mt-3">
            不一致が見つかった場合は、NBIへ送る前にお知らせし、書き直しをお願いします。
            確認が済んだ書類は、セブの当社拠点から当社が手配するルートでマニラのNBI本局に提出します。
          </p>
          <p className="text-xs text-gray-500 leading-relaxed mt-2">
            ※この確認は出し直しの可能性を下げるためのもので、NBIの審査結果や同名者照合（HIT）の有無を保証するものではありません。
          </p>
        </div>

        <h3 className="text-sm font-bold text-gray-900 mt-5 mb-2">eGovPHアプリだけでは完結しないケース</h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          2026年10月23日から、条約加盟国向けのNBIクリアランスは、eGovPHアプリで電子版とe-Apostilleを取得できるようになりました。
          提出先が電子版を受理し、更新として進められる方は、ご自身で完結できる場合があります。次のような場合は、フィリピン国内での対応が必要です。
        </p>
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
            <li className="flex items-start gap-2">
              <Fingerprint className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
              <span><span className="font-medium text-gray-900">初めて取得する方：</span>先にNBIへの指紋登録が必要で、海外からは指紋カード（Form No.5）をNBI本局へ提出します。</span>
            </li>
            <li className="flex items-start gap-2">
              <FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
              <span><span className="font-medium text-gray-900">紙の原本が必要な方：</span>eGovPHの受け取り方法は、NBI窓口での受け取りかフィリピン国内への配送で、海外の住所へ直接送る選択肢はありません（2026年12月時点・当社確認）。当社がフィリピン国内で受け取り、DHLで日本へ発送します。</span>
            </li>
            <li className="flex items-start gap-2">
              <Globe className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
              <span><span className="font-medium text-gray-900">条約非加盟国へ提出する方：</span>e-Apostilleではなく、紙の原本とDFAの認証が必要です。</span>
            </li>
            <li className="flex items-start gap-2">
              <Smartphone className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
              <span><span className="font-medium text-gray-900">登録・認証で止まった方：</span>海外の電話番号では、アプリの登録や認証が通らない場合があります。</span>
            </li>
          </ul>
        </div>
      </SectionDivider>

      {/* 当社でご案内しやすいケース（先出し） */}
      <SectionDivider variant="beige">
        <h2 className="text-base font-bold text-gray-900 mb-4">当社でご案内しやすいケース</h2>
        <IconCardGrid
          columns={2}
          cards={[
            { icon: CheckCircle, title: "2014年以降に取得歴がある", description: "2014年以降にNBIクリアランスを取得したことがある方", accent: 'green' },
            { icon: ShieldCheck, title: "個人情報に変更がない", description: "姓・名・生年月日などに変更がない方", accent: 'blue' },
            { icon: Globe, title: "日本から手続きしたい", description: "渡航せずに進めたい方", accent: 'teal' },
            { icon: FileText, title: "更新として進められる案件", description: "新しいFingerprint Card不要で進められる可能性が高い案件", accent: 'gold' },
          ]}
        />
        <p className="text-xs text-gray-500 border-t border-primary/10 pt-3 mt-4">
          在東京フィリピン大使館の案内でも、2014年以降の証明書で個人情報変更がなければ更新手続きが可能とされています。
        </p>
      </SectionDivider>

      {/* IGRSが大事にしていること */}
      <FeatureList
        heading="IGRSが大事にしていること"
        items={[
          {
            icon: <Eye className="w-4 h-4" />,
            title: '進捗が見える',
            description: '申請、受理、発送など、節目ごとに状況をご案内します。',
          },
          {
            icon: <ShieldCheck className="w-4 h-4" />,
            title: '条件を先に確認する',
            description: '更新で進められる案件か、本人対応が必要か、最初に確認してから進めます。',
          },
          {
            icon: <MessageSquare className="w-4 h-4" />,
            title: '日本語で相談しやすい',
            description: '「何を出せばいいか分からない」状態でも、順番に確認していけます。',
          },
        ]}
      />

      {/* 対応できないケース（後半に配置） */}
      <section className="mb-10 rounded-2xl border border-gray-200 bg-white p-6">
        <div className="flex items-start gap-3 mb-3">
          <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <h2 className="text-base font-bold text-gray-900">ご相談前にご確認ください</h2>
        </div>
        <p className="text-sm text-gray-600 mb-4">以下のケースは、在日フィリピン大使館・総領事館でのご本人対応（指紋採取等）が必要です。なお、大使館での指紋採取がお済みの場合は、その後の手続きを当社で代行できます。まずはご相談ください。</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            '過去に一度もNBIクリアランスを取得したことがない',
            '最後の取得が2013年以前',
            '結婚等により姓・個人情報に変更がある',
          ].map((item, i) => (
            <div key={i} className="rounded-xl bg-gray-50 border border-gray-200 p-3 flex items-start gap-2">
              <XCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-700">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <ComparisonTable
        heading="更新案件 vs 新規取得"
        rows={[
          { item: "IGRSで対応可能", self: "新規・氏名変更", agency: "更新案件（2014年以降）" },
          { item: "本人の指紋登録", self: "大使館へ本人訪問", agency: "不要（更新の場合）" },
          { item: "日本語サポート", self: "英語のみ", agency: true },
          { item: "進捗報告", self: "—", agency: true },
        ]}
      />

      {/* ご注意ください */}
      <SectionDivider variant="blue">
        <h2 className="text-base font-bold text-gray-900 mb-4">ご注意ください</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { title: '初回取得は本人対応が必要', note: '大使館でFingerprint Card Form No. 5の作成と指紋対応が必要です。' },
            { title: '氏名変更は新規扱いに', note: '2014年以降の取得歴があっても、個人情報変更があると新規手順が必要になります。' },
            { title: '所要日数は前後する', note: '海外からの申請はNBI Main Office処理のため、現地到着・発送状況にも左右されます。' },
          ].map((item, i) => (
            <div key={i} className="rounded-xl bg-amber-50 border border-amber-200 p-4">
              <p className="text-sm font-bold text-amber-900 mb-1">{item.title}</p>
              <p className="text-xs text-amber-800 leading-relaxed">{item.note}</p>
            </div>
          ))}
        </div>
      </SectionDivider>

      {/* ご依頼時にお願いしていること */}
      <section className="mb-10 rounded-2xl bg-white border border-gray-200 p-6">
        <h2 className="text-base font-bold text-gray-900 mb-2">ご依頼時にお願いしていること</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          当社では、「完全に何もしなくてよい」といった表現はしていません。適法に進めるため、次のご協力をお願いしています。
        </p>
        <ol className="space-y-4">
          {[
            {
              title: 'authorization letterへのご署名',
              desc: '当社で作成した委任状データをお送りします。内容をご確認のうえ、ご署名をお願いします。',
            },
            {
              title: '身分証明書のコピー提出',
              desc: 'ご本人確認のため、有効な身分証明書のコピーをご提出いただきます。',
            },
            {
              title: '案件によっては追加確認',
              desc: '更新条件に合うかどうかを確認するため、過去のNBIクリアランス情報などをお伺いすることがあります。',
            },
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary text-white font-bold text-xs flex items-center justify-center mt-0.5">{i + 1}</span>
              <div>
                <p className="text-sm font-bold text-gray-800 mb-0.5">{item.title}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <StepList
        variant="visual"
        heading="ご依頼の流れ"
        steps={[
          { title: '無料相談', description: 'まずは、過去の取得年と、氏名変更の有無をお知らせください。更新として進めやすい案件かどうかを確認します。' },
          { title: 'お見積もり', description: '内容を確認し、費用と進め方をご案内します。' },
          { title: '着手金のお支払い', description: '代金総額の50%をご入金いただいた後、手続きを開始します。' },
          { title: '書類取得後のご確認', description: '取得できた段階で、書類の写しをお送りします。内容をご確認ください。' },
          { title: '残金のお支払い', description: '写しをご確認いただいた後、残りの50%をお支払いいただきます。' },
          { title: '原本の発送', description: '残金の着金確認後、原本を発送します。' },
        ]}
      />

      <PaymentTrust />

      <FaqSection
        items={[
          { q: '自分が更新対象か分かりません', a: 'まずは、最後にNBIクリアランスを取った年と、その後に氏名などの変更があったかをお知らせください。更新として進めやすいかどうかを確認してご案内します。' },
          { q: '初めてNBIクリアランスを取るのですが、依頼できますか？', a: '初回は、ご本人が在日フィリピン大使館・総領事館などで指紋を採取し、Form No. 5の原本などをマニラのNBI本局へ提出します。当社は指紋採取後の初回取得を代行し、費用を着手前にご案内します。' },
          { q: '結婚して姓が変わりました。更新できますか？', a: '個人情報に変更がある場合は、更新ではなく新規・初回側の手順が必要になることがあります。この場合も、まず状況を確認してご案内します。' },
          { q: 'どのくらいで届きますか？', a: '初回取得は、書類準備・国際配送を含めておおむね4〜6週間が目安です。NBIでの照合、eGovPHの本人認証、追加書類などで延びることがあります。' },
        ]}
        ctaTitle="まずは状況をお聞かせください"
        ctaButton="無料相談フォームへ"
      />
      <RelatedArticles
        items={[
          { href: '/ja/nbi-clearance-overseas/', title: '海外在住のNBI取得', description: 'フィリピンに戻らずに取得したい方はこちら。' },
          { href: '/ja/nbi-hit/', title: 'NBI HIT対応', description: '照会が入ったときの考え方を整理します。' },
          { href: '/ja/nbi-koyukigen/', title: 'NBIの有効期限', description: '提出期限に合わせた取り方の目安が分かります。' },
          { href: '/ja/apostille-ryokin/', title: 'アポスティーユの料金・費用', description: 'NBI Clearanceにアポスティーユを付ける際の料金目安。' },
          { href: '/ja/apostille-shori-kikan/', title: 'アポスティーユの処理期間', description: '認証経路に応じた処理期間と、書類取得・配送を含む提出期限からの逆算を解説。' },
          { href: '/ja/kika-shinsei-guide/', title: '帰化申請の書類代行', description: '帰化申請でNBI Clearance・PSA出生証明書を法務局要件で揃えます。' },
          { href: '/ja/psa-crs-cebu-genchi-report/', title: 'PSA証明書の取得手順【セブ窓口】', description: 'セブ窓口での実際の取得フローをレポートしています。' },
          { href: '/ja/document-checklist-by-visa/', title: 'ビザ別書類チェックリスト', description: 'K-1や配偶者ビザで他に何が必要かを確認できます。' },
        ]}
      />
    </PageLayout>
  );
}
