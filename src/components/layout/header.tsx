
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { NAV_LINKS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { useReservation } from '@/context/reservation-context';

export default function Header() {
  const pathname = usePathname();
  const [isSheetOpen, setSheetOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { openModal } = useReservation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLinks = ({ className }: { className?: string }) => (
    <nav className={className}>
      <ul className="flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-8">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={cn(
                'font-logo uppercase tracking-wider text-sm transition-colors text-foreground md:text-white',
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
  
  const Logo = () => (
    <Link href="/" className="inline-block text-logo leading-none" onClick={() => setSheetOpen(false)}>
      <span className="font-logo text-3xl tracking-wider">TIMOROSSI</span>
    </Link>
  )


  return (
    <header className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 bg-gradient-to-r from-[#ea8925] to-[#f2b700]",
        isScrolled && "border-b border-black/10 backdrop-blur-sm"
      )}>
      <div className="container flex h-20 items-center justify-between">
        <Logo />

        <NavLinks className="hidden md:flex" />

        <div className="flex items-center space-x-2">
          <Button onClick={openModal} className="hidden md:inline-flex">Tisch reservieren</Button>

          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="hover:bg-black/10 hover:text-foreground">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Menü öffnen</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background">
              <div className="flex h-full flex-col">
                 <div className="flex items-center justify-between p-4 -m-4 mb-4 border-b">
                    <Logo />
                    
                </div>
                <div className="mt-8">
                  <NavLinks className="flex flex-col space-y-6 text-lg" />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
