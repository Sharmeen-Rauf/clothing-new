'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

interface Product {
  id: number;
  name: string;
  collection: string;
  price: string;
  image: string;
  description: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Speedmaster Moonwatch Professional',
    collection: 'Speedmaster',
    price: '$9,000',
    image: '/api/placeholder/400/400',
    description: '42 mm, steel on steel',
  },
  {
    id: 2,
    name: "Speedmaster '57",
    collection: 'Speedmaster',
    price: '$10,300',
    image: '/api/placeholder/400/400',
    description: '40.5 mm, steel on leather strap',
  },
  {
    id: 3,
    name: 'Seamaster Planet Ocean',
    collection: 'Seamaster',
    price: '$7,200',
    image: '/api/placeholder/400/400',
    description: '43.5 mm, steel on steel',
  },
  {
    id: 4,
    name: 'Constellation',
    collection: 'Constellation',
    price: '$6,500',
    image: '/api/placeholder/400/400',
    description: '39 mm, steel on steel',
  },
];

export default function ProductShowcase() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Best Sellers</h2>
          <p className="text-gray-600 text-lg">Discover our most popular timepieces</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden bg-gray-100 rounded-lg aspect-square mb-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <div className="w-64 h-64 bg-gradient-to-br from-gray-200 to-gray-400 rounded-full flex items-center justify-center">
                    <div className="w-48 h-48 bg-gradient-to-br from-gray-300 to-gray-500 rounded-full border-4 border-omega-gold"></div>
                  </div>
                </motion.div>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-500 mb-1">{product.collection}</p>
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{product.description}</p>
                <p className="text-xl font-bold mb-4">{product.price}</p>
                <button className="w-full py-2 border-2 border-black rounded hover:bg-black hover:text-white transition-colors">
                  Shop Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

