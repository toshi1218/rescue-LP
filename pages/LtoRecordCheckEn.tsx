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
    q: 'What exactly do you check?',
    a: 'We ask the Land Transportation Office (LTO) in the Philippines whether your driver\'s license is in its records, and we send you the result in writing. If the record is there, we can go straight on to retrieving the certificates your licensing authority asks for.',
  },
  {
    q: 'How much does it cost and how long does it take?',
    a: 'A record check is US$255 per license and usually takes one to two weeks. If the record is confirmed and you continue with our license-conversion document service (US$510), the check fee is credited toward it. DHL shipping of paper originals is quoted separately by destination country.',
  },
  {
    q: 'What happens if LTO has no record?',
    a: 'We report in writing that LTO could not confirm a record. LTO cannot issue a certification for a license it has no record of, so that license cannot be used for a conversion abroad. The check fee is not refundable, because the inquiry has been carried out.',
  },
  {
    q: 'Can you certify that my license is genuine?',
    a: 'No. Only LTO can decide that. We report whether LTO holds a record and whether it will issue a certification. We also cannot guarantee the decision of the licensing authority in your country.',
  },
  {
    q: 'Can an employer request a check on an employee or applicant?',
    a: 'Only with a signed authorization and consent from the license holder. We do not run checks without the holder\'s consent.',
  },
];

export default function LtoRecordCheckEn() {
  useMeta(
    'LTO License Record Check Before You Convert Abroad | IGRS',
    'Planning to convert a Philippine driver\'s license in another country? We check on site whether LTO holds a record of it and report in writing. US$255, about 1–2 weeks. Includes a real case where LTO had no record.',
  );

  return (
    <PageLayout
      breadcrumbs={[{ label: 'Home', href: '/en/' }, { label: 'LTO License Record Check' }]}
      jsonLd={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'LTO License Record Check',
          description: 'On-site inquiry at the Philippine Land Transportation Office (LTO) to confirm whether a driver\'s license is on record, with a written report. For license holders preparing a conversion abroad.',
          url: 'https://ph-document.com/en/lto-license-record-check/',
          provider: {
            '@type': 'Organization',
            name: 'IGRS Inc.',
            url: 'https://ph-document.com/en/',
          },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: '255',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '255',
              priceCurrency: 'USD',
              description: 'LTO record inquiry and written report',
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
        title="LTO License Record Check"
        subtitle="Before you apply to convert a Philippine driver's license abroad, find out whether LTO actually holds a record of it. We check on site in Cebu and report in writing."
        badges={['US$255 per license', 'About 1–2 weeks', 'Written report']}
        ctaText="Get a Free Consultation"
        ctaHref="#contact"
        lastUpdated="December 4, 2026"
      />

      <SummaryBlock
        conclusion="A foreign licensing authority will only accept a Philippine license that LTO can certify. If LTO has no record, no certification exists, and the conversion stops there."
        points={[
          'Our staff in Cebu make the inquiry at LTO in person',
          'You receive a written report: record found or not, and whether a certification can be issued',
          'If the record is confirmed, the check fee is credited toward the conversion documents',
          'We need a signed authorization and a copy of the license from the holder',
        ]}
        ctaText="Ask About Your Case"
      />

      {/* A real case */}
      <section className="mb-10 rounded-2xl bg-white border border-gray-200 p-6">
        <h2 className="text-base font-bold text-gray-900 mb-3">A real case: we went to get the certification, and LTO had no record</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          A client holding a Philippine driver's license asked us to obtain an LTO License Certification. When our staff made the inquiry, LTO's database had no record of that license.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          LTO cannot certify a license it has no record of. Without the certification, a conversion in another country cannot go ahead. The request ended without any document being issued.
        </p>
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-gray-700 leading-relaxed">
            Holding the card and being on record at LTO are two different things. Checking first costs far less than discovering the problem after you have paid for translations, booked a test, or taken time off work.
          </p>
        </div>
        <p className="text-xs text-gray-500 mt-3">Details such as dates and nationality are omitted so the client cannot be identified.</p>
      </section>

      {/* Why it happens */}
      <SectionDivider variant="beige">
        <h2 className="text-base font-bold text-gray-900 mb-3">How a license ends up with no record</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">
          A Philippine driver's license is, as a rule, obtained by the applicant in person at LTO. The photo, signature and tests all require the applicant to be there.
        </p>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">A license is more likely to be missing from LTO's records if:</p>
        <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
          <li className="flex items-start gap-2"><XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" /><span>it was obtained without the holder ever travelling to the Philippines</span></li>
          <li className="flex items-start gap-2"><XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" /><span>it was arranged through a third party for a fee, without a visit to LTO</span></li>
          <li className="flex items-start gap-2"><XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" /><span>the holder cannot clearly explain how and where it was issued</span></li>
        </ul>
        <p className="text-xs text-gray-500 mt-3">
          A license can match these points and still be on record, and a license that matches none of them can still show a mismatch. The only way to know is an inquiry at LTO.
        </p>
      </SectionDivider>

      {/* What we can and cannot confirm */}
      <section className="mb-10 rounded-2xl bg-white border border-gray-200 p-6">
        <h2 className="text-base font-bold text-gray-900 mb-4">What this check can and cannot tell you</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-gray-100 p-4">
            <p className="text-sm font-bold text-gray-900 mb-2">It can tell you</p>
            <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>whether LTO holds a record of the license</span></li>
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>whether LTO will issue a License Certification</span></li>
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>whether the name and license number on record match the card</span></li>
            </ul>
          </div>
          <div className="rounded-xl border border-gray-100 p-4">
            <p className="text-sm font-bold text-gray-900 mb-2">It cannot tell you</p>
            <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
              <li className="flex items-start gap-2"><XCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" /><span>that a license is genuine or fake — only LTO can decide that</span></li>
              <li className="flex items-start gap-2"><XCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" /><span>why a record is missing</span></li>
              <li className="flex items-start gap-2"><XCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" /><span>how the licensing authority in your country will decide</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Price and timing */}
      <SectionDivider variant="beige">
        <h2 className="text-base font-bold text-gray-900 mb-4">Price and timing</h2>
        <div className="overflow-hidden rounded-xl border border-gray-100 shadow-sm text-sm bg-white">
          {[
            { label: 'LTO record check (per license)', value: 'US$255' },
            { label: 'Typical turnaround', value: '1–2 weeks' },
            { label: 'Report', value: 'Written report (PDF)' },
            { label: 'If the record is confirmed', value: 'US$255 is credited toward the conversion document service (US$510)' },
            { label: 'DHL shipping of paper originals', value: 'Quoted separately by destination country' },
          ].map((row, i) => (
            <div key={row.label} className={`grid grid-cols-[1fr_1.2fr] border-b border-gray-100 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/60'}`}>
              <div className="px-4 py-3 text-gray-700 font-medium">{row.label}</div>
              <div className="px-4 py-3 text-gray-700">{row.value}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-3">
          The check fee is not refundable when no record is found, because the inquiry has been carried out.
        </p>
      </SectionDivider>

      {/* What we need */}
      <section className="mb-10 rounded-2xl bg-white border border-gray-200 p-6">
        <h2 className="text-base font-bold text-gray-900 mb-3">What we need from you</h2>
        <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>A copy of the Philippine driver's license, front and back</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>A copy of your passport</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>A signed authorization letter (we send you the form)</span></li>
        </ul>
        <p className="text-sm text-gray-600 leading-relaxed mt-3">
          The inquiry is made on behalf of the license holder. Employers and agents may request a check only with the holder's signed authorization and consent.
        </p>
      </section>

      <CtaBox
        title="Check the record before you start the conversion"
        description="Send us a copy of the license and we will tell you what is needed and how the check works."
        buttonText="Get a Free Consultation"
        href="#contact"
        variant="primary"
      />

      <SectionDivider variant="blue">
        <StepList
          heading="How it works"
          variant="visual"
          steps={[
            { title: 'Contact us', description: 'Send a copy of the license and tell us which country you plan to convert it in.' },
            { title: 'Sign the authorization', description: 'We send the form. Sign it and return it to us.' },
            { title: 'Inquiry at LTO', description: 'Our staff in Cebu make the inquiry in person. Allow one to two weeks.' },
            { title: 'Written report', description: 'We report whether a record was found. If it was, you can choose to continue with the conversion documents.' },
          ]}
        />
      </SectionDivider>

      <FaqSection
        items={FAQ_ITEMS}
        ctaTitle="Share your case and we will guide your next step"
        ctaButton="Go to Contact Form"
      />

      <RelatedLinks links={[
        { path: '/en/drivers-license-conversion/', label: "Philippine Driver's License Conversion — LTO Record + Apostille" },
        { path: '/en/driver-record/', label: "LTO Driver's Record Service" },
        { path: '/en/lto-sm-seaside-cebu-report/', label: 'LTO Cebu (SM Seaside) On-Site Report' },
      ]} />
    </PageLayout>
  );
}
