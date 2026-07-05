import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, ArrowUpRight } from 'lucide-react';

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

const categories = [
  'Living Room',
  'Bedroom',
  'Dining Room',
  'Kitchen',
  'Office',
  "Children's Room",
  'Decoration',
];

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange to-orange-dark flex items-center justify-center">
                <span className="text-white font-playfair font-bold text-xl">E</span>
              </div>
              <span className="text-cream font-playfair text-xl font-bold">Elegant Home</span>
            </Link>
            <p className="text-warm-gray text-sm leading-relaxed mb-6">
              Premium furniture store in North Mitrovica, Kosovo. Transforming homes with elegant, modern, and high-quality furniture since 2010.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2.5 rounded-full bg-white/5 text-cream hover:bg-orange hover:text-white transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-white/5 text-cream hover:bg-orange hover:text-white transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-cream font-playfair text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-warm-gray hover:text-orange transition-colors text-sm flex items-center gap-1 group">
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-cream font-playfair text-lg font-semibold mb-6">Categories</h4>
            <ul className="space-y-3">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    to={`/products?category=${encodeURIComponent(category)}`}
                    className="text-warm-gray hover:text-orange transition-colors text-sm flex items-center gap-1 group"
                  >
                    {category}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-cream font-playfair text-lg font-semibold mb-6">Visit Our Showroom</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-warm-gray">
                <MapPin className="w-5 h-5 text-orange shrink-0 mt-0.5" />
                <span>1 Mehdi Frashëri, North Mitrovica 40000, Kosovo</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-warm-gray">
                <Phone className="w-5 h-5 text-orange shrink-0" />
                <a href="tel:+38345508088" className="hover:text-orange transition-colors">+383 45 508 088</a>
              </li>
              <li className="flex items-center gap-3 text-sm text-warm-gray">
                <Mail className="w-5 h-5 text-orange shrink-0" />
                <a href="mailto:info@eleganthome-ks.com" className="hover:text-orange transition-colors">info@eleganthome-ks.com</a>
              </li>
              <li className="flex items-start gap-3 text-sm text-warm-gray">
                <Clock className="w-5 h-5 text-orange shrink-0 mt-0.5" />
                <span>Mon - Sat: 09:00 - 20:00<br />Sunday: 10:00 - 18:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <p className="text-warm-gray text-sm text-center lg:text-left">
              © {new Date().getFullYear()} Elegant Home. All rights reserved.
            </p>
            <div className="h-48 lg:h-auto rounded-2xl overflow-hidden border border-white/10">
              <iframe
                title="Elegant Home Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2934.1234567890123!2d20.8667!3d42.8833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1353461234567890%3A0xabcdef1234567890!2sNorth%20Mitrovica!5e0!3m2!1sen!2s!4v1234567890123"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
