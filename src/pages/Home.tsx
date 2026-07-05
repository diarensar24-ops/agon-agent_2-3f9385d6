import { motion } from 'framer-motion';
import { ArrowRight, Phone, MapPin, Star, Award, Sparkles, DollarSign, Headphones, Sofa, Bed, UtensilsCrossed, ChefHat, Briefcase, Baby, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';
import Counter from '../components/Counter';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { reviews } from '../data/reviews';
import type { Product } from '../data/products';

const categoryIcons: Record<string, React.ReactNode> = {
  'Living Room': <Sofa className="w-6 h-6" />,
  'Bedroom': <Bed className="w-6 h-6" />,
  'Dining Room': <UtensilsCrossed className="w-6 h-6" />,
  'Kitchen': <ChefHat className="w-6 h-6" />,
  'Office': <Briefcase className="w-6 h-6" />,
  "Children's Room": <Baby className="w-6 h-6" />,
  'Decoration': <Palette className="w-6 h-6" />,
};

const whyChooseUs = [
  {
    icon: <Award className="w-8 h-8" />,
    title: 'High Quality Materials',
    description: 'We source only premium woods, fabrics, and metals for lasting durability.',
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: 'Modern Designs',
    description: 'Contemporary European styles that elevate any interior space.',
  },
  {
    icon: <DollarSign className="w-8 h-8" />,
    title: 'Affordable Prices',
    description: 'Luxury furniture at competitive prices with flexible payment options.',
  },
  {
    icon: <Headphones className="w-8 h-8" />,
    title: 'Professional Service',
    description: 'Expert consultants guide you from selection to delivery and assembly.',
  },
];

interface HomeProps {
  onInquiry: (product: Product) => void;
  onWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export default function Home({ onInquiry, onWishlist, wishlistIds }: HomeProps) {
  const featuredProducts = products.slice(0, 4);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-living-room.jpg"
            alt="Modern luxury living room"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-dark/95 via-charcoal-dark/70 to-charcoal-dark/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6"
            >
              <span className="w-2 h-2 bg-orange rounded-full animate-pulse" />
              <span className="text-cream text-sm font-medium">Premium Furniture in North Mitrovica</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-playfair font-bold text-cream leading-tight mb-6"
            >
              Elegant Furniture for{' '}
              <span className="text-gradient">Modern Living</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-warm-gray max-w-2xl mb-10 leading-relaxed"
            >
              Premium sofas, bedrooms, dining rooms, wardrobes, office furniture, and home décor designed to transform your home.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/products"
                className="group px-8 py-4 bg-orange hover:bg-orange-dark text-white font-semibold rounded-full flex items-center gap-2 transition-all hover:gap-3 btn-ripple"
              >
                Explore Collection
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 glass text-cream hover:bg-white/10 font-semibold rounded-full flex items-center gap-2 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Contact Us
              </Link>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 glass px-6 py-3 rounded-full hidden md:flex items-center gap-6"
        >
          <div className="flex items-center gap-2 text-cream">
            <MapPin className="w-4 h-4 text-orange" />
            <span className="text-sm">1 Mehdi Frashëri, North Mitrovica</span>
          </div>
          <div className="w-px h-4 bg-white/20" />
          <div className="flex items-center gap-2 text-cream">
            <Phone className="w-4 h-4 text-orange" />
            <span className="text-sm">+383 45 508 088</span>
          </div>
        </motion.div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Featured Categories" subtitle="Browse by Room" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/products?category=${encodeURIComponent(category.name)}`}
                  className="group block relative h-80 rounded-2xl overflow-hidden"
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark via-charcoal-dark/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <div className="w-12 h-12 rounded-xl bg-orange/20 backdrop-blur-sm flex items-center justify-center text-orange mb-4 transform group-hover:scale-110 transition-transform">
                      {categoryIcons[category.name]}
                    </div>
                    <h3 className="text-cream font-playfair text-2xl font-bold mb-1 group-hover:text-orange transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-warm-gray text-sm mb-3">{category.description}</p>
                    <span className="text-orange text-sm font-semibold">{category.count} Products</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-charcoal-dark relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-orange/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionTitle title="Why Choose Elegant Home?" subtitle="Our Promise" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-light p-8 rounded-2xl text-center group hover:border-orange/30 transition-colors"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-orange to-orange-dark flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-cream font-playfair text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-warm-gray text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: 14, suffix: '+', label: 'Years Experience' },
              { value: 5000, suffix: '+', label: 'Happy Customers' },
              { value: 250, suffix: '+', label: 'Products' },
              { value: 98, suffix: '%', label: 'Satisfaction Rate' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-playfair font-bold text-white mb-2">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-white/80 text-sm font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Featured Products" subtitle="Curated For You" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onInquiry={onInquiry}
                onWishlist={onWishlist}
                isWishlisted={wishlistIds.includes(product.id)}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-4 border border-orange text-orange hover:bg-orange hover:text-white font-semibold rounded-full transition-colors"
            >
              View All Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-24 bg-charcoal-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="What Our Customers Say" subtitle="Testimonials" />

          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-14"
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.id}>
                <div className="h-full glass-light p-8 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < review.rating ? 'text-gold fill-gold' : 'text-warm-gray'}`}
                      />
                    ))}
                  </div>
                  <p className="text-cream/90 mb-6 leading-relaxed">"{review.text}"</p>
                  <div className="flex items-center gap-4">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      loading="lazy"
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="text-cream font-semibold">{review.name}</h4>
                      <p className="text-warm-gray text-sm">{review.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/about-showroom.jpg"
            alt="Elegant Home showroom"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal-dark/85" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-cream mb-6">
              Visit Our Showroom Today
            </h2>
            <p className="text-warm-gray text-lg mb-10 max-w-2xl mx-auto">
              Experience the quality and comfort of our furniture in person. Our design consultants are ready to help you create your dream home.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="px-8 py-4 bg-orange hover:bg-orange-dark text-white font-semibold rounded-full transition-colors btn-ripple"
              >
                Get Directions
              </Link>
              <a
                href="tel:+38345508088"
                className="px-8 py-4 glass text-cream hover:bg-white/10 font-semibold rounded-full flex items-center gap-2 transition-colors"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
