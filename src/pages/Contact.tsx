import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Facebook, Instagram } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Contact form submitted:', data);
    reset();
  };

  return (
    <section className="pt-32 pb-24 bg-charcoal min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Get In Touch" subtitle="Contact Us" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-cream mb-6">
              Visit Our Showroom or Send Us a Message
            </h2>
            <p className="text-warm-gray leading-relaxed mb-10">
              We would love to hear from you. Whether you have a question about a product, need design advice, or want to visit our showroom, our team is ready to assist you.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4 p-5 bg-charcoal-light rounded-xl border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-orange/20 flex items-center justify-center text-orange shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-cream font-semibold mb-1">Address</h4>
                  <p className="text-warm-gray text-sm">1 Mehdi Frashëri, North Mitrovica 40000, Kosovo</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-charcoal-light rounded-xl border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-orange/20 flex items-center justify-center text-orange shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-cream font-semibold mb-1">Phone</h4>
                  <a href="tel:+38345508088" className="text-warm-gray text-sm hover:text-orange transition-colors">
                    +383 45 508 088
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-charcoal-light rounded-xl border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-orange/20 flex items-center justify-center text-orange shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-cream font-semibold mb-1">Email</h4>
                  <a href="mailto:info@eleganthome-ks.com" className="text-warm-gray text-sm hover:text-orange transition-colors">
                    info@eleganthome-ks.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-charcoal-light rounded-xl border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-orange/20 flex items-center justify-center text-orange shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-cream font-semibold mb-1">Working Hours</h4>
                  <p className="text-warm-gray text-sm">Monday - Saturday: 09:00 - 20:00</p>
                  <p className="text-warm-gray text-sm">Sunday: 10:00 - 18:00</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a href="#" className="p-3 rounded-full bg-charcoal-light text-cream hover:bg-orange hover:text-white transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 rounded-full bg-charcoal-light text-cream hover:bg-orange hover:text-white transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-charcoal-light rounded-3xl p-8 md:p-10 border border-white/5"
          >
            {!isSubmitSuccessful ? (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-cream text-sm font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      {...register('name', { required: 'Name is required' })}
                      className="w-full px-4 py-3 bg-charcoal border border-white/10 rounded-xl text-cream placeholder:text-warm-gray"
                      placeholder="Your name"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-cream text-sm font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                      })}
                      className="w-full px-4 py-3 bg-charcoal border border-white/10 rounded-xl text-cream placeholder:text-warm-gray"
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-cream text-sm font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      {...register('phone')}
                      className="w-full px-4 py-3 bg-charcoal border border-white/10 rounded-xl text-cream placeholder:text-warm-gray"
                      placeholder="+383 45 508 088"
                    />
                  </div>
                  <div>
                    <label className="block text-cream text-sm font-medium mb-2">Subject *</label>
                    <select
                      {...register('subject', { required: 'Subject is required' })}
                      className="w-full px-4 py-3 bg-charcoal border border-white/10 rounded-xl text-cream"
                    >
                      <option value="">Select a subject</option>
                      <option value="product-inquiry">Product Inquiry</option>
                      <option value="showroom-visit">Showroom Visit</option>
                      <option value="delivery">Delivery Question</option>
                      <option value="feedback">Feedback</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-cream text-sm font-medium mb-2">Message *</label>
                  <textarea
                    rows={5}
                    {...register('message', { required: 'Message is required' })}
                    className="w-full px-4 py-3 bg-charcoal border border-white/10 rounded-xl text-cream placeholder:text-warm-gray resize-none"
                    placeholder="How can we help you?"
                  />
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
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
                      Send Message
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-green-500" />
                </div>
                <h3 className="text-cream font-playfair text-2xl font-bold mb-3">Message Sent!</h3>
                <p className="text-warm-gray">Thank you for contacting us. We will get back to you soon.</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl overflow-hidden border border-white/10 h-[400px]"
        >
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
        </motion.div>
      </div>
    </section>
  );
}
