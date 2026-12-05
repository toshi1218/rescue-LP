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
    q: 'What is the Local Civil Registrar, and how is it different from PSA?',
    a: 'Every city and municipality in the Philippines has a Local Civil Registrar (LCR) that keeps the original register of births, marriages and deaths recorded there. The Philippine Statistics Authority (PSA) holds the national copy. When the PSA copy is missing, unreadable or not accepted, the record has to be requested from the LCR of the place where the event was registered, in person.',
  },
  {
    q: 'How much does it cost?',
    a: 'A standard request starts at US$399: one visit to one LCR office to obtain a certified copy or transcription of an existing record. Requests that need a search of old registers, a certification that a record is not available, more than one visit, a remote municipality or urgent handling start at US$499. Official fees at the office are included. DHL delivery is charged at actual cost.',
  },
  {
    q: 'Do I have to travel to the Philippines?',
    a: 'No. A representative goes to the office for you with your signed authorization letter and a copy of your valid ID. We send you the authorization form. Some offices ask for a Special Power of Attorney instead; if so, we tell you before you pay.',
  },
  {
    q: 'What happens if the office has no record?',
    a: 'We ask the office to put the result in writing, including the reason if the office can state it. Many consulates and embassies ask for exactly this certification. The fee covers the visit and the search, so it is not refunded when no record is found.',
  },
  {
    q: 'Can you guarantee that my consulate or embassy will accept the document?',
    a: 'No. The receiving authority decides. Send us its written instructions and we request the document in the form it asks for.',
  },
  {
    q: 'How long does it take?',
    a: 'It depends on the office and on how far back the record goes. The quote states when we plan to visit. A copy of an existing record is often released on the day or within a few days; a search of old registers can take longer.',
  },
];

export default function LcrDocumentRetrievalEn() {
  useMeta(
    'Philippine LCR Document Retrieval From Abroad — From US$399 | IGRS',
    'PSA has no record, or your embassy wants the Local Civil Registrar copy? A representative visits the city or municipal civil registrar in the Philippines for you. From US$399, official fees included, DHL at cost.',
  );

  return (
    <PageLayout
      breadcrumbs={[{ label: 'Home', href: '/en/' }, { label: 'LCR Document Retrieval' }]}
      jsonLd={[
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Local Civil Registrar (LCR) Document Retrieval in the Philippines',
          description: 'In-person requests at city and municipal civil registrars in the Philippines for people living abroad: certified copies and transcriptions of birth, marriage and death records, register searches, and certifications that a record is not available.',
          url: 'https://ph-document.com/en/lcr-document-retrieval/',
          provider: {
            '@type': 'Organization',
            name: 'IGRS Inc.',
            url: 'https://ph-document.com/en/',
          },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: '399',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '399',
              priceCurrency: 'USD',
              description: 'Standard request: one visit to one Local Civil Registrar office, official fees included. DHL delivery at actual cost.',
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
        title="Local Civil Registrar (LCR) Document Retrieval"
        subtitle="When PSA has no record, or your embassy asks for the copy kept by the city or municipality, someone has to go to that office. We send a representative for you."
        badges={['From US$399', 'In-person request', 'DHL at actual cost']}
        ctaText="Get a Free Quote"
        ctaHref="#contact"
        lastUpdated="December 6, 2026"
      />

      <SummaryBlock
        conclusion="LCR records cannot be ordered online. They are requested at the counter of the city or municipality where the birth, marriage or death was registered."
        points={[
          'A representative visits the office with your signed authorization and ID copy',
          'Certified copies, certified transcriptions, register searches and certifications of non-availability',
          'From US$399, official fees included; DHL delivery at actual cost',
          'The quote states the planned visit date before you pay',
        ]}
        ctaText="Ask About Your Case"
      />

      {/* When you need this */}
      <section className="mb-10 rounded-2xl bg-white border border-gray-200 p-6">
        <h2 className="text-base font-bold text-gray-900 mb-3">When the PSA certificate is not enough</h2>
        <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
          <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" /><span>PSA issued a Negative Certification: it has no copy of the record</span></li>
          <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" /><span>The PSA copy is blurred or has entries that cannot be read</span></li>
          <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" /><span>DFA, an embassy, a consulate or a visa centre asks for the LCR copy in addition to the PSA certificate</span></li>
          <li className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" /><span>The record is old, was registered late, or was never forwarded to PSA</span></li>
        </ul>
        <p className="text-sm text-gray-600 leading-relaxed mt-3">
          In each of these cases the next step is the same: a request at the Local Civil Registrar of the place of registration.
        </p>
      </section>

      {/* Requests we receive */}
      <SectionDivider variant="beige">
        <h2 className="text-base font-bold text-gray-900 mb-3">Requests we receive</h2>
        <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
          <div className="rounded-xl bg-white border border-gray-100 p-4">
            <p className="font-bold text-gray-900 mb-1">A birth in the 1940s that PSA cannot find</p>
            <p>A client in the United States is applying for Philippine citizenship by descent. PSA issued a Negative Certification for the father's birth record. The Philippine Consulate asked for a current certification from the city of birth explaining why the record is not available. The request: a search of the old registers and a signed certification from the city civil registrar.</p>
          </div>
          <div className="rounded-xl bg-white border border-gray-100 p-4">
            <p className="font-bold text-gray-900 mb-1">A Form 1A from a municipal registrar</p>
            <p>A client abroad needs a Form 1A, the certified transcription of a birth entry, from the municipal civil registrar of a town in Quezon province, delivered to the United States.</p>
          </div>
          <div className="rounded-xl bg-white border border-gray-100 p-4">
            <p className="font-bold text-gray-900 mb-1">A birth record for embassy legalization</p>
            <p>For a marriage in Europe, the documents go through DFA authentication and embassy legalization. When the PSA birth certificate was submitted for authentication, DFA asked for an additional supporting document: Form 1A from the municipal civil registrar in Mindanao where the birth was registered.</p>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-3">Names, dates and other identifying details are omitted.</p>
      </SectionDivider>

      {/* What we can and cannot do */}
      <section className="mb-10 rounded-2xl bg-white border border-gray-200 p-6">
        <h2 className="text-base font-bold text-gray-900 mb-4">What we can and cannot do</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl border border-gray-100 p-4">
            <p className="text-sm font-bold text-gray-900 mb-2">We can</p>
            <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>request a certified copy or certified transcription of a birth, marriage or death record</span></li>
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>ask the office to search its registers for an old record</span></li>
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>obtain a written certification when the record is not available</span></li>
              <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>send the original to you by DHL, or continue to DFA authentication and embassy legalization</span></li>
            </ul>
          </div>
          <div className="rounded-xl border border-gray-100 p-4">
            <p className="text-sm font-bold text-gray-900 mb-2">We cannot</p>
            <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
              <li className="flex items-start gap-2"><XCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" /><span>guarantee that a record exists or that the office will issue a particular document</span></li>
              <li className="flex items-start gap-2"><XCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" /><span>change or correct an entry — corrections are a separate legal procedure</span></li>
              <li className="flex items-start gap-2"><XCircle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" /><span>guarantee the decision of your consulate, embassy or other receiving authority</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Price */}
      <SectionDivider variant="beige">
        <h2 className="text-base font-bold text-gray-900 mb-4">Price</h2>
        <div className="overflow-hidden rounded-xl border border-gray-100 shadow-sm text-sm bg-white">
          {[
            { label: 'Standard request', value: 'From US$399 — one visit to one office for a certified copy or transcription of an existing record' },
            { label: 'Search or special handling', value: 'From US$499 — see the conditions below' },
            { label: 'Official fees at the office', value: 'Included' },
            { label: 'DHL delivery of the original', value: 'Actual cost, confirmed with your address' },
            { label: 'DFA authentication, Apostille or embassy legalization', value: 'Quoted separately when you need it' },
          ].map((row, i) => (
            <div key={row.label} className={`grid grid-cols-[1fr_1.4fr] border-b border-gray-100 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/60'}`}>
              <div className="px-4 py-3 text-gray-700 font-medium">{row.label}</div>
              <div className="px-4 py-3 text-gray-700">{row.value}</div>
            </div>
          ))}
        </div>
        <p className="text-sm font-bold text-gray-900 mt-5 mb-2">The price starts at US$499 when the request involves any of these</p>
        <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>a search of old registers, or a certification that a record is not available</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>two or more visits expected</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>an island or a municipality far from a city</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>an urgent deadline</span></li>
        </ul>
        <p className="text-xs text-gray-500 mt-3">
          The fee covers the visit and the request. It is not refunded when the office finds no record. Payment terms are stated in the written quote.
        </p>
      </SectionDivider>

      {/* What we need */}
      <section className="mb-10 rounded-2xl bg-white border border-gray-200 p-6">
        <h2 className="text-base font-bold text-gray-900 mb-3">What we need from you</h2>
        <ul className="space-y-2 text-sm text-gray-700 leading-relaxed">
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>The full name on the record, the date and place of the event, and the parents' full names</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>A copy of the record owner's valid ID. If you are requesting a parent's or relative's record, your own ID and proof of the relationship</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>A signed authorization letter (we send you the form)</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>Any PSA copy or PSA Negative Certification you already have</span></li>
          <li className="flex items-start gap-2"><FileText className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" /><span>The written instructions from your consulate, embassy or other receiving authority</span></li>
        </ul>
      </section>

      <CtaBox
        title="Tell us the city or municipality and what your authority asked for"
        description="We confirm whether we can cover the office, what it requires, and the price before you pay anything."
        buttonText="Get a Free Quote"
        href="#contact"
        variant="primary"
      />

      <SectionDivider variant="blue">
        <StepList
          heading="How it works"
          variant="visual"
          steps={[
            { title: 'Send us the details', description: 'The place of registration, the record you need, and the instructions from your receiving authority.' },
            { title: 'Quote and visit date', description: 'We confirm the price and when a representative will go to the office.' },
            { title: 'Authorization', description: 'Sign the authorization letter we send and return it with your ID copy.' },
            { title: 'Request at the office', description: 'The representative files the request, pays the official fee and collects the document.' },
            { title: 'Delivery', description: 'We send you a scan first, then the original by DHL, or continue to authentication if you need it.' },
          ]}
        />
      </SectionDivider>

      <FaqSection
        items={FAQ_ITEMS}
        ctaTitle="Share your case and we will guide your next step"
        ctaButton="Go to Contact Form"
      />

      <RelatedLinks links={[
        { path: '/en/psa-late-registration/', label: 'PSA Late Registration of Birth' },
        { path: '/en/apostille/', label: 'DFA Apostille, Authentication and VFS Procedures' },
        { path: '/en/germany/', label: 'Philippine Documents for Germany — Embassy Legalization' },
        { path: '/en/pricing/', label: 'Pricing' },
      ]} />
    </PageLayout>
  );
}
