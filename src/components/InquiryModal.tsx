import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import type { Product } from '../data/products';

interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface InquiryModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function InquiryModal({ product, isOpen, onClose }: InquiryModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<InquiryFormData>();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      reset();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, reset]);

  const onSubmit = async (data: InquiryFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Inquiry submitted:', { product: product?.name, ...data });
  };

  return (
    <AnimatePresence>
      {isOpen && product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-charcoal-dark/90 backdrop-blur-xl" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-charcoal border border-white/10 rounded-3xl shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 p-2 text-warm-gray hover:text-cream hover:bg-white/5 rounded-full transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            {!isSubmitSuccessful ? (
              <div className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-24 h-24 object-cover rounded-xl"
                  />
                  <div>
                    <h2 className="text-cream font-playfair text-2xl font-bold">Product Inquiry</h2>
                    <p className="text-orange font-semibold">{product.name}</p>
                    <p className="text-warm-gray text-sm">€{product.price.toLocaleString()}</p>
                  </div>
                </div>

                <p className="text-warm-gray mb-6">
                  Fill in your details below and our team will contact you within 24 hours about this product.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div>
                    <label className="block text-cream text-sm font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      {...register('name', { required: 'Name is required' })}
                      className="w-full px-4 py-3 bg-charcoal-light border border-white/10 rounded-xl text-cream placeholder:text-warm-gray"
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-cream text-sm font-medium mb-2">Email *</label>
                      <input
                        type="email"
                        {...register('email', {
                          required: 'Email is required',
                          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                        })}
                        className="w-full px-4 py-3 bg-charcoal-light border border-white/10 rounded-xl text-cream placeholder:text-warm-gray"
                        placeholder="john@example.com"
                      />
                      {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                    </div>
                    <div>
                      <label className="block text-cream text-sm font-medium mb-2">Phone</label>
                      <input
                        type="tel"
                        {...register('phone')}
                        className="w-full px-4 py-3 bg-charcoal-light border border-white/10 rounded-xl text-cream placeholder:text-warm-gray"
                        placeholder="+383 45 508 088"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-cream text-sm font-medium mb-2">Message</label>
                    <textarea
                      rows={4}
                      {...register('message')}
                      className="w-full px-4 py-3 bg-charcoal-light border border-white/10 rounded-xl text-cream placeholder:text-warm-gray resize-none"
                      placeholder="I'm interested in this product. Please provide more information..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-orange hover:bg-orange-dark disabled:opacity-50 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors btn-ripple"
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Inquiry
                      </>
                    )}
                  </button>
                </form>
              </div>
            ) : (
              <div className="p-12 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-green-500" />
                </div>
                <h2 className="text-cream font-playfair text-3xl font-bold mb-3">Inquiry Sent!</h2>
                <p className="text-warm-gray mb-8">
                  Thank you for your interest in {product.name}. Our team will contact you soon.
                </p>
                <button
                  onClick={onClose}
                  className="px-8 py-3 bg-orange hover:bg-orange-dark text-white font-semibold rounded-full transition-colors"
                >
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
