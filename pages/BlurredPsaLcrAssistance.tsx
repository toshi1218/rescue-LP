import type { ReactNode } from 'react';
import DocumentSupportLayout from '../components/DocumentSupportLayout';
import StepList from '../components/StepList';
import RelatedArticles from '../components/RelatedArticles';
import type { DocumentSupportLang } from '../lib/documentSupportPages';

function RecordSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mb-10 pl-5 border-l-2 border-secondary/20 md:pl-7">
    <h2 className="mb-4 text-xl font-bold text-secondary">{title}</h2>
    <div className="space-y-4 text-base leading-relaxed text-gray-700">{children}</div>
  </section>;
}

export default function BlurredPsaLcrAssistance({ lang }: { lang: DocumentSupportLang }) {
  const ja = lang === 'ja';
  const faqs = ja ? [
    { q: 'PSAを取り直せば鮮明になりますか？', a: '元データが不鮮明な場合、同じ読めない内容で再発行される可能性があります。まずPSAの写しと不備通知を確認し、出生登録地LCRに鮮明な原本や登録簿があるか調べます。' },
    { q: 'Form 1AとMunicipal Form No.102は同じですか？', a: '同じ書式ではありません。Municipal Form No.102は出生証明書の様式、Civil Registry Form 1Aは登録簿に基づく出生記録の認証転記です。Certified True Copyも別の形態です。DFA等の指定とLCRに残る資料を照合して、必要な書式を確認します。' },
    { q: 'PSAに記録がない場合や古い出生記録も調べられますか？', a: '調査対象です。PSAのNegative Certification、出生地・登録地・登録時期等を確認し、LCRの記録検索、PSAへのEndorsement、必要な場合のCertification of Non-Availabilityを検討します。記録なし証明は出生証明書の代わりとして必ず受理されるものではありません。' },
    { q: 'LCRにも原本がなければ取得できませんか？', a: '原本がなくても登録簿が残る場合は、認証転記等の可否を確認します。登録簿もない、または双方の記録が不鮮明・不一致の場合は、復元・訂正・補足手続き等の追加条件を確認します。記録を推測して埋めたり、取得を保証したりはしません。' },
    { q: '全国どのLCRでも依頼できますか？', a: '遠隔地は現地担当者・ランナーを手配できるか、窓口が代理申請を認めるか確認してから受注します。現地訪問、再訪、追加公証、PSA・DFA対応の有無により料金・納期が変わります。' },
  ] : [
    { q: 'Will another PSA copy automatically be clearer?', a: 'Not necessarily. If the source image is blurred, a new copy may reproduce the same unreadable entries. We review the PSA copy and deficiency notice, then ask the registration LCRO whether a clearer original or Registry Book entry survives.' },
    { q: 'Are Civil Registry Form 1A and Municipal Form No.102 interchangeable?', a: 'No. Municipal Form No.102 is a Certificate of Live Birth form; Civil Registry Form 1A is a certified transcription of available birth information from the Registry Book. A Certified True Copy is a distinct form of record copy. We match the requesting authority’s instructions with the LCRO’s available source material.' },
    { q: 'Can you investigate no PSA record or an old birth registration?', a: 'Yes, subject to feasibility. We review the PSA Negative Certification, birth and registration details, and consider local record searches, endorsement to PSA or a Certification of Non-Availability if appropriate. A non-availability certificate is not automatically accepted as a replacement birth certificate.' },
    { q: 'What if the LCR original is missing too?', a: 'If the Registry Book survives, a certified transcription may still be possible. If source records are missing, unreadable or inconsistent, we check the additional reconstruction, correction or supplemental requirements with the registrar. We do not fill gaps by guessing or guarantee retrieval.' },
    { q: 'Can you cover any LCRO in the Philippines?', a: 'For remote offices, we accept a case only after confirming a local runner can be arranged and the office’s representative requirements. Travel, repeat visits, notarization and subsequent PSA/DFA work affect the individual price and timeline.' },
  ];
  return <DocumentSupportLayout kind="lcr" lang={lang}>
    <header className="mb-10 border-b border-secondary/20 pb-8">
      <p className="mb-4 text-sm font-semibold tracking-wide text-gray-600">{ja ? 'PSA・LCRの記録調査' : 'PSA / Local registry record review'}</p>
      <h1 className="max-w-2xl text-3xl md:text-4xl font-bold leading-tight text-secondary text-balance">{ja ? 'PSA出生証明書が不鮮明・読めない場合のLCR書類取得代行' : 'Blurred or Unreadable PSA Records — Local Civil Registrar Assistance'}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-700">{ja ? '氏名や日付が読めず、DFA認証が止まった。そのとき必要なのは、どの役所に何の記録が残っているかを調べることです。' : 'An unreadable name or date can bring DFA authentication to a halt. The next step is to find which office holds a usable source record.'}</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-base">
        <a href="#lcr-record-triage" className="font-bold text-secondary underline underline-offset-4">{ja ? '記録の状態から確認する' : 'Start with the condition of your record'}</a>
        <a href={`/${lang}/contact/`} className="text-secondary underline underline-offset-4">{ja ? '不備通知を相談する' : 'Ask about your deficiency notice'}</a>
      </div>
    </header>

    <section id="lcr-record-triage" className="mb-10 scroll-mt-24">
      <h2 className="mb-5 text-2xl font-bold text-secondary">{ja ? 'まず、どの記録が読めないかを分けます' : 'Which source is unreadable or missing?'}</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          [ja ? 'PSAの写しが不鮮明' : 'The PSA copy is unreadable', ja ? 'blurred / faded / illegible / unreadable とされた氏名や日付を、不備通知と照合。LCRに鮮明な元記録があるか確認します。' : 'Match the blurred, faded, illegible or unreadable entry to the deficiency notice. Check whether the LCRO holds a clearer original.', '#lcr-record-options'],
          [ja ? 'PSAに記録がない' : 'PSA has no record', ja ? 'Negative Certificationと登録情報からLCRの保管先を特定。古い記録も調べ、発見時のPSA送付や記録なし証明の可否を確認します。' : 'Use the Negative Certification and registration details to locate local holdings, including old records. Check endorsement if found, or possible non-availability certification.', '#lcr-record-options'],
          [ja ? 'LCRの原本も不鮮明・不在' : 'The local original is unclear or missing', ja ? '登録簿の残存状態を確認します。認証転記で対応できるか、訂正・復元など別手続きが必要かを調べます。' : 'Check whether the Registry Book survives. A certified transcription may be possible; otherwise additional correction or reconstruction procedures need review.', '#lcr-source-limits'],
        ].map(([title, text, href]) => <article key={title} className="bg-white p-5 border-t-4 border-primary shadow-card"><h3 className="mb-3 font-bold text-secondary">{title}</h3><p className="text-base leading-relaxed text-gray-700">{text}</p><a href={href} className="mt-4 inline-block text-base font-semibold underline underline-offset-4">{ja ? '対応の考え方を見る' : 'Review the next step'}</a></article>)}
      </div>
    </section>
    <article className="mb-12 bg-amber-50/70 border border-amber-200 rounded-sm p-6 md:p-8" aria-labelledby="lcr-case-heading">
      <p className="mb-3 text-sm font-semibold text-amber-900">{ja ? '匿名の実務例 / 追加書類の依頼' : 'Anonymized case / Additional evidence requested'}</p>
      <h2 id="lcr-case-heading" className="mb-5 text-2xl font-bold text-secondary">{ja ? '読めない氏名欄。DFAが求めたのはForm 1Aでした。' : 'An unreadable name. DFA asked for Form 1A.'}</h2>
      <div className="space-y-4 text-base leading-relaxed text-gray-700">
      <p>{ja ? 'PSA出生証明書の氏名欄が不鮮明で、DFAからLCR Form 1Aの追加提出を求められた案件がありました。通常のPSA再取得だけで進めず、不備通知の指定に合わせて、出生登録地LCRへの確認とForm 1Aの取得手配が必要になるケースです。' : 'In one case, the name field on a PSA birth certificate was unreadable and DFA requested an additional LCR Form 1A. The request called for checking the registration LCRO and arranging the specified local record, rather than assuming another ordinary PSA copy would resolve the deficiency.'}</p>
      <p>{ja ? 'これは追加書類の依頼が発生した例であり、取得・DFA認証の完了や他案件での同一結果を示すものではありません。顧客名、所在地、登録番号、書類画像などは公開していません。' : 'This example describes the request for additional evidence; it does not claim completed retrieval or DFA approval, or predict another case’s outcome. No customer names, locations, registry numbers or document images are disclosed.'}</p>
      <dl className="grid gap-4 border-t border-amber-900/15 pt-4 sm:grid-cols-2"><div><dt className="font-bold">{ja ? '詰まった工程' : 'The blocked stage'}</dt><dd>{ja ? 'PSA書類を使ったDFA認証' : 'DFA authentication of the PSA document'}</dd></div><div><dt className="font-bold">{ja ? '次に確認する先' : 'The next source to check'}</dt><dd>{ja ? '出生登録地のLCRと出生登録簿' : 'The registration LCRO and its Registry Book'}</dd></div></dl>
      </div>
    </article>

    <div id="lcr-record-options" className="scroll-mt-24">
    <RecordSection title={ja ? '確認・取得を手配する書類' : 'Records we can investigate and arrange'}>
      <dl className="divide-y divide-secondary/15">
        {[
          ['Certified True Copy / Certified Photocopy', ja ? 'LCR保管記録の認証謄本・認証写し。鮮明な元記録の有無と、提出先が求める形式を確認します。' : 'A certified copy or photocopy from local source records, subject to availability and the receiving authority’s required format.'],
          ['Municipal Form No.102', ja ? '出生証明書の様式です。単にForm 1Aの別名として扱わず、LCRが発行できる内容と必要な認証を確認します。' : 'A Certificate of Live Birth form. It is not another name for Form 1A; we check what the LCRO can issue and the certification needed.'],
          ['Civil Registry Form 1A', ja ? '出生登録簿に基づく認証転記（Birth-available）。不鮮明なPSA書類の補足として指定されることがあります。登録簿の認証写し等を併せて求められる場合があります。' : 'A certified transcription of available birth details from the Registry Book. It may be requested to support an unreadable PSA copy; an accompanying certified Registry Book page may also be required.'],
          ['Certification of Non-Availability', ja ? '調査しても記録がない場合の証明。発行可能か、どの検索範囲・文言が記載されるかをLCRに確認します。受理されるかは提出先が判断します。' : 'A certificate concerning an unavailable record, where the LCRO can issue it after a search. We confirm the search scope and wording; the receiving authority decides whether it is sufficient.'],
          ['Endorsement to PSA', ja ? '鮮明なLCR記録や認証転記等をPSAへ送付する手続き。単なるLCR取得や訂正申立てとは別で、PSAの審査・反映完了を保証するものではありません。' : 'Forwarding eligible local copies or transcriptions to PSA. This is separate from retrieval or a correction petition and does not guarantee PSA approval or completion of its database update.'],
        ].map(([term, text]) => <div key={term} className="grid gap-2 py-4 md:grid-cols-[12rem_minmax(0,1fr)]"><dt className="font-bold text-secondary break-words">{term}</dt><dd>{text}</dd></div>)}
      </dl>
      <p>{ja ? 'これらを一律に全部取得するのではなく、不備通知・提出先の指定・原本や登録簿の状態に応じて選びます。LCR書類だけでPSAやDFAの要件を満たすとは限りません。' : 'We select the appropriate records from the deficiency notice, receiving checklist and surviving sources, rather than ordering every form. An LCR document alone may not satisfy the PSA or DFA requirements.'}</p>
    </RecordSection>
    </div>
    <RecordSection title={ja ? 'ご相談時に必要なもの' : 'What to send for the initial review'}>
      <ul className="list-disc pl-5 space-y-2">
        <li>{ja ? 'PSA証明書の全ページ。DFA不備通知・追加書類依頼があれば、その全文。通知がない場合は提出先の指示。' : 'Every page of the PSA certificate and the full DFA deficiency notice or additional-document request, if available; otherwise the receiving authority’s instructions.'}</li>
        <li>{ja ? '本人の登録氏名、生年月日、出生地・登録自治体、両親の氏名（母の旧姓を含む）、登録番号など分かる情報。' : 'Registered full name, birth date, birthplace and registration municipality, parents’ full names including the mother’s maiden name, and any registry number.'}</li>
        <li>{ja ? '手元のLCR書類、PSA Negative Certification、古い写し等。記載内容は推測せず確認します。' : 'Any LCR certificate, PSA Negative Certification, older copy or other record already held. We verify entries instead of guessing missing details.'}</li>
        <li>{ja ? '本人IDと署名済み委任状。IDと委任状の署名照合を確認します。パスポートを一律必須とはせず、各LCRの条件により公証SPA・関係証明等を追加確認します。' : 'Owner ID and signed authorization, with the signature checked against suitable ID. A passport is not universally mandatory; the particular LCRO may require a notarized SPA, proof of relationship or other supporting evidence.'}</li>
        <li>{ja ? '用途、提出先国・機関、希望期限、配送先。原本送付は事前確認後にご案内します。' : 'Purpose, destination and receiving office, deadline and delivery details. We confirm any need to send originals before you dispatch them.'}</li>
      </ul>
    </RecordSection>
    <StepList heading={ja ? '調査・取得の流れ' : 'Our investigation and retrieval process'} steps={ja ? [
      { title: 'PSA書類とDFA不備通知を確認', description: '読めない項目と、Form 1A等の具体的な追加要求を確認します。' },
      { title: '出生登録地LCRを特定', description: '登録番号・自治体・旧地名等を照合し、原本と登録簿の保管先を調べます。' },
      { title: '現地ランナーの手配可否と見積もり', description: '遠隔地は現地担当者を手配できるか確認してから受注します。費用・期間・検索範囲を個別提示します。' },
      { title: '委任状・IDを確認', description: '窓口が求める委任方法、署名照合、公証・関係証明の要否を確認します。' },
      { title: '申請・取得と内容確認', description: '認証謄本、Form 1A、記録なし証明等の必要書類を申請し、氏名・日付・認証内容を確認します。' },
      { title: '必要なPSA・DFA対応と配送', description: 'Endorsementや追加認証の要否を確認し、合意した範囲で対応・発送します。提出先の受理可否は別途確認します。' },
    ] : [
      { title: 'Review the PSA document and DFA notice', description: 'Identify unreadable entries and the exact additional evidence requested, such as Form 1A.' },
      { title: 'Locate the registration LCRO', description: 'Cross-check the registry number, municipality and historical place names to locate the original or Registry Book.' },
      { title: 'Confirm a local runner and quotation', description: 'For remote offices, confirm local coverage before accepting the case; agree search scope, costs and estimated timing.' },
      { title: 'Check authorization and ID', description: 'Verify the office’s representative rules, signatures and any notarization or relationship evidence.' },
      { title: 'Apply, retrieve and review', description: 'Request the appropriate certified copy, Form 1A or non-availability certificate and check names, dates and certification.' },
      { title: 'Coordinate necessary PSA/DFA steps and delivery', description: 'Confirm any endorsement or further authentication and carry out the agreed work and shipping. Receiving-authority acceptance must be checked separately.' },
    ]} />
    <div id="lcr-source-limits" className="scroll-mt-24">
    <RecordSection title={ja ? '原本がない・訂正や復元が必要な場合' : 'Missing originals, corrections and reconstruction'}>
      <p>{ja ? 'PSAの案内では、LCRに鮮明な記録があればPSAへの送付を依頼し、双方が不鮮明な場合には訂正手続きが必要になることが示されています。またPSA Office Memorandum 2016-027は、原本の状態と登録簿の有無により写し・認証転記を使い分けています。記録の不一致を転記で勝手に直すことはできません。' : 'PSA guidance describes requesting endorsement of a clearer LCRO record and a possible correction process where both records are blurred. PSA Office Memorandum 2016-027 distinguishes copies and certified transcriptions according to the surviving original and Registry Book. A transcription cannot be used to silently correct inconsistent entries.'}</p>
      <p>{ja ? '原本・登録簿の不存在、記載の誤り、復元等が判明した場合は、追加資料、別手続き、専門家対応の要否を確認し、対応範囲と見積もりを改めてご案内します。取得・復元・訂正・認証・受理は保証しません。' : 'If source records are unavailable or a correction or reconstruction is needed, we check further evidence, separate procedures and any need for specialist assistance before revising the scope and quotation. Retrieval, reconstruction, correction, authentication and acceptance are not guaranteed.'}</p>
    </RecordSection>
    </div>
    <RecordSection title={ja ? '料金・納期と対応地域' : 'Fees, timeline and local coverage'}><p>{ja ? 'すべて個別見積です。記録検索、訪問・再訪、発行手数料、現地担当者、公証、PSA送付、DFA認証、配送のうち必要な項目を確認します。遠隔地は担当者の手配可否を確認後に受注し、書類の残存状態や行政側の審査により期間が変わります。' : 'All cases receive an individual quotation covering the necessary searches, visits, issuing fees, local representative, notarization, PSA endorsement, DFA work and delivery. Remote cases are accepted after local coverage is confirmed. The condition of the source records and administrative review affect turnaround.'}</p></RecordSection>
    <section className="mb-10" aria-labelledby="lcr-questions">
      <h2 id="lcr-questions" className="mb-4 text-2xl font-bold text-secondary">{ja ? '記録調査についての質問' : 'Questions about local record searches'}</h2>
      <div className="divide-y divide-secondary/20 border-y border-secondary/20">
        {faqs.map(({ q, a }) => <details key={q} className="py-5"><summary className="cursor-pointer text-base font-semibold text-secondary">{q}</summary><p className="mt-4 pl-4 text-base leading-relaxed text-gray-700">{a}</p></details>)}
      </div>
    </section>
    <section className="mb-10 grid gap-6 rounded-sm bg-secondary p-6 text-white md:grid-cols-[minmax(0,1fr)_14rem] md:p-8">
      <div><h2 className="text-2xl font-bold">{ja ? '最初に、今ある資料を見せてください' : 'Start with the evidence you already have'}</h2><p className="mt-4 text-base leading-relaxed text-white/90">{ja ? 'PSA書類の全ページ、不備通知、出生登録地、希望期限。読めない文字を推測して書き直す必要はありません。手元の資料から調査先と追加確認を整理します。' : 'All pages of the PSA copy, the deficiency notice, registration location and deadline. You do not need to guess the unreadable text. We use the available evidence to identify the office and further checks needed.'}</p></div>
      <div className="md:border-l md:border-white/25 md:pl-6"><p className="text-base leading-relaxed text-white/90">{ja ? '現地担当者の手配可否を確認してから個別に見積もります。' : 'We confirm local coverage before providing a case-specific quotation.'}</p><a href={`/${lang}/contact/`} className="mt-5 inline-block rounded-sm bg-primary px-5 py-3 text-center text-base font-bold text-secondary">{ja ? 'LCR調査を相談する' : 'Discuss an LCR search'}</a></div>
    </section>
    <RelatedArticles heading={ja ? '関連サービス' : 'Related services'} items={[
      { href: ja ? '/ja/psa-shussei-shomeisho/' : '/en/psa-birth-certificate/', title: ja ? '通常のPSA出生証明書取得' : 'Standard PSA Birth Certificate retrieval', description: ja ? '一般的な書類取得の案内。' : 'Routine certificate procurement.' },
      { href: `/${lang}/vfs-document-legalization/`, title: ja ? 'VFS・大使館認証の手配' : 'VFS legalization and attestation', description: ja ? 'LCR書類取得後の国別認証ルート。' : 'Country-specific authentication after local record retrieval.' },
      { href: `/${lang}/psa-late-registration/`, title: ja ? 'PSA記録なし・遅延登録の案内' : 'Missing records and late registration', description: ja ? '記録不備の一般的な整理。' : 'General guidance on registration problems.' },
    ]} />
    <RecordSection title={ja ? '公式資料と確認日' : 'Official references and review date'}>
      <p>{ja ? '2026年12月4日確認。PSAの不鮮明記録案内、2016-027、DFAの現行Documentary Requirementsを参照しています。DFAはPSAの記載が不鮮明な場合、出生ではLCR Form 1Aの提出を案内しています。実際に必要な書類は、不備通知と最新の窓口指示に従って確認します。' : 'Reviewed 4 December 2026 against PSA blurred-record guidance, Memorandum 2016-027 and the current DFA Documentary Requirements. DFA lists LCR Form 1A for unclear PSA birth entries. We confirm the exact supporting documents against the actual deficiency notice and current office instructions.'}</p>
      <ul className="list-disc pl-5 space-y-2">{[
        ['https://psa.gov.ph/civilregistration/problems-and-solutions/blurred', 'PSA — Blurred records'],
        ['https://www.apostille.gov.ph/documentary-requirements/', 'DFA — Current Documentary Requirements'],
        ['https://dfa.gov.ph/images/2025/transparency/DFA_Citizens_Charter_2025_1st_Edition_1.pdf', 'DFA — Citizen’s Charter 2025 (reference PDF)'],
        ['https://rsso07.psa.gov.ph/sites/default/files/Memorandum/OM2016-27-FEB202016.pdf', 'PSA — Office Memorandum 2016-027 (PDF)'],
      ].map(([href, label]) => <li key={href}><a className="underline" href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>)}</ul>
    </RecordSection>
  </DocumentSupportLayout>;
}
