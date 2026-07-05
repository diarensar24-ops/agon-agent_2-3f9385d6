import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Share2, Check, ShoppingBag, Ruler, Palette, Package } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import SectionTitle from '../components/SectionTitle';
import type { Product } from '../data/products';

interface ProductDetailProps {
  onInquiry: (product: Product) => void;
  onWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export default function ProductDetail({ onInquiry, onWishlist, wishlistIds }: ProductDetailProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');

  if (!product) {
    return (
      <section className="pt-32 pb-24 bg-charcoal min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-playfair font-bold text-cream mb-4">Product Not Found</h2>
          <p className="text-warm-gray mb-6">The product you are looking for does not exist.</p>
          <Link
            to="/products"
            className="px-6 py-3 bg-orange hover:bg-orange-dark text-white font-semibold rounded-full transition-colors"
          >
            Back to Products
          </Link>
        </div>
      </section>
    );
  }

  const similarProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <section className="pt-32 pb-24 bg-charcoal min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-warm-gray hover:text-orange transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Products
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-charcoal-light mb-4">
              <img
                src={product.gallery[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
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
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.gallery.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-orange' : 'border-transparent'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-orange text-sm font-semibold tracking-wider uppercase">{product.category}</span>
            <h1 className="text-4xl md:text-5xl font-playfair font-bold text-cream mt-2 mb-4">{product.name}</h1>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-bold text-white">€{product.price.toLocaleString()}</span>
              {product.oldPrice && (
                <span className="text-xl text-warm-gray line-through">€{product.oldPrice.toLocaleString()}</span>
              )}
            </div>

            <p className="text-warm-gray leading-relaxed mb-8">{product.description}</p>

            <div className="space-y-6 mb-8">
              <div>
                <h3 className="text-cream font-semibold mb-3 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-orange" />
                  Available Colors
                </h3>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        selectedColor === color
                          ? 'bg-orange text-white'
                          : 'bg-charcoal-light text-cream border border-white/10 hover:border-orange/50'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-charcoal-light rounded-xl border border-white/5">
                  <Ruler className="w-5 h-5 text-orange mb-2" />
                  <p className="text-warm-gray text-xs uppercase tracking-wider">Dimensions</p>
                  <p className="text-cream font-semibold">{product.dimensions}</p>
                </div>
                <div className="p-4 bg-charcoal-light rounded-xl border border-white/5">
                  <Package className="w-5 h-5 text-orange mb-2" />
                  <p className="text-warm-gray text-xs uppercase tracking-wider">Material</p>
                  <p className="text-cream font-semibold">{product.material}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mb-10">
              <button
                onClick={() => onInquiry(product)}
                className="flex-1 min-w-[200px] py-4 bg-orange hover:bg-orange-dark text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors btn-ripple"
              >
                <ShoppingBag className="w-5 h-5" />
                Send Inquiry
              </button>
              <button
                onClick={() => onWishlist(product)}
                className={`px-6 py-4 rounded-xl font-semibold flex items-center gap-2 transition-colors ${
                  wishlistIds.includes(product.id)
                    ? 'bg-red-500/20 text-red-500 border border-red-500/30'
                    : 'bg-charcoal-light text-cream border border-white/10 hover:border-orange/50'
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlistIds.includes(product.id) ? 'fill-current' : ''}`} />
                {wishlistIds.includes(product.id) ? 'Saved' : 'Wishlist'}
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                }}
                className="px-6 py-4 bg-charcoal-light text-cream border border-white/10 rounded-xl hover:border-orange/50 transition-colors"
                aria-label="Share product"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {['Free delivery in North Mitrovica', 'Professional assembly included', '5-year warranty on frames'].map(
                (item, index) => (
                  <div key={index} className="flex items-center gap-3 text-warm-gray text-sm">
                    <Check className="w-5 h-5 text-orange" />
                    {item}
                  </div>
                )
              )}
            </div>
          </motion.div>
        </div>

        {/* Specifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-charcoal-light rounded-3xl p-8 md:p-12 border border-white/5 mb-20"
        >
          <h2 className="text-3xl font-playfair font-bold text-cream mb-8">Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="flex justify-between items-center py-4 border-b border-white/5">
                <span className="text-warm-gray">{key}</span>
                <span className="text-cream font-semibold text-right">{value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <div>
            <SectionTitle title="Similar Products" subtitle="You May Also Like" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarProducts.map((p, index) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  index={index}
                  onInquiry={onInquiry}
                  onWishlist={onWishlist}
                  isWishlisted={wishlistIds.includes(p.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
