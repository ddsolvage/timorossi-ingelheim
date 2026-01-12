
'use client';
import { createContext, useContext, useState, ReactNode } from 'react';

type ReservationContextType = {
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
};

const ReservationContext = createContext<ReservationContextType | undefined>(undefined);

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <ReservationContext.Provider value={{ isModalOpen, openModal, closeModal }}>
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservation() {
  const context = useContext(ReservationContext);
  if (context === undefined) {
    throw new Error('useReservation must be used within a ReservationProvider');
  }
  return context;
}
