import { Link } from 'react-router-dom';
import { Home, AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="pt-32 pb-24 bg-charcoal min-h-screen flex items-center justify-center">
      <div className="text-center px-4">
        <div className="w-24 h-24 mx-auto rounded-full bg-orange/20 flex items-center justify-center mb-6">
          <AlertTriangle className="w-12 h-12 text-orange" />
        </div>
        <h1 className="text-6xl md:text-8xl font-playfair font-bold text-cream mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl font-playfair font-bold text-cream mb-4">Page Not Found</h2>
        <p className="text-warm-gray max-w-md mx-auto mb-8">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-orange hover:bg-orange-dark text-white font-semibold rounded-full transition-colors"
        >
          <Home className="w-5 h-5" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
