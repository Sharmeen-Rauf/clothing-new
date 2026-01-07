'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface VideoHeroProps {
  title: string;
  subtitle: string;
  videoId?: string;
}

export default function VideoHero({ title, subtitle, videoId }: VideoHeroProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="relative h-[600px] overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-10"></div>
      
      {/* Video Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black">
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="w-96 h-96 border-4 border-omega-gold/20 rounded-full"
          >
            <div className="w-full h-full border-4 border-omega-gold/10 rounded-full"></div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-20 h-full flex items-center">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4">{title}</h2>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">{subtitle}</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-3 px-8 py-4 bg-omega-gold text-black font-semibold rounded-lg hover:bg-yellow-500 transition-colors"
            >
              <span>{isPlaying ? '⏸️' : '▶️'}</span>
              <span>{isPlaying ? 'Pause' : 'Play Video'}</span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

