'use client';
import { Phone, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CONTACT_INFO } from '@/lib/constants';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function MobileCtaBar() {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  
  const [showForHome, setShowForHome] = useState(false);

  useEffect(() => {
    if (isHomePage) {
      const handleScroll = () => {
        setShowForHome(window.scrollY > 200);
      };
      window.addEventListener('scroll', handleScroll);
      handleScroll(); // check on mount
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [isHomePage]);

  const isVisible = isHomePage ? showForHome : true;
  
  return (
    <div className={cn(
        "fixed bottom-0 left-0 z-40 w-full border-t bg-background p-2 shadow-lg md:hidden transition-transform duration-300 ease-in-out",
        isVisible ? "translate-y-0" : "translate-y-full"
      )}>
      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" asChild>
          <a href={`tel:${CONTACT_INFO.phone1}`}>
            <Phone className="mr-1 h-4 w-4" />
            Anrufen
          </a>
        </Button>
        <Button asChild>
          <a href="https://www.opentable.de/r/timorossi-ingelheim-am-rhein" target="_blank" rel="noopener noreferrer">
            <Calendar className="mr-1 h-4 w-4" />
            Reservieren
          </a>
        </Button>
      </div>
    </div>
  );
}
