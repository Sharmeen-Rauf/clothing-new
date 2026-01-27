'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import ProductShowcase from '@/components/ProductShowcase';
import FeatureSection from '@/components/FeatureSection';
import VideoHero from '@/components/VideoHero';
import CollectionBanner from '@/components/CollectionBanner';
import ScrollToTop from '@/components/ScrollToTop';
import IntroSliders from '@/components/IntroSliders';

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    // Check if user has seen intro before
    const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
    if (hasSeenIntro) {
      setShowIntro(false);
    }
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem('hasSeenIntro', 'true');
    setShowIntro(false);
  };

  return (
    <main className="min-h-screen">
      {showIntro && <IntroSliders onComplete={handleIntroComplete} />}
      
      {!showIntro && (
        <>
          <Header />
      
      <HeroSection />
      
      <div id="shop">
        <ProductShowcase />
      </div>
      
      <VideoHero
        title="Official Timekeeper | MILANO CORTINA 2026"
        subtitle="OMEGA continues its legacy as the official timekeeper of the Olympic Games"
      />
      
      <CollectionBanner
        title="Seamaster | Planet Ocean"
        subtitle="Discover the depths with our Seamaster Planet Ocean collection. Engineered for professional divers and ocean enthusiasts, these timepieces combine Swiss precision with exceptional water resistance. Each watch is a testament to OMEGA's commitment to excellence and innovation."
      />
      
      <CollectionBanner
        title="Speedmaster | Moonwatch"
        subtitle="The legendary Speedmaster Moonwatch, the first watch worn on the moon. This iconic timepiece represents OMEGA's pioneering spirit and continues to be a symbol of human achievement and exploration."
        reverse
      />
      
      <FeatureSection />
      
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            In Living Color
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Explore our vibrant collection of timepieces that bring color to every moment.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { color: '#FF6B6B', name: 'Coral' },
              { color: '#4ECDC4', name: 'Turquoise' },
              { color: '#45B7D1', name: 'Sky Blue' },
              { color: '#FFA07A', name: 'Peach' },
            ].map((item, index) => (
              <div
                key={index}
                className="group cursor-pointer"
              >
                <div
                  className="aspect-square rounded-lg mb-2 transition-transform group-hover:scale-105"
                  style={{ backgroundColor: item.color }}
                ></div>
                <p className="text-sm text-gray-400">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">40 MM AND UNDER</h2>
            <p className="text-lg text-gray-600">Perfectly sized timepieces for every wrist</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[1, 2, 3].map((item) => (
              <div key={item} className="text-center">
                <div className="relative h-64 mb-4 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                  <div className="w-40 h-40 border-4 border-omega-gold rounded-full"></div>
                </div>
                <h3 className="font-semibold text-lg mb-2">Compact Collection</h3>
                <p className="text-gray-600 text-sm mb-4">Elegant designs in smaller sizes</p>
                <button className="text-omega-gold font-semibold hover:underline">
                  Explore →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      
          <Footer />
          <ScrollToTop />
        </>
      )}
    </main>
  );
}
