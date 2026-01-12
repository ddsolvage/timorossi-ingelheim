
'use client';
import { useReservation } from '@/context/reservation-context';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { CONTACT_INFO } from '@/lib/constants';
import { useState } from 'react';

export default function ReservationModal() {
  const { isModalOpen, closeModal } = useReservation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    closeModal();
    toast({
      title: "Anfrage erhalten!",
      description: "Vielen Dank. Wir werden uns in Kürze bei Ihnen melden, um die Reservierung zu bestätigen.",
    });
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-3xl">Tisch reservieren</DialogTitle>
          <DialogDescription>
            Senden Sie uns eine Anfrage für Ihren Wunschtermin. Wir bestätigen diese so schnell wie möglich.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input id="name" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone">Telefon *</Label>
                    <Input id="phone" type="tel" required />
                </div>
            </div>
             <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="date">Datum *</Label>
                    <Input id="date" type="date" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="time">Uhrzeit *</Label>
                    <Input id="time" type="time" required />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="people">Personen *</Label>
                    <Input id="people" type="number" min="1" defaultValue="2" required />
                </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Nachricht (optional)</Label>
              <Textarea id="message" placeholder="Haben Sie besondere Wünsche?" />
            </div>
          </div>
          <DialogFooter className="flex-col-reverse sm:flex-row sm:justify-between sm:space-x-2">
            <div className="text-xs text-muted-foreground text-center sm:text-left mt-2 sm:mt-0">
                <p>Oder rufen Sie uns an:</p>
                <a href={`tel:${CONTACT_INFO.phone1}`} className="hover:text-primary">{CONTACT_INFO.phone1}</a>
            </div>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Wird gesendet...' : 'Reservierung anfragen'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
