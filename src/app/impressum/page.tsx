'use client';

import { CONTACT_INFO } from "@/lib/constants";
import AnimateIn from "@/components/layout/animate-in";

export default function ImpressumPage() {
  return (
    <AnimateIn>
    <div className="container py-12 md:py-20">
      <div className="max-w-3xl mx-auto prose prose-neutral dark:prose-invert">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Impressum</h1>
        
        <h2 className="font-headline">Angaben gemäß § 5 TMG</h2>
        <p>Timo Lemnitzer</p>
        <p>{CONTACT_INFO.name}</p>
        <p dangerouslySetInnerHTML={{ __html: CONTACT_INFO.address.replace(' · ', '<br />') }}></p>
        
        <h2 className="font-headline">Kontakt</h2>
        <p>Telefon: {CONTACT_INFO.phone1}</p>
        <p>Telefon: {CONTACT_INFO.phone2}</p>
        <p>E-Mail: {CONTACT_INFO.email}</p>
        
        <h2 className="font-headline">Umsatzsteuer-ID</h2>
        <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br />[Hier wird die USt-IdNr. eingetragen, sobald vorhanden]</p>
        
        <h2 className="font-headline">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
        <p>Timo Lemnitzer</p>
        <p dangerouslySetInnerHTML={{ __html: CONTACT_INFO.address.replace(' · ', '<br />') }}></p>
        
        <h2 className="font-headline">EU-Streitschlichtung</h2>
        <p>
          Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: 
          <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">https://ec.europa.eu/consumers/odr</a>.
          <br />
          Unsere E-Mail-Adresse finden Sie oben im Impressum.
        </p>

        <h2 className="font-headline">Verbraucher­streit­beilegung/Universal­schlichtungs­stelle</h2>
        <p>
          Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
        </p>

        <style jsx global>{`
          .prose h1 {
            font-family: var(--font-headline);
            margin-bottom: 1.5rem;
          }
          .prose h2 {
            font-family: var(--font-headline);
            margin-top: 2rem;
            margin-bottom: 1rem;
          }
          .prose a {
            color: hsl(var(--primary));
            text-decoration: none;
          }
          .prose a:hover {
            text-decoration: underline;
          }
          .prose p {
            line-height: 1.6;
          }
        `}</style>
      </div>
    </div>
    </AnimateIn>
  );
}
