'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { NAV_LINKS } from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function Header() {
  const pathname = usePathname();
  const [isSheetOpen, setSheetOpen] = useState(false);

  const NavLinks = ({ className }: { className?: string }) => (
    <nav className={className}>
      <ul className="flex flex-col space-y-6 md:flex-row md:space-y-0 md:space-x-12">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={cn(
                'font-headline tracking-wider text-lg transition-colors text-foreground',
                pathname === link.href
                  ? 'font-bold underline underline-offset-4'
                  : 'font-medium opacity-90 hover:opacity-100'
              )}
              onClick={() => setSheetOpen(false)}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
  
  const Logo = ({ className }: { className?: string }) => (
    <Link href="/" className={cn("inline-block leading-none", className)} onClick={() => setSheetOpen(false)}>
       <span className="font-logo text-3xl tracking-wider text-logo">TIMOROSSI</span>
    </Link>
  )

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-sm border-b">
      <div className="container flex h-20 items-center justify-between">
        <Logo />

        <div className="hidden md:block">
         <NavLinks />
        </div>

        <div className="flex items-center space-x-2">
          <Button asChild className="hidden md:inline-flex">
            <Link href="https://www.opentable.de/r/timorossi-ingelheim-am-rhein" target="_blank">
              Tisch reservieren
            </Link>
          </Button>

          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="hover:text-foreground">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Menü öffnen</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background">
              <div className="flex h-full flex-col">
                 <div className="flex items-center justify-between p-4 -m-4 mb-4 border-b">
                    <Link href="/" className="inline-block text-logo leading-none" onClick={() => setSheetOpen(false)}>
                        <span className="font-logo text-3xl tracking-wider">TIMOROSSI</span>
                    </Link>
                </div>
                <div className="mt-8">
                  <NavLinks className="flex flex-col" />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
