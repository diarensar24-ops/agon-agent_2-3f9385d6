import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppButton from './components/WhatsAppButton';
import SearchModal from './components/SearchModal';
import WishlistDrawer from './components/WishlistDrawer';
import InquiryModal from './components/InquiryModal';
import LoadingScreen from './components/LoadingScreen';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import type { Product } from './data/products';
import './App.css';
import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
import ProtectedRoute from "./admin/ProtectedRoute";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [inquiryProduct, setInquiryProduct] = useState<Product | null>(null);

  useEffect(() => {
    const savedWishlist = localStorage.getItem('elegant-home-wishlist');
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch {
        setWishlist([]);
      }
    }

    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem('elegant-home-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const removeFromWishlist = (id: string) => {
    setWishlist((prev) => prev.filter((p) => p.id !== id));
  };

  const openInquiry = (product: Product) => {
    setInquiryProduct(product);
    setWishlistOpen(false);
  };

  return (
    <Router>
      <LoadingScreen isLoading={isLoading} />
      <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-charcoal-dark' : 'bg-cream'}`}>
        <Navbar
          wishlistCount={wishlist.length}
          onSearchOpen={() => setSearchOpen(true)}
          onWishlistOpen={() => setWishlistOpen(true)}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <Routes>
          <Route
            path="/"
            element={
              <Home
                onInquiry={openInquiry}
                onWishlist={toggleWishlist}
                wishlistIds={wishlist.map((p) => p.id)}
              />
            }
          />
          <Route
            path="/products"
            element={
              <Products
                onInquiry={openInquiry}
                onWishlist={toggleWishlist}
                wishlistIds={wishlist.map((p) => p.id)}
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProductDetail
                onInquiry={openInquiry}
                onWishlist={toggleWishlist}
                wishlistIds={wishlist.map((p) => p.id)}
              />
            }
          />
          <Route path="/admin" element={<AdminLogin />} />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
              <AdminDashboard />
              </ProtectedRoute>
              
            }
          />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
        <ScrollToTop />
        <WhatsAppButton />

        <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
        <WishlistDrawer
          isOpen={wishlistOpen}
          onClose={() => setWishlistOpen(false)}
          wishlist={wishlist}
          onRemove={removeFromWishlist}
          onInquiry={openInquiry}
        />
        <InquiryModal
          product={inquiryProduct}
          isOpen={!!inquiryProduct}
          onClose={() => setInquiryProduct(null)}
        />
      </div>
    </Router>
  );
}

export default App;
