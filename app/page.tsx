'use client';

import { useState, useEffect } from 'react';
import IntroSliders from '@/components/IntroSliders';

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    // Check if user has seen intro before
    const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
    if (hasSeenIntro) {
      setShowIntro(false);
      // Redirect to shop if intro already seen
      window.location.href = '/shop';
    }
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem('hasSeenIntro', 'true');
    setShowIntro(false);
  };

  if (!showIntro) {
    return null;
  }

  return (
    <main className="min-h-screen">
      <IntroSliders onComplete={handleIntroComplete} />
    </main>
  );
}
