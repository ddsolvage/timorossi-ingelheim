'use client';

import AnimateIn from "@/components/layout/animate-in";

export default function DatenschutzPage() {
  return (
    <AnimateIn>
    <div className="container py-12 md:py-20">
      <div className="max-w-3xl mx-auto prose prose-neutral dark:prose-invert">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Datenschutzerklärung</h1>
        <p>Stand: {new Date().toLocaleDateString('de-DE')}</p>

        <h2 className="font-headline">1. Datenschutz auf einen Blick</h2>
        <h3 className="font-headline">Allgemeine Hinweise</h3>
        <p>
          Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.
        </p>
        
        <h2 className="font-headline">2. Allgemeine Hinweise und Pflicht­informationen</h2>
        <h3 className="font-headline">Datenschutz</h3>
        <p>
          Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
        </p>
        <p>
          Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Diese Datenschutzerklärung erläutert, welche Daten wir erheben und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht.
        </p>
        <p>
          Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B. bei der Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich.
        </p>

        <h2 className="font-headline">3. Datenerfassung auf dieser Website</h2>
        <h3 className="font-headline">Cookies</h3>
        <p>
          Unsere Internetseiten verwenden so genannte „Cookies“. Cookies sind kleine Textdateien und richten auf Ihrem Endgerät keinen Schaden an. Sie werden entweder vorübergehend für die Dauer einer Sitzung (Session-Cookies) oder dauerhaft (permanente Cookies) auf Ihrem Endgerät gespeichert. Session-Cookies werden nach Ende Ihres Besuchs automatisch gelöscht. Permanente Cookies bleiben auf Ihrem Endgerät gespeichert, bis Sie diese selbst löschen oder eine automatische Löschung durch Ihren Webbrowser erfolgt.
        </p>
        
        <h3 className="font-headline">Anfrage per E-Mail oder Telefon</h3>
        <p>
          Wenn Sie uns per E-Mail oder Telefon kontaktieren, wird Ihre Anfrage inklusive aller daraus hervorgehenden personenbezogenen Daten (Name, Anfrage) zum Zwecke der Bearbeitung Ihres Anliegens bei uns gespeichert und verarbeitet. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
        </p>

        <style jsx global>{`
          .prose h1, .prose h2, .prose h3 {
            font-family: var(--font-headline);
          }
          .prose h1 { margin-bottom: 1.5rem; }
          .prose h2 { margin-top: 2rem; margin-bottom: 1rem; }
          .prose h3 { margin-top: 1.5rem; margin-bottom: 0.5rem; }
        `}</style>
      </div>
    </div>
    </AnimateIn>
  );
}
