import Link from 'next/link';
import { CONTACT_INFO, NAV_LINKS } from '@/lib/constants';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  const legalLinks = [
    { href: '/impressum', label: 'Impressum' },
    { href: '/datenschutz', label: 'Datenschutz' },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="font-headline text-2xl font-bold text-primary">Bistro Timorossi</h3>
            <p className="mt-2 text-muted-foreground">{CONTACT_INFO.address}</p>
            <p className="mt-2 text-muted-foreground">
              {CONTACT_INFO.phone1} · {CONTACT_INFO.phone2}
            </p>
            <p className="mt-2 text-muted-foreground">{CONTACT_INFO.email}</p>
          </div>

          <div>
            <h4 className="font-headline font-semibold">Navigation</h4>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.slice(0, 6).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-semibold">Rechtliches</h4>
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
        <Separator className="my-8 bg-border" />
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Bistro Timorossi. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}
