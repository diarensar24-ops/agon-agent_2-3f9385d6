import { motion } from 'framer-motion';
import { Award, Users, Sofa, ThumbsUp, MapPin, Phone, Clock } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import Counter from '../components/Counter';

const values = [
  {
    icon: <Award className="w-6 h-6" />,
    title: 'Quality First',
    description: 'We never compromise on materials or craftsmanship.',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Customer Focused',
    description: 'Your satisfaction drives every decision we make.',
  },
  {
    icon: <Sofa className="w-6 h-6" />,
    title: 'Modern Design',
    description: 'European-inspired styles for contemporary homes.',
  },
  {
    icon: <ThumbsUp className="w-6 h-6" />,
    title: 'Trusted Service',
    description: 'From consultation to delivery, we are with you.',
  },
];

export default function About() {
  return (
    <section className="pt-32 pb-24 bg-charcoal min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="About Elegant Home" subtitle="Our Story" />

        {/* Hero Image & Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden">
              <img
                src="/images/about-showroom.jpg"
                alt="Elegant Home showroom"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-orange rounded-3xl hidden lg:flex items-center justify-center">
              <div className="text-center text-white">
                <p className="text-4xl font-playfair font-bold">
                  <Counter end={14} suffix="+" />
                </p>
                <p className="text-sm font-medium">Years of<br />Excellence</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-cream mb-6">
              Crafting Beautiful Living Spaces Since 2010
            </h2>
            <p className="text-warm-gray leading-relaxed mb-6">
              Elegant Home began with a simple mission: to bring premium, beautifully designed furniture to homes across Kosovo. Located in the heart of North Mitrovica, we have grown from a small family business into one of the region's most trusted furniture destinations.
            </p>
            <p className="text-warm-gray leading-relaxed mb-8">
              Our showroom features a carefully curated collection of living room, bedroom, dining, kitchen, office, and children's furniture — each piece selected for its quality, comfort, and timeless style.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {[
                { value: 5000, suffix: '+', label: 'Happy Customers' },
                { value: 250, suffix: '+', label: 'Products' },
                { value: 14, suffix: '', label: 'Years Experience' },
                { value: 15, suffix: '', label: 'Team Members' },
              ].map((stat) => (
                <div key={stat.label} className="p-4 bg-charcoal-light rounded-xl border border-white/5">
                  <p className="text-2xl font-playfair font-bold text-orange">
                    <Counter end={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-warm-gray text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {[
            {
              title: 'Our Mission',
              text: 'To provide every family in Kosovo with access to elegant, high-quality furniture that transforms houses into homes — at prices that offer genuine value.',
            },
            {
              title: 'Our Vision',
              text: 'To become the leading furniture brand in the Balkans, known for exceptional design, outstanding service, and a commitment to customer satisfaction.',
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-light p-10 rounded-3xl border border-white/5"
            >
              <h3 className="text-2xl font-playfair font-bold text-cream mb-4">{item.title}</h3>
              <p className="text-warm-gray leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Values */}
        <div className="mb-24">
          <SectionTitle title="Our Core Values" subtitle="What We Stand For" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-charcoal-light rounded-2xl border border-white/5 text-center hover:border-orange/30 transition-colors"
              >
                <div className="w-14 h-14 mx-auto rounded-xl bg-orange/20 text-orange flex items-center justify-center mb-4">
                  {value.icon}
                </div>
                <h4 className="text-cream font-semibold text-lg mb-2">{value.title}</h4>
                <p className="text-warm-gray text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Showroom Visit */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden"
        >
          <img
            src="/images/bedroom-luxury.jpg"
            alt="Beautiful bedroom interior"
            className="w-full h-[400px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-dark/95 to-charcoal-dark/50" />
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-2xl p-8 md:p-12">
              <h3 className="text-3xl md:text-4xl font-playfair font-bold text-cream mb-6">
                Visit Our Showroom
              </h3>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-warm-gray">
                  <MapPin className="w-5 h-5 text-orange" />
                  <span>1 Mehdi Frashëri, North Mitrovica 40000, Kosovo</span>
                </div>
                <div className="flex items-center gap-3 text-warm-gray">
                  <Phone className="w-5 h-5 text-orange" />
                  <span>+383 45 508 088</span>
                </div>
                <div className="flex items-center gap-3 text-warm-gray">
                  <Clock className="w-5 h-5 text-orange" />
                  <span>Mon - Sat: 09:00 - 20:00 | Sunday: 10:00 - 18:00</span>
                </div>
              </div>
              <a
                href="tel:+38345508088"
                className="inline-flex px-8 py-4 bg-orange hover:bg-orange-dark text-white font-semibold rounded-full transition-colors"
              >
                Contact Us Today
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
