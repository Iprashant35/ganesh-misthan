import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger globally in App
gsap.registerPlugin(ScrollTrigger);

// Components
import Preloader from './components/Preloader';
import Hero from './components/Hero';
import LegacyTransition from './components/LegacyTransition';
import HeritageStory from './components/HeritageStory';
import SignatureLaddu from './components/SignatureLaddu.jsx';
import TraditionalValues from './components/TraditionalValues';
import SignatureCollection from './components/SignatureCollection';
import ThreeGenerations from './components/ThreeGenerations';
import Storefront from './components/Storefront';
import FinalHeritage from './components/FinalHeritage';
import HeritageMusic from './components/HeritageMusic';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Buttery smooth momentum scrolling using Lenis
  useEffect(() => {
    if (isLoading) return; // Wait until loading completes

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    // Synchronize Lenis with GSAP ScrollTrigger
    lenis.on('scroll', () => {
      ScrollTrigger.update();
      window.dispatchEvent(new Event('scroll'));
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [isLoading]);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Preloader key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            style={{ width: '100%' }}
          >
            {/* Immersive Audio/Vibe toggle could go here, or just straight to layout */}
            <main>
              {/* 1. Fullscreen Hero Section (Scroll Zoom-through) */}
              <Hero />

              {/* 1.5. Legacy Transition Section (Emotional reviews, ink sketch, counters) */}
              <LegacyTransition />

              {/* 2. Heritage Story Timeline Section (with integrated full-screen Heritage Stamp animation) */}
              <HeritageStory />

              {/* 3. Signature rotating Laddu & Fly-in Ingredients Centerpiece */}
              <SignatureLaddu />

              {/* 4. Traditional Values cards */}
              <TraditionalValues />

              {/* 5. Signature Collection Menu Showcase */}
              <SignatureCollection />

              {/* 6. Three Generations Family Legacy Thread */}
              <ThreeGenerations />

              {/* 7. Storefront Parallax View */}
              <Storefront />

              {/* 8. Final Heritage branding & maps link */}
              <FinalHeritage />

              {/* Floating Audio Ambient Synthesizer Button */}
              <HeritageMusic />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
