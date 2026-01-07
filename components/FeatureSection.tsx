'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const features = [
  {
    title: 'Swiss Made',
    description: 'OMEGA is proud to include the Swiss Made mark on all of its watches. This simple wording guarantees a standard of quality established over many centuries.',
    icon: '🇨🇭',
  },
  {
    title: '5-Year Warranty',
    description: 'All OMEGA watches are delivered with a 5-year warranty that covers the repair of any material or manufacturing defects.',
    icon: '🛡️',
  },
  {
    title: 'Secure Payment',
    description: 'We use SSL encryption technology for online transactions to protect your card information. Multiple payment methods available.',
    icon: '🔒',
  },
  {
    title: 'Complimentary Delivery',
    description: 'All orders receive complimentary 2nd Day Express Shipping. Free returns within 14 days in original condition.',
    icon: '📦',
  },
];

export default function FeatureSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section ref={ref} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

