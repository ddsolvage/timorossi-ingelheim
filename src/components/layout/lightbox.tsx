'use client';
import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  selectedIndex: number;
  onClose: () => void;
}

export default function Lightbox({ images, selectedIndex, onClose }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(selectedIndex);

  const goToNext = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  }, [images.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'ArrowLeft') goToPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, goToNext, goToPrev]);

  if (!images || images.length === 0) {
    return null;
  }

  const currentImage = images[currentIndex];

  const variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 text-white hover:text-primary transition-colors z-50"
        onClick={onClose}
        aria-label="Galerie schließen"
      >
        <X size={32} />
      </button>

      {images.length > 1 && (
        <>
        <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-primary transition-colors z-50 p-2 bg-black/30 rounded-full"
            onClick={(e) => { e.stopPropagation(); goToPrev(); }}
            aria-label="Voriges Bild"
        >
            <ChevronLeft size={40} />
        </button>
        <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-primary transition-colors z-50 p-2 bg-black/30 rounded-full"
            onClick={(e) => { e.stopPropagation(); goToNext(); }}
            aria-label="Nächstes Bild"
        >
            <ChevronRight size={40} />
        </button>
        </>
      )}

      <AnimatePresence mode="wait">
        <motion.figure
          key={currentIndex}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={variants}
          transition={{ duration: 0.2 }}
          className="relative w-[90vw] h-[90vh] flex flex-col items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative w-full h-full">
            <Image
              src={currentImage.src}
              alt={currentImage.alt}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>
          {currentImage.caption && (
            <figcaption className="mt-4 text-white text-lg font-headline">
              {currentImage.caption}
            </figcaption>
          )}
        </motion.figure>
      </AnimatePresence>
    </div>
  );
}
