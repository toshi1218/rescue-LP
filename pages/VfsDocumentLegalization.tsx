import type { ReactNode } from 'react';
import DocumentSupportLayout from '../components/DocumentSupportLayout';
import FaqSection from '../components/FaqSection';
import RelatedArticles from '../components/RelatedArticles';
import type { DocumentSupportLang } from '../lib/documentSupportPages';

function RoutePanel({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mb-12 border-t border-secondary/15 pt-7">
    <h2 className="mb-5 text-xl md:text-2xl font-bold text-secondary">{title}</h2>
    <div className="space-y-4 text-base leading-relaxed text-gray-700">{children}</div>
  </section>;
}

export default function VfsDocumentLegalization({ lang }: { lang: DocumentSupportLang }) {
  const ja = lang === 'ja';
  const faqs = ja ? [
    { q: 'VFSに拠点があれば、どの国の認証も頼めますか？', a: '拠点の存在だけでは判断できません。出発国・提出先国・拠点・書類の種類ごとに、公式ページでLegalizationまたはAttestationの受付があるか確認します。ビザ窓口だけの場合もあります。' },
    { q: '本人が行かずに依頼できますか？', a: '受付先が認める場合に限ります。ドイツ向けは署名済み委任状と本人IDコピーによる代理申請が案内されています。UAEのセンターでの代理提出・受領は近親者に限定されるため、IGRSのランナーが提出できるとは限りません。認められた配送方法や本人・親族による対応を事前確認します。' },
    { q: 'ビザ申請や生体認証も代行できますか？', a: 'このサービスは書類認証の手配です。ビザの発給・審査結果や、本人の指紋・顔写真などの生体認証を代理で実施することは約束しません。' },
    { q: '費用と納期、成功保証は？', a: '国・書類・部数・既存認証・提出方法・配送先を確認して個別見積します。書類取得、DFA、VFS、大使館、配送は別工程です。休館・追加確認・不備で延びることがあり、認証成功や提出先での受理は保証しません。' },
  ] : [
    { q: 'Does every VFS centre offer document legalization?', a: 'No. We check the official service for the country of submission, destination, centre and document type. A visa centre listing does not establish that legalization or attestation is available there.' },
    { q: 'Can I use a representative?', a: 'Only where permitted. Germany publishes a signed power-of-attorney and owner ID-copy route. UAE centre drop-off and collection by a representative are restricted to immediate blood relatives. We check an authorized courier option or the need for you or a qualifying relative to act; we do not assume an IGRS runner can submit.' },
    { q: 'Does this cover visa decisions or biometrics?', a: 'This service coordinates document authentication. We do not promise visa issuance or a favourable decision, and cannot provide another person’s fingerprints, facial capture or other personal biometrics.' },
    { q: 'What are the total price, timeline and guarantees?', a: 'We quote after reviewing the destination, documents, copies, existing authentication, submission route and delivery address. Retrieval, DFA, VFS, embassy review and delivery are separate stages. Closures, additional checks or deficiencies can cause delays. Successful authentication and acceptance by the receiving authority are not guaranteed.' },
  ];
  return <DocumentSupportLayout kind="vfs" lang={lang}>
    <header className="mb-10 grid gap-7 md:grid-cols-[minmax(0,1fr)_15rem] md:items-end">
      <div>
        <p className="mb-4 text-sm font-semibold tracking-wide text-secondary/70">{ja ? '国別の書類認証ルートを確認' : 'Find your document authentication route'}</p>
        <h1 className="text-3xl md:text-4xl font-bold leading-tight text-secondary text-balance">{ja ? 'VFS Globalでの書類認証・大使館認証代行' : 'VFS Global Document Legalization & Attestation Support'}</h1>
        <p className="mt-5 text-base leading-relaxed text-gray-700">{ja ? '提出先からVFSやMoFAを指定されても、国によって入口も代理申請の条件も異なります。まず必要な認証を選び、その条件に合わせて書類取得から国際配送まで手配します。' : 'A request to use VFS or MoFA does not identify one universal process. Start with the destination and required authentication; we then coordinate retrieval, permitted submission and onward delivery around that route.'}</p>
      </div>
      <aside className="border-l-4 border-primary bg-white p-5">
        <p className="mb-3 font-bold text-secondary">{ja ? '見積もり前に確認すること' : 'Before we quote'}</p>
        <ul className="space-y-2 text-base text-gray-700">
          <li>{ja ? '提出先の国と機関' : 'Destination and receiving office'}</li>
          <li>{ja ? '書類名と現在の認証' : 'Document and existing authentication'}</li>
          <li>{ja ? '必要期限と配送先' : 'Deadline and delivery destination'}</li>
        </ul>
        <a href={`/${lang}/contact/`} className="mt-5 inline-block font-bold text-secondary underline underline-offset-4">{ja ? '受付条件を相談する' : 'Ask about your route'}</a>
      </aside>
    </header>

    <nav className="mb-9 flex flex-wrap gap-x-6 gap-y-3 border-y border-secondary/10 py-4 text-base" aria-label={ja ? 'このページの案内' : 'On this page'}>
      <a className="underline underline-offset-4" href="#vfs-country-routes">{ja ? '国別比較' : 'Compare routes'}</a>
      <a className="underline underline-offset-4" href="#vfs-services">{ja ? 'サービスと必要書類' : 'Scope and documents'}</a>
      <a className="underline underline-offset-4" href="#vfs-quote">{ja ? '見積もり相談' : 'Request a quotation'}</a>
    </nav>

    <section id="vfs-country-routes" className="mb-9 scroll-mt-24">
      <h2 className="mb-4 text-2xl font-bold text-secondary">{ja ? '提出先によって、認証の入口が違います' : 'The destination changes the process'}</h2>
      <div className="overflow-x-auto rounded-xl border border-secondary/15 bg-white" role="region" aria-label={ja ? '国別認証ルート比較表' : 'Country authentication route comparison'} tabIndex={0}>
        <table className="w-full min-w-[36rem] text-left text-base leading-relaxed">
          <caption className="sr-only">{ja ? '国別の認証、事前準備、代理提出条件' : 'Authentication, preparation and representation by destination'}</caption>
          <thead className="bg-secondary text-white"><tr>{(ja ? ['提出先', '必要な認証ルート', '提出方法の注意'] : ['Destination', 'Authentication route', 'Submission condition']).map(label => <th key={label} scope="col" className="p-4 align-top font-semibold first:whitespace-nowrap">{label}</th>)}</tr></thead>
          <tbody className="divide-y divide-secondary/10">
            <tr><th scope="row" className="p-4 align-top whitespace-nowrap">{ja ? 'ドイツ' : 'Germany'}</th><td className="p-4 align-top">{ja ? 'PSA書類・紙DFA Authenticationの準備後、VFS経由で大使館Legalization' : 'PSA document and physical DFA Authentication, then VFS intake for Embassy legalization'}</td><td className="p-4 align-top">{ja ? '予約、署名済み委任状、本人IDの条件を確認' : 'Check appointment, signed authorization and owner ID requirements'}</td></tr>
            <tr><th scope="row" className="p-4 align-top whitespace-nowrap">UAE</th><td className="p-4 align-top">{ja ? 'DFA事前認証・UAE大使館・UAE MoFA Attestation' : 'Prior DFA authentication, UAE Embassy and UAE MoFA attestation'}</td><td className="p-4 align-top">{ja ? 'センターの代理提出・受領は近親者に限定' : 'In-centre proxy submission and collection limited to immediate blood relatives'}</td></tr>
            <tr><th scope="row" className="p-4 align-top whitespace-nowrap">{ja ? 'その他' : 'Other destinations'}</th><td className="p-4 align-top">{ja ? '国別の公式受付サービスから確認' : 'Confirm the official country service first'}</td><td className="p-4 align-top">{ja ? 'VFS拠点があるだけでは認証対応を確約しない' : 'A VFS centre listing alone does not establish authentication coverage'}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-base leading-relaxed text-gray-600">{ja ? 'この比較は認証ルートの選び方です。ビザ発給や、本人の指紋・顔写真の代理採取を含みません。' : 'This comparison helps select a document route. It does not include visa issuance or providing another person’s fingerprints or facial capture.'}</p>
    </section>
    <RoutePanel title={ja ? '国別の手配ルート' : 'Country-specific routes'}>
      <h3 className="font-bold text-secondary">{ja ? 'ドイツ：紙のDFA Authenticationが先' : 'Germany: physical DFA Authentication first'}</h3>
      <p>{ja ? 'PSA書類の取得 → 紙のDFA Authentication Certificate → 予約したVFS Globalへ提出 → ドイツ大使館Legalization → 受領・国際配送、という流れです。まず提出先にLegalizationが必要か確認します。電子書類・e-Apostilleは、この大使館認証には使用できません。PSA書類は紙のDFA認証を準備したBasic Legalizationで進め、Advancedサービスの対象とはしません。詳細は既存のドイツ向け案内をご覧ください。' : 'Retrieve the PSA document, obtain a physical DFA Authentication Certificate, submit at VFS Global by appointment, then proceed to German Embassy legalization and onward delivery. First confirm that the receiving authority requires legalization. Electronic documents and e-Apostilles cannot be legalized by the Embassy. PSA documents follow Basic Legalization after physical DFA authentication; the Advanced service does not apply to PSA documents. See our Germany guide for the detailed document checklist.'}</p>
      <h3 className="font-bold text-secondary">UAE: MoFA Attestation</h3>
      <p>{ja ? 'VFSの公式案内では、フィリピンDFAによる事前認証 → UAE大使館の認証 → UAE MoFAの認証が示されています。書類区分と既存認証を確認し、MoFA申請とVFSの受付・配送条件に沿って手配します。センターでの代理提出・受領は近親者に限定されています。本人のアカウント操作や本人・親族の対応が必要な工程は、受注前に確認します。' : 'VFS publishes prior Philippine DFA authentication, UAE Embassy attestation and UAE MoFA attestation as the required stages. We review document eligibility and existing authentication, then coordinate with the MoFA application and permitted VFS intake or courier route. In-centre submission and collection by representatives are limited to immediate blood relatives. Any personal account steps or action by you or a qualifying relative are confirmed before we accept the case.'}</p>
      <h3 className="font-bold text-secondary">{ja ? 'その他の国：受付サービスの確認から' : 'Other countries: verify the actual service'}</h3>
      <p>{ja ? 'VFS拠点の有無だけでは対応可能としません。例えばイタリア向け公式ページはConformity（旧称Legalization）など特定のサービスを案内しており、全書類の大使館認証を意味しません。国別公式ページと大使館・提出先の条件を照合してから対応可否をご案内します。' : 'We do not infer coverage from the presence of a VFS centre. For example, the Italy page lists specific services including Conformity (formerly Legalization), which does not establish a general embassy-legalization route for every document. We compare the country service page with embassy and receiving-authority requirements before confirming support.'}</p>
    </RoutePanel>
    <RoutePanel title={ja ? 'Visa・Biometrics・Legalization・Attestationの違い' : 'Visa, biometrics, legalization and attestation'}>
      <dl className="space-y-4">
        {[
          ['Visa', ja ? '入国・滞在のための申請・審査です。認証された書類があっても、ビザが発給されるとは限りません。' : 'An application and decision about entry or stay. Authenticated supporting documents do not ensure a visa will be issued.'],
          ['Biometrics', ja ? '本人の指紋・顔写真等の採取です。書類の代理提出とは別で、他人が本人の代わりに実施できません。' : 'Capture of the applicant’s fingerprints or facial image. This is separate from document submission and cannot be performed by someone else for the applicant.'],
          ['Legalization', ja ? '外国で使う公文書の署名・印章等の真正性を大使館等が認証する手続きです。対象と前提条件は国ごとに異なります。' : 'A process for authenticating official signatures or seals for foreign use, often through an embassy. Eligible documents and prerequisites depend on the destination.'],
          ['Attestation', ja ? 'UAE MoFA等が行う書類認証です。Legalizationと呼称が重なる場合もありますが、手順を他国からそのまま流用はできません。' : 'Document authentication such as the UAE MoFA service. Terminology may overlap with legalization, but one country’s procedure cannot be assumed to apply to another.'],
        ].map(([term, text]) => <div key={term}><dt className="font-bold text-secondary">{term}</dt><dd>{text}</dd></div>)}
      </dl>
    </RoutePanel>
    <div id="vfs-services" className="scroll-mt-24">
    <RoutePanel title={ja ? 'IGRSの対応範囲と必要書類' : 'Our scope and what to prepare'}>
      <p>{ja ? '対応範囲は、書類取得、適切な認証手配、委任状・ID確認、認められる場合の代理提出、受領、国際配送です。ビザ発給や生体認証の代理実施は約束しません。' : 'Our scope covers document retrieval, authentication coordination, authorization and ID review, submission where representation is permitted, collection or receipt, and international delivery. We do not promise visa issuance or proxy biometrics.'}</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>{ja ? '提出先国・機関名、用途、公式チェックリストや依頼文' : 'Destination country, receiving authority, purpose and its written checklist or request'}</li>
        <li>{ja ? '対象書類の全ページと既存のDFA認証等のコピー、必要部数' : 'All pages of the document and any existing DFA authentication, plus the required number of copies'}</li>
        <li>{ja ? '本人IDと、代理申請に適した署名済み委任状。署名照合に使えるIDを確認し、パスポートを一律必須とはしません。受付先が追加条件を指定する場合があります。' : 'Owner ID and a signed authorization suitable for the permitted representative route. We check ID suitable for signature verification; a passport is not universally mandatory. The receiving office may impose additional conditions.'}</li>
        <li>{ja ? '希望期限、配送先国・住所。原本の発送は要件確認後にご案内します。' : 'Deadline and delivery country/address. Send originals only after the requirements have been confirmed.'}</li>
      </ul>
    </RoutePanel>
    </div>
    <section className="mb-12 bg-secondary px-6 py-8 text-white rounded-xl">
      <h2 className="mb-6 text-2xl font-bold">{ja ? '見積もりから発送までの役割分担' : 'Who handles each stage?'}</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {[
          [ja ? '提出条件をそろえる' : 'Define the requirements', ja ? 'お客様から提出先の指示を共有いただき、IGRSが対象書類・必要認証・代理対応の可否を照合。費用と見込み期間を合意します。' : 'You share the receiving checklist. IGRS checks the document route and representation rules, then agrees costs and estimated timing with you.'],
          [ja ? '原本・認証を手配する' : 'Prepare and submit', ja ? 'IGRSが取得、委任状・ID確認、予約と認証を手配。本人や親族の対応が必要な工程は事前に分担を決め、認められた方法で提出します。' : 'IGRS arranges retrieval, authorization and ID checks, appointments and authentication. Any steps for you or a qualifying relative are agreed before permitted submission.'],
          [ja ? '審査結果を確認して届ける' : 'Review and deliver', ja ? '認証機関が審査を行い、追加資料があれば確認します。IGRSが認められた方法で受領し、合意した国外住所へ追跡付きで発送します。' : 'The authority reviews the application and may request more evidence. IGRS arranges permitted receipt and tracked shipping to the agreed overseas address.'],
        ].map(([title, text]) => <div key={title} className="border-t border-white/30 pt-4"><h3 className="mb-3 font-bold text-primary">{title}</h3><p className="text-base leading-relaxed text-white/90">{text}</p></div>)}
      </div>
    </section>
    <RoutePanel title={ja ? '料金・納期' : 'Fees and turnaround'}><p>{ja ? '国別・案件別見積です。公費、VFS等のサービス料、取得・手配料、追加書類、配送を確認して提示します。全工程を一律料金・固定日数では案内しません。認証成功の保証はありません。' : 'Pricing and turnaround are quoted per country and case after checking official charges, VFS service fees, retrieval and coordination, extra documents and delivery. There is no universal package price or fixed end-to-end timeline, and no guarantee of successful authentication.'}</p></RoutePanel>
    <FaqSection items={faqs} />
    <section id="vfs-quote" className="mb-12 flex flex-col gap-5 border-y-2 border-primary py-7 md:flex-row md:items-center md:justify-between scroll-mt-24">
      <div className="min-w-0"><h2 className="text-xl font-bold text-secondary">{ja ? '必要な認証を一緒に確認します' : 'Let us check the requested authentication'}</h2><p className="mt-2 text-base leading-relaxed text-gray-700">{ja ? '国名・書類名・提出先の指示・期限をお知らせください。公費、手配料、配送と対応可能な範囲を確認して見積もります。' : 'Send the country, document, receiving instructions and deadline. We confirm official charges, coordination, delivery and the scope available for your case.'}</p></div>
      <a href={`/${lang}/contact/`} className="shrink-0 rounded-lg bg-primary px-6 py-4 text-center text-base font-bold text-secondary focus-visible:outline focus-visible:outline-2">{ja ? '認証ルートを相談する' : 'Ask for a route review'}</a>
    </section>
    <RelatedArticles heading={ja ? '関連サービス' : 'Related services'} items={[
      { href: '/en/germany/', title: ja ? 'ドイツ向け書類の詳細（英語）' : 'Documents for Germany', description: ja ? 'ドイツ固有の必要書類と手続き。' : 'Germany-specific document checklist and processing.' },
      { href: `/${lang}/blurred-psa-lcr-assistance/`, title: ja ? '不鮮明なPSA書類とLCR対応' : 'Unreadable PSA records and LCR assistance', description: ja ? '認証前に追加書類を求められた場合。' : 'Additional local records requested before authentication.' },
      { href: ja ? '/ja/psa-shussei-shomeisho/' : '/en/psa-birth-certificate/', title: ja ? 'PSA出生証明書の取得' : 'PSA Birth Certificate retrieval', description: ja ? '通常の証明書取得サービス。' : 'Standard certificate procurement.' },
    ]} />
    <RoutePanel title={ja ? '確認した公式情報' : 'Official references reviewed'}>
      <p>{ja ? '2026年12月4日確認。申請前に最新条件を再確認します。' : 'Reviewed 4 December 2026. We recheck current conditions before submission.'}</p>
      <ul className="list-disc pl-5 space-y-2">{[
        ['https://visa.vfsglobal.com/phl/en/deu/legalizations', 'VFS Global — Germany Legalization'],
        ['https://manila.diplo.de/ph-en/service/2673916-2673916', 'German Embassy Manila — Legalization'],
        ['https://services.vfsglobal.com/phl/en/atu/', 'VFS Global — UAE Attestation'],
        ['https://services.vfsglobal.com/phl/en/atu/apply-attestation-new', 'VFS Global — UAE application and representation rules'],
        ['https://visa.vfsglobal.com/phl/en/ita/additional-services', 'VFS Global — Italy Additional Services'],
      ].map(([href, label]) => <li key={href}><a className="underline" href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>)}</ul>
    </RoutePanel>
  </DocumentSupportLayout>;
}
