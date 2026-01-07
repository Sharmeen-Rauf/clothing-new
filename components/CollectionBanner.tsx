'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface CollectionBannerProps {
  title: string;
  subtitle: string;
  image?: string;
  reverse?: boolean;
}

export default function CollectionBanner({ title, subtitle, image, reverse = false }: CollectionBannerProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section ref={ref} className={`py-20 ${reverse ? 'bg-gray-50' : 'bg-white'}`}>
      <div className="container mx-auto px-4">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
          <motion.div
            initial={{ opacity: 0, x: reverse ? 50 : -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className={reverse ? 'lg:order-2' : ''}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">{title}</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">{subtitle}</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors"
            >
              Discover Collection
            </motion.button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: reverse ? -50 : 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`relative h-96 rounded-lg overflow-hidden ${reverse ? 'lg:order-1' : ''}`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black">
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="w-80 h-80 border-4 border-omega-gold rounded-full flex items-center justify-center"
                >
                  <div className="w-64 h-64 border-2 border-omega-gold/50 rounded-full"></div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

