'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';

interface Slider {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  color: string;
}

const sliders: Slider[] = [
  {
    id: 1,
    title: 'SEAMASTER',
    subtitle: 'Dive into Excellence',
    image: '/api/placeholder/800/600',
    color: '#1a1a1a',
  },
  {
    id: 2,
    title: 'SPEEDMASTER',
    subtitle: 'Race to the Moon',
    image: '/api/placeholder/800/600',
    color: '#d4af37',
  },
  {
    id: 3,
    title: 'CONSTELLATION',
    subtitle: 'Stars Aligned',
    image: '/api/placeholder/800/600',
    color: '#000000',
  },
];

export default function IntroSliders({ onComplete }: { onComplete: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Auto-advance sliders every 3 seconds
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev < sliders.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const handleSliderClick = () => {
    // Open store - scroll to product section
    onComplete();
    setTimeout(() => {
      const shopSection = document.getElementById('shop') || document.querySelector('[id*="product"]');
      if (shopSection) {
        shopSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
  };

  const handleSkip = () => {
    setIsVisible(false);
    setTimeout(() => {
      onComplete();
    }, 500);
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-50 bg-black overflow-hidden"
      >
        {/* Transparent Header */}
        <div className="absolute top-0 left-0 right-0 z-10">
          <Header transparent textWhite />
        </div>

        {/* Sliders Container */}
        <div className="relative h-full w-full">
          {sliders.map((slider, index) => (
            <motion.div
              key={slider.id}
              initial={{ y: '100%', opacity: 0 }}
              animate={{
                y: index === currentIndex ? '0%' : index < currentIndex ? '-100%' : '100%',
                opacity: index === currentIndex ? 1 : 0,
              }}
              transition={{
                type: 'spring',
                stiffness: 100,
                damping: 20,
                duration: 0.8,
              }}
              className="absolute inset-0 cursor-pointer"
              onClick={handleSliderClick}
            >
              {/* Background with retro pattern */}
              <div
                className="absolute inset-0 retro-scanline"
                style={{
                  backgroundColor: slider.color,
                  backgroundImage: `
                    repeating-linear-gradient(
                      45deg,
                      transparent,
                      transparent 10px,
                      rgba(255, 255, 255, 0.03) 10px,
                      rgba(255, 255, 255, 0.03) 20px
                    )
                  `,
                }}
              >
                {/* Retro scan lines effect */}
                <div className="absolute inset-0 opacity-30">
                  <div
                    className="h-full w-full"
                    style={{
                      backgroundImage: `
                        repeating-linear-gradient(
                          0deg,
                          transparent,
                          transparent 2px,
                          rgba(0, 0, 0, 0.1) 2px,
                          rgba(0, 0, 0, 0.1) 4px
                        )
                      `,
                    }}
                  />
                </div>
                
                {/* Retro noise texture */}
                <div
                  className="absolute inset-0 opacity-[0.03]"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                  }}
                />

                {/* Content */}
                <div className="relative h-full flex flex-col items-center justify-center px-4">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="text-center"
                  >
                    {/* Retro border effect */}
                    <div className="relative inline-block">
                      <div
                        className="absolute inset-0 border-4"
                        style={{
                          borderColor: slider.color === '#d4af37' ? '#000' : '#d4af37',
                          transform: 'translate(8px, 8px)',
                          zIndex: -1,
                        }}
                      />
                      <motion.h1
                        className="text-7xl md:text-9xl font-black uppercase tracking-wider mb-4 relative"
                        style={{
                          color: slider.color === '#d4af37' ? '#000' : '#d4af37',
                          textShadow: `
                            4px 4px 0px ${slider.color === '#d4af37' ? '#fff' : '#000'},
                            8px 8px 0px ${slider.color === '#d4af37' ? '#fff' : '#000'},
                            12px 12px 20px rgba(0,0,0,0.3)
                          `,
                          fontFamily: 'var(--font-poppins)',
                          WebkitTextStroke: `2px ${slider.color === '#d4af37' ? '#000' : '#d4af37'}`,
                        }}
                        animate={{
                          textShadow: [
                            `4px 4px 0px ${slider.color === '#d4af37' ? '#fff' : '#000'}, 8px 8px 0px ${slider.color === '#d4af37' ? '#fff' : '#000'}, 12px 12px 20px rgba(0,0,0,0.3)`,
                            `6px 6px 0px ${slider.color === '#d4af37' ? '#fff' : '#000'}, 12px 12px 0px ${slider.color === '#d4af37' ? '#fff' : '#000'}, 16px 16px 25px rgba(0,0,0,0.4)`,
                            `4px 4px 0px ${slider.color === '#d4af37' ? '#fff' : '#000'}, 8px 8px 0px ${slider.color === '#d4af37' ? '#fff' : '#000'}, 12px 12px 20px rgba(0,0,0,0.3)`,
                          ],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        {slider.title}
                      </motion.h1>
                    </div>

                    <motion.p
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5, duration: 0.6 }}
                      className="text-2xl md:text-3xl font-light uppercase tracking-widest retro-glitch"
                      style={{
                        color: slider.color === '#d4af37' ? '#000' : '#fff',
                        fontFamily: 'var(--font-poppins)',
                        textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                      }}
                    >
                      {slider.subtitle}
                    </motion.p>

                    {/* Click indicator */}
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.7, duration: 0.6 }}
                      className="mt-8"
                    >
                      <motion.div
                        animate={{
                          y: [0, 10, 0],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="flex flex-col items-center"
                      >
                        <p
                          className="text-sm uppercase tracking-widest mb-2"
                          style={{
                            color: slider.color === '#d4af37' ? '#000' : '#d4af37',
                            fontFamily: 'var(--font-poppins)',
                          }}
                        >
                          CLICK TO ENTER
                        </p>
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          style={{
                            color: slider.color === '#d4af37' ? '#000' : '#d4af37',
                          }}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 14l-7 7m0 0l-7-7m7 7V3"
                          />
                        </svg>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Progress Indicators */}
        <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
          {sliders.map((_, index) => (
            <motion.div
              key={index}
              className={`h-2 rounded-full ${
                index === currentIndex ? 'w-8' : 'w-2'
              }`}
              style={{
                backgroundColor: index === currentIndex ? '#d4af37' : 'rgba(212, 175, 55, 0.3)',
              }}
              animate={{
                width: index === currentIndex ? 32 : 8,
                opacity: index === currentIndex ? 1 : 0.3,
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>

        {/* Skip Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={handleSkip}
          className="absolute top-24 right-8 z-20 px-6 py-2 border-2 border-omega-gold text-omega-gold uppercase tracking-widest text-sm font-semibold hover:bg-omega-gold hover:text-black transition-all"
          style={{ fontFamily: 'var(--font-poppins)' }}
        >
          SKIP
        </motion.button>

        {/* White Footer */}
        <div className="absolute bottom-0 left-0 right-0 z-10 bg-white">
          <Footer />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
