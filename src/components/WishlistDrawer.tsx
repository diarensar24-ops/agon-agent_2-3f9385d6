import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Product[];
  onRemove: (id: string) => void;
  onInquiry: (product: Product) => void;
}

export default function WishlistDrawer({ isOpen, onClose, wishlist, onRemove, onInquiry }: WishlistDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60]"
        >
          <div className="absolute inset-0 bg-charcoal-dark/80 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-charcoal border-l border-white/10 shadow-2xl"
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <h2 className="text-cream font-playfair text-2xl font-bold">Your Wishlist</h2>
                <button
                  onClick={onClose}
                  className="p-2 text-warm-gray hover:text-cream hover:bg-white/5 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {wishlist.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
                      <ShoppingBag className="w-10 h-10 text-warm-gray" />
                    </div>
                    <p className="text-cream text-lg font-semibold mb-2">Your wishlist is empty</p>
                    <p className="text-warm-gray text-sm mb-6">Explore our collection and save your favorites.</p>
                    <Link
                      to="/products"
                      onClick={onClose}
                      className="px-6 py-3 bg-orange hover:bg-orange-dark text-white font-semibold rounded-full transition-colors"
                    >
                      Explore Products
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {wishlist.map((product) => (
                      <div
                        key={product.id}
                        className="flex gap-4 p-4 bg-charcoal-light border border-white/5 rounded-xl"
                      >
                        <Link to={`/products/${product.id}`} onClick={onClose}>
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-24 h-24 object-cover rounded-lg"
                          />
                        </Link>
                        <div className="flex-1 min-w-0">
                          <Link
                            to={`/products/${product.id}`}
                            onClick={onClose}
                            className="text-cream font-semibold hover:text-orange transition-colors line-clamp-1"
                          >
                            {product.name}
                          </Link>
                          <p className="text-orange text-sm">{product.category}</p>
                          <p className="text-white font-bold mt-1">€{product.price.toLocaleString()}</p>
                          <div className="flex gap-2 mt-3">
                            <button
                              onClick={() => onInquiry(product)}
                              className="flex-1 py-2 bg-orange hover:bg-orange-dark text-white text-sm font-semibold rounded-lg transition-colors"
                            >
                              Inquire
                            </button>
                            <button
                              onClick={() => onRemove(product.id)}
                              className="p-2 text-warm-gray hover:text-red-500 hover:bg-white/5 rounded-lg transition-colors"
                              aria-label="Remove from wishlist"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
