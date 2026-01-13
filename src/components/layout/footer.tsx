import Link from 'next/link';
import { CONTACT_INFO, NAV_LINKS } from '@/lib/constants';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  const legalLinks = [
    { href: '/impressum', label: 'Impressum' },
    { href: '/datenschutz', label: 'Datenschutz' },
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="container pt-16 pb-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex flex-col items-start text-primary leading-none -space-y-1">
              <span className="text-xs font-body font-medium tracking-[0.2em] opacity-80">BISTRO</span>
              <span className="font-logo text-3xl tracking-wider">TIMOROSSI</span>
            </Link>
            <p className="mt-4 text-muted-foreground" dangerouslySetInnerHTML={{ __html: CONTACT_INFO.address.replace(' · ', '<br />') }}></p>
            <p className="mt-4 text-muted-foreground">
              <a href={`tel:${CONTACT_INFO.phone1}`} className="hover:text-primary">{CONTACT_INFO.phone1}</a>
            </p>
             <p className="text-muted-foreground">
              <a href={`tel:${CONTACT_INFO.phone2}`} className="hover:text-primary">{CONTACT_INFO.phone2}</a>
            </p>
            <p className="mt-2 text-muted-foreground">
              <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-primary">{CONTACT_INFO.email}</a>
            </p>
          </div>

          <div>
            <h4 className="font-headline font-semibold tracking-wider text-background/90">Navigation</h4>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-semibold tracking-wider text-background/90">Rechtliches</h4>
            <ul className="mt-4 space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Separator className="my-8 bg-border/20" />
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {CONTACT_INFO.name}. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}
