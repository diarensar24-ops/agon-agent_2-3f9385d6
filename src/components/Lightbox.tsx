import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxProps {
  images: { src: string; title?: string }[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function Lightbox({ images, currentIndex, isOpen, onClose, onNext, onPrev }: LightboxProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    },
    [onClose, onNext, onPrev]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  return (
    <AnimatePresence>
      {isOpen && images[currentIndex] && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-charcoal-dark/95 backdrop-blur-xl" onClick={onClose} />
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 p-3 text-cream hover:text-orange hover:bg-white/5 rounded-full transition-colors"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={onPrev}
            className="absolute left-4 md:left-8 z-10 p-3 text-cream hover:text-orange hover:bg-white/5 rounded-full transition-colors"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <button
            onClick={onNext}
            className="absolute right-4 md:right-8 z-10 p-3 text-cream hover:text-orange hover:bg-white/5 rounded-full transition-colors"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 max-w-6xl max-h-[85vh] mx-4"
          >
            <img
              src={images[currentIndex].src}
              alt={images[currentIndex].title || 'Gallery image'}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
            {images[currentIndex].title && (
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-charcoal-dark/90 to-transparent rounded-b-lg">
                <p className="text-cream text-xl font-playfair font-semibold">{images[currentIndex].title}</p>
              </div>
            )}
          </motion.div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (index > currentIndex) {
                    for (let i = 0; i < index - currentIndex; i++) onNext();
                  } else if (index < currentIndex) {
                    for (let i = 0; i < currentIndex - index; i++) onPrev();
                  }
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? 'bg-orange w-6' : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
