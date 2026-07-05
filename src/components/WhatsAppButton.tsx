import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phone = '+38345508088';
  const message = encodeURIComponent('Hello Elegant Home, I would like to inquire about your furniture collection.');

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 p-4 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg shadow-green-500/20 transition-all hover:scale-110 animate-pulse"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}
