'use client';
import Link from 'next/link';
import { Phone, Utensils, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CONTACT_INFO } from '@/lib/constants';
import { useReservation } from '@/context/reservation-context';

export default function MobileCtaBar() {
  const { openModal } = useReservation();
  
  return (
    <div className="fixed bottom-0 left-0 z-40 w-full border-t bg-background p-2 shadow-lg md:hidden">
      <div className="grid grid-cols-3 gap-2">
        <Button variant="outline" asChild>
          <a href={`tel:${CONTACT_INFO.phone1}`}>
            <Phone className="mr-1 h-4 w-4" />
            Anrufen
          </a>
        </Button>
        <Button onClick={openModal}>
          <Calendar className="mr-1 h-4 w-4" />
          Reservieren
        </Button>
        <Button variant="outline" asChild>
          <Link href="/abholservice">
            <Utensils className="mr-1 h-4 w-4" />
            Abholung
          </Link>
        </Button>
      </div>
    </div>
  );
}
