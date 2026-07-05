import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const lower = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        p.category.toLowerCase().includes(lower) ||
        p.material.toLowerCase().includes(lower) ||
        p.description.toLowerCase().includes(lower)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-start justify-center pt-24 sm:pt-32"
        >
          <div className="absolute inset-0 bg-charcoal-dark/95 backdrop-blur-xl" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.95 }}
            className="relative w-full max-w-3xl mx-4"
          >
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-warm-gray" />
              <input
                type="text"
                placeholder="Search for sofas, beds, chairs..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-14 pr-14 py-5 bg-charcoal-light border border-white/10 rounded-2xl text-cream text-lg placeholder:text-warm-gray focus:border-orange transition-colors"
                autoFocus
              />
              <button
                onClick={onClose}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-warm-gray hover:text-cream transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mt-6 max-h-[60vh] overflow-y-auto">
              {query.trim() === '' && (
                <div className="text-center text-warm-gray py-8">
                  <p className="text-lg mb-2">Start typing to search</p>
                  <p className="text-sm">Try "sofa", "bed", "office", or "wood"</p>
                </div>
              )}

              {query.trim() !== '' && results.length === 0 && (
                <div className="text-center text-warm-gray py-8">
                  <p className="text-lg">No products found for "{query}"</p>
                </div>
              )}

              <div className="space-y-3">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    to={`/products/${product.id}`}
                    onClick={onClose}
                    className="flex items-center gap-4 p-4 bg-charcoal-light border border-white/5 rounded-xl hover:border-orange/30 transition-colors group"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="text-cream font-semibold group-hover:text-orange transition-colors">
                        {product.name}
                      </h4>
                      <p className="text-orange text-sm">{product.category}</p>
                      <p className="text-warm-gray text-sm">€{product.price.toLocaleString()}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-warm-gray group-hover:text-orange transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
