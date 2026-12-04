import DocumentSupportLayout, { SupportSection } from '../components/DocumentSupportLayout';
import StepList from '../components/StepList';
import FaqSection from '../components/FaqSection';
import CtaBox from '../components/CtaBox';
import RelatedArticles from '../components/RelatedArticles';
import type { DocumentSupportLang } from '../lib/documentSupportPages';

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
  return <DocumentSupportLayout kind="vfs" lang={lang} subtitle={ja ? '提出先からVFS・Legalization・MoFAを指定された方へ。国と書類に合う認証ルートを確認し、取得から配送まで手配します。' : 'Asked to use VFS, embassy legalization or MoFA attestation? We check the route for your destination and document before coordinating retrieval and delivery.'}>
    <SupportSection title={ja ? 'このようなときにご相談ください' : 'When to contact us'}>
      <p>{ja ? '「アポスティーユだけでは足りない」「どのVFS窓口に出せばよいか分からない」「海外にいて書類をそろえられない」。提出先の指示をもとに、必要な工程と代理対応の可否を整理します。' : 'An Apostille may not meet your receiving authority’s instructions, the correct VFS service may be unclear, or you may need Philippine documents while overseas. We review the written requirements and check what can be handled locally.'}</p>
    </SupportSection>
    <SupportSection title={ja ? 'Visa・Biometrics・Legalization・Attestationの違い' : 'Visa, biometrics, legalization and attestation'}>
      <dl className="space-y-4">
        {[
          ['Visa', ja ? '入国・滞在のための申請・審査です。認証された書類があっても、ビザが発給されるとは限りません。' : 'An application and decision about entry or stay. Authenticated supporting documents do not ensure a visa will be issued.'],
          ['Biometrics', ja ? '本人の指紋・顔写真等の採取です。書類の代理提出とは別で、他人が本人の代わりに実施できません。' : 'Capture of the applicant’s fingerprints or facial image. This is separate from document submission and cannot be performed by someone else for the applicant.'],
          ['Legalization', ja ? '外国で使う公文書の署名・印章等の真正性を大使館等が認証する手続きです。対象と前提条件は国ごとに異なります。' : 'A process for authenticating official signatures or seals for foreign use, often through an embassy. Eligible documents and prerequisites depend on the destination.'],
          ['Attestation', ja ? 'UAE MoFA等が行う書類認証です。Legalizationと呼称が重なる場合もありますが、手順を他国からそのまま流用はできません。' : 'Document authentication such as the UAE MoFA service. Terminology may overlap with legalization, but one country’s procedure cannot be assumed to apply to another.'],
        ].map(([term, text]) => <div key={term}><dt className="font-bold text-secondary">{term}</dt><dd>{text}</dd></div>)}
      </dl>
    </SupportSection>
    <SupportSection title={ja ? '国別の手配ルート' : 'Country-specific routes'}>
      <h3 className="font-bold text-secondary">{ja ? 'ドイツ：紙のDFA Authenticationが先' : 'Germany: physical DFA Authentication first'}</h3>
      <p>{ja ? 'PSA書類の取得 → 紙のDFA Authentication Certificate → 予約したVFS Globalへ提出 → ドイツ大使館Legalization → 受領・国際配送、という流れです。まず提出先にLegalizationが必要か確認します。電子書類・e-Apostilleは、この大使館認証には使用できません。PSA書類は紙のDFA認証を準備したBasic Legalizationで進め、Advancedサービスの対象とはしません。詳細は既存のドイツ向け案内をご覧ください。' : 'Retrieve the PSA document, obtain a physical DFA Authentication Certificate, submit at VFS Global by appointment, then proceed to German Embassy legalization and onward delivery. First confirm that the receiving authority requires legalization. Electronic documents and e-Apostilles cannot be legalized by the Embassy. PSA documents follow Basic Legalization after physical DFA authentication; the Advanced service does not apply to PSA documents. See our Germany guide for the detailed document checklist.'}</p>
      <h3 className="font-bold text-secondary">UAE: MoFA Attestation</h3>
      <p>{ja ? 'VFSの公式案内では、フィリピンDFAによる事前認証 → UAE大使館の認証 → UAE MoFAの認証が示されています。書類区分と既存認証を確認し、MoFA申請とVFSの受付・配送条件に沿って手配します。センターでの代理提出・受領は近親者に限定されています。本人のアカウント操作や本人・親族の対応が必要な工程は、受注前に確認します。' : 'VFS publishes prior Philippine DFA authentication, UAE Embassy attestation and UAE MoFA attestation as the required stages. We review document eligibility and existing authentication, then coordinate with the MoFA application and permitted VFS intake or courier route. In-centre submission and collection by representatives are limited to immediate blood relatives. Any personal account steps or action by you or a qualifying relative are confirmed before we accept the case.'}</p>
      <h3 className="font-bold text-secondary">{ja ? 'その他の国：受付サービスの確認から' : 'Other countries: verify the actual service'}</h3>
      <p>{ja ? 'VFS拠点の有無だけでは対応可能としません。例えばイタリア向け公式ページはConformity（旧称Legalization）など特定のサービスを案内しており、全書類の大使館認証を意味しません。国別公式ページと大使館・提出先の条件を照合してから対応可否をご案内します。' : 'We do not infer coverage from the presence of a VFS centre. For example, the Italy page lists specific services including Conformity (formerly Legalization), which does not establish a general embassy-legalization route for every document. We compare the country service page with embassy and receiving-authority requirements before confirming support.'}</p>
    </SupportSection>
    <SupportSection title={ja ? 'IGRSの対応範囲と必要書類' : 'Our scope and what to prepare'}>
      <p>{ja ? '対応範囲は、書類取得、適切な認証手配、委任状・ID確認、認められる場合の代理提出、受領、国際配送です。ビザ発給や生体認証の代理実施は約束しません。' : 'Our scope covers document retrieval, authentication coordination, authorization and ID review, submission where representation is permitted, collection or receipt, and international delivery. We do not promise visa issuance or proxy biometrics.'}</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>{ja ? '提出先国・機関名、用途、公式チェックリストや依頼文' : 'Destination country, receiving authority, purpose and its written checklist or request'}</li>
        <li>{ja ? '対象書類の全ページと既存のDFA認証等のコピー、必要部数' : 'All pages of the document and any existing DFA authentication, plus the required number of copies'}</li>
        <li>{ja ? '本人IDと、代理申請に適した署名済み委任状。署名照合に使えるIDを確認し、パスポートを一律必須とはしません。受付先が追加条件を指定する場合があります。' : 'Owner ID and a signed authorization suitable for the permitted representative route. We check ID suitable for signature verification; a passport is not universally mandatory. The receiving office may impose additional conditions.'}</li>
        <li>{ja ? '希望期限、配送先国・住所。原本の発送は要件確認後にご案内します。' : 'Deadline and delivery country/address. Send originals only after the requirements have been confirmed.'}</li>
      </ul>
    </SupportSection>
    <StepList heading={ja ? 'ご依頼の流れ' : 'How it works'} steps={ja ? [
      { title: '提出条件を確認', description: '国・用途・書類・期限と、公式の受付サービスを確認します。' },
      { title: '見積もりと対応範囲を合意', description: '書類取得、DFA、VFS・大使館、配送の費用と見込み期間を個別提示します。' },
      { title: '委任状・IDと原本を準備', description: '代理提出の可否、署名照合、追加書類、予約や本人対応の要否を確認します。' },
      { title: '認証の手配・提出', description: '認められた方法で提出し、追加照会があれば内容を確認します。最終判断は認証機関が行います。' },
      { title: '受領・国際配送', description: '受領可能な方法を確認し、合意した配送先へ追跡付きで発送します。' },
    ] : [
      { title: 'Review the receiving requirements', description: 'Confirm the country, purpose, documents, deadline and official intake service.' },
      { title: 'Agree the quotation and scope', description: 'Receive case-specific costs and estimates for retrieval, DFA, VFS/embassy stages and shipping.' },
      { title: 'Prepare authorization, ID and originals', description: 'Check representation rules, signatures, additional evidence, appointments and any personal steps.' },
      { title: 'Coordinate authentication and submission', description: 'Use the permitted route and address requests for further evidence. The authentication authority decides the outcome.' },
      { title: 'Receive and ship internationally', description: 'Confirm the permitted collection or delivery method and arrange tracked onward shipping.' },
    ]} />
    <SupportSection title={ja ? '料金・納期' : 'Fees and turnaround'}><p>{ja ? '国別・案件別見積です。公費、VFS等のサービス料、取得・手配料、追加書類、配送を確認して提示します。全工程を一律料金・固定日数では案内しません。認証成功の保証はありません。' : 'Pricing and turnaround are quoted per country and case after checking official charges, VFS service fees, retrieval and coordination, extra documents and delivery. There is no universal package price or fixed end-to-end timeline, and no guarantee of successful authentication.'}</p></SupportSection>
    <FaqSection items={faqs} />
    <CtaBox title={ja ? '提出先からの指示をお知らせください' : 'Send us the receiving authority’s instructions'} description={ja ? '国名、書類、用途、期限をお知らせください。受付条件と対応可能な範囲を確認し、個別にお見積もりします。' : 'Tell us the country, documents, purpose and deadline. We will check the available route and quote for the scope we can support.'} buttonText={ja ? '無料相談・見積もり' : 'Request a Free Quote'} href={`/${lang}/contact/`} />
    <RelatedArticles heading={ja ? '関連サービス' : 'Related services'} items={[
      { href: '/en/germany/', title: ja ? 'ドイツ向け書類の詳細（英語）' : 'Documents for Germany', description: ja ? 'ドイツ固有の必要書類と手続き。' : 'Germany-specific document checklist and processing.' },
      { href: `/${lang}/blurred-psa-lcr-assistance/`, title: ja ? '不鮮明なPSA書類とLCR対応' : 'Unreadable PSA records and LCR assistance', description: ja ? '認証前に追加書類を求められた場合。' : 'Additional local records requested before authentication.' },
      { href: ja ? '/ja/psa-shussei-shomeisho/' : '/en/psa-birth-certificate/', title: ja ? 'PSA出生証明書の取得' : 'PSA Birth Certificate retrieval', description: ja ? '通常の証明書取得サービス。' : 'Standard certificate procurement.' },
    ]} />
    <SupportSection title={ja ? '確認した公式情報' : 'Official references reviewed'}>
      <p>{ja ? '2026年12月4日確認。申請前に最新条件を再確認します。' : 'Reviewed 4 December 2026. We recheck current conditions before submission.'}</p>
      <ul className="list-disc pl-5 space-y-2">{[
        ['https://visa.vfsglobal.com/phl/en/deu/legalizations', 'VFS Global — Germany Legalization'],
        ['https://manila.diplo.de/ph-en/service/2673916-2673916', 'German Embassy Manila — Legalization'],
        ['https://services.vfsglobal.com/phl/en/atu/', 'VFS Global — UAE Attestation'],
        ['https://services.vfsglobal.com/phl/en/atu/apply-attestation-new', 'VFS Global — UAE application and representation rules'],
        ['https://visa.vfsglobal.com/phl/en/ita/additional-services', 'VFS Global — Italy Additional Services'],
      ].map(([href, label]) => <li key={href}><a className="underline" href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>)}</ul>
    </SupportSection>
  </DocumentSupportLayout>;
}
