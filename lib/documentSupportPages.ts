export const documentSupportPages = {
  vfs: {
    en: {
      path: '/en/vfs-document-legalization/',
      label: 'VFS Global Document Legalization & Attestation Support',
      description: 'IGRS coordinates Philippine document retrieval and country-specific VFS legalization or UAE MoFA attestation support. Requirements review, eligible representation and worldwide delivery; individual quotes.',
    },
    ja: {
      path: '/ja/vfs-document-legalization/',
      label: 'VFS Globalでの書類認証・大使館認証代行',
      description: 'ドイツ向けLegalizationやUAE MoFA Attestationなど、VFSの国別受付条件を確認して手配。書類取得・委任状確認・可能な場合の代理提出・受領・国際配送に対応。料金・納期は個別見積です。',
    },
  },
  lcr: {
    en: {
      path: '/en/blurred-psa-lcr-assistance/',
      label: 'Blurred or Unreadable PSA Records — Local Civil Registrar Assistance',
      description: 'Unreadable PSA birth record or DFA request for LCR Form 1A? IGRS checks the registration office, local retrieval options, authorization and PSA endorsement needs. Individual quotes after feasibility review.',
    },
    ja: {
      path: '/ja/blurred-psa-lcr-assistance/',
      label: 'PSA出生証明書が不鮮明・読めない場合のLCR書類取得代行',
      description: 'PSA出生証明書が不鮮明でDFA認証・海外提出が止まった方へ。出生登録地LCRを確認し、Form 1A・認証謄本・記録なし証明・PSAへの送付を調査。現地担当者の手配可否を確認後、個別見積します。',
    },
  },
};

export type DocumentSupportKind = keyof typeof documentSupportPages;
export type DocumentSupportLang = 'ja' | 'en';
