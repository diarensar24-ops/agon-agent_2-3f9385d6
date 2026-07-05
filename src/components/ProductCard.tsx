import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  index?: number;
  onWishlist?: (product: Product) => void;
  isWishlisted?: boolean;
  onInquiry?: (product: Product) => void;
}

export default function ProductCard({ product, index = 0, onWishlist, isWishlisted, onInquiry }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group relative bg-charcoal-light rounded-2xl overflow-hidden border border-white/5 hover:border-orange/30 transition-all duration-500"
    >
      <div className="relative img-zoom aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-orange text-white text-xs font-bold px-3 py-1 rounded-full">
            NEW
          </span>
        )}
        {product.isBestSeller && !product.isNew && (
          <span className="absolute top-4 left-4 bg-gold text-charcoal-dark text-xs font-bold px-3 py-1 rounded-full">
            BESTSELLER
          </span>
        )}

        <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-500">
          <button
            onClick={(e) => {
              e.preventDefault();
              onWishlist?.(product);
            }}
            className={`p-2.5 rounded-full backdrop-blur-sm transition-colors ${
              isWishlisted ? 'bg-orange text-white' : 'bg-white/10 text-white hover:bg-orange'
            }`}
            aria-label="Add to wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
          <Link
            to={`/products/${product.id}`}
            className="p-2.5 rounded-full bg-white/10 text-white hover:bg-orange backdrop-blur-sm transition-colors"
            aria-label="View details"
          >
            <Eye className="w-4 h-4" />
          </Link>
        </div>

        <div className="absolute bottom-4 left-4 right-4 translate-y-16 group-hover:translate-y-0 transition-transform duration-500">
          <button
            onClick={(e) => {
              e.preventDefault();
              onInquiry?.(product);
            }}
            className="w-full py-3 bg-orange hover:bg-orange-dark text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors btn-ripple"
          >
            <ShoppingBag className="w-4 h-4" />
            Inquire Now
          </button>
        </div>
      </div>

      <div className="p-5">
        <span className="text-orange text-xs font-semibold tracking-wider uppercase">{product.category}</span>
        <h3 className="text-cream font-playfair text-xl font-semibold mt-2 mb-2 group-hover:text-orange transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-3">
          <span className="text-white font-bold text-lg">€{product.price.toLocaleString()}</span>
          {product.oldPrice && (
            <span className="text-warm-gray line-through text-sm">€{product.oldPrice.toLocaleString()}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
