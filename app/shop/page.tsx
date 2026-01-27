'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
  lowStock?: boolean;
}

const categories = [
  { id: 'all', name: 'ALL OMEGA' },
  { id: 'seamaster', name: 'SEAMASTER' },
  { id: 'speedmaster', name: 'SPEEDMASTER' },
  { id: 'constellation', name: 'CONSTELLATION' },
  { id: 'accessories', name: 'ACCESSORIES' },
];

const products: Product[] = [
  {
    id: 1,
    name: 'PLEATED PUFFER',
    price: '$286 USD',
    image: '/api/placeholder/400/500',
    category: 'watches',
  },
  {
    id: 2,
    name: 'PLEATED PUFFER',
    price: '$286 USD',
    image: '/api/placeholder/400/500',
    category: 'watches',
  },
  {
    id: 3,
    name: 'POLAR FLEECE SHERPA ZIP',
    price: '$147 USD',
    image: '/api/placeholder/400/500',
    category: 'watches',
    lowStock: true,
  },
  {
    id: 4,
    name: 'POLAR FLEECE SHERPA ZIP',
    price: '$147 USD',
    image: '/api/placeholder/400/500',
    category: 'watches',
  },
  {
    id: 5,
    name: 'Speedmaster Moonwatch',
    price: '$9,000',
    image: '/api/placeholder/400/500',
    category: 'watches',
  },
  {
    id: 6,
    name: "Speedmaster '57",
    price: '$10,300',
    image: '/api/placeholder/400/500',
    category: 'watches',
    lowStock: true,
  },
  {
    id: 7,
    name: 'Seamaster Planet Ocean',
    price: '$7,200',
    image: '/api/placeholder/400/500',
    category: 'watches',
  },
  {
    id: 8,
    name: 'Constellation',
    price: '$6,500',
    image: '/api/placeholder/400/500',
    category: 'watches',
  },
  {
    id: 9,
    name: 'De Ville Prestige',
    price: '$5,800',
    image: '/api/placeholder/400/500',
    category: 'watches',
  },
  {
    id: 10,
    name: 'Seamaster Diver 300M',
    price: '$8,100',
    image: '/api/placeholder/400/500',
    category: 'watches',
  },
  {
    id: 11,
    name: 'Speedmaster Dark Side',
    price: '$12,500',
    image: '/api/placeholder/400/500',
    category: 'watches',
  },
  {
    id: 12,
    name: 'Aqua Terra 150M',
    price: '$6,900',
    image: '/api/placeholder/400/500',
    category: 'watches',
    lowStock: true,
  },
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [gridView, setGridView] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <main className="min-h-screen bg-white">
      {/* Transparent Header - becomes white on scroll */}
      <Header transparent={!isScrolled} textWhite={!isScrolled} />

      {/* Hero Section - Removed, going straight to products */}

      {/* Filters and Controls */}
      <section className={`sticky top-20 z-40 bg-white border-b border-gray-200 transition-all`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <button className="px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-black hover:bg-black hover:text-white transition-colors flex items-center gap-2" style={{ fontFamily: 'var(--font-poppins)' }}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filters
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-3 py-2 text-xs font-medium uppercase tracking-wide transition-colors ${
                    selectedCategory === category.id
                      ? 'border-b-2 border-black font-bold text-black'
                      : 'border-b-2 border-transparent text-gray-600 hover:border-gray-400 hover:text-black'
                  }`}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* Right Side Controls */}
            <div className="flex items-center gap-4 md:gap-6">
              <span className="text-xs md:text-sm text-gray-600 font-medium" style={{ fontFamily: 'var(--font-poppins)' }}>
                {filteredProducts.length} products
              </span>
              <div className="flex items-center gap-1 border-l border-gray-300 pl-4 md:pl-6">
                <button
                  onClick={() => setGridView(true)}
                  className={`p-1.5 md:p-2 ${gridView ? 'bg-black text-white' : 'bg-gray-100 text-black hover:bg-gray-200'} transition-colors`}
                  aria-label="Grid view"
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </button>
                <button
                  onClick={() => setGridView(false)}
                  className={`p-1.5 md:p-2 ${!gridView ? 'bg-black text-white' : 'bg-gray-100 text-black hover:bg-gray-200'} transition-colors`}
                  aria-label="List view"
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
              <div className="flex items-center gap-2 border-l border-gray-300 pl-4 md:pl-6">
                <button className="text-xs md:text-sm font-medium uppercase tracking-wide hover:underline text-gray-700" style={{ fontFamily: 'var(--font-poppins)' }}>
                  Product
                </button>
                <span className="text-gray-400">|</span>
                <button className="text-xs md:text-sm font-medium uppercase tracking-wide hover:underline text-gray-700" style={{ fontFamily: 'var(--font-poppins)' }}>
                  Model
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 py-8">
        <div
          className={
            gridView
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
              : 'flex flex-col gap-6'
          }
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] bg-gray-100 mb-4 overflow-hidden group">
                {/* Product Image Placeholder - Light gray background like screenshot */}
                <div className="w-full h-full flex items-center justify-center bg-gray-100">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    {/* Simple placeholder - can be replaced with actual product images */}
                    <div className="w-3/4 h-3/4 bg-gray-200 rounded"></div>
                  </motion.div>
                </div>

                {/* Low Stock Badge */}
                {product.lowStock && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute top-3 right-3 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow-md"
                    style={{ fontFamily: 'var(--font-poppins)' }}
                  >
                    A FEW LEFT
                  </motion.div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-5 transition-all duration-300"></div>
              </div>

              <div className="text-left">
                <h3 className="font-normal text-sm mb-1 text-gray-900" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {product.name}
                </h3>
                <p className="text-gray-900 font-medium text-sm" style={{ fontFamily: 'var(--font-poppins)' }}>
                  {product.price}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
