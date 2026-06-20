import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const words = ["शुचिता", "परंपरा", "स्वाद", "विश्वास"];

export default function Preloader({ onComplete }) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Cycle words
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => {
        if (prev === words.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(onComplete, 800); // Wait for fade out animation
          }, 800);
          return prev;
        }
        return prev + 1;
      });
    }, 600);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: '#701013',
            zIndex: 9999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {/* Subtle gold noise texture overlay */}
          <div
            style={{
              position: 'absolute',
              top: 0, left: 0, width: '100%', height: '100%',
              backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(164, 30, 34, 0.4) 0%, rgba(30, 18, 12, 0.9) 100%)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />

          {/* SVG Mandala outline drawing itself */}
          <motion.div
            style={{
              position: 'absolute',
              width: '450px',
              height: '450px',
              maxWidth: '90vw',
              maxHeight: '90vw',
              zIndex: 2,
              opacity: 0.25,
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          >
            <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
              <motion.circle
                cx="50"
                cy="50"
                r="45"
                stroke="#D4AF37"
                strokeWidth="0.2"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              <motion.circle
                cx="50"
                cy="50"
                r="38"
                stroke="#D4AF37"
                strokeWidth="0.1"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
              />
              {/* Star-like inner patterns */}
              {[...Array(8)].map((_, i) => (
                <motion.line
                  key={i}
                  x1="50"
                  y1="50"
                  x2={50 + 38 * Math.cos((i * Math.PI) / 4)}
                  y2={50 + 38 * Math.sin((i * Math.PI) / 4)}
                  stroke="#D4AF37"
                  strokeWidth="0.1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
                />
              ))}
            </svg>
          </motion.div>

          {/* Content */}
          <div style={{ zIndex: 3, textAlign: 'center' }}>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              style={{
                fontFamily: "'Cinzel', serif",
                color: '#D4AF37',
                fontSize: '2.5rem',
                fontWeight: 900,
                letterSpacing: '0.2rem',
                marginBottom: '20px',
                textShadow: '0 0 20px rgba(212, 175, 55, 0.3)'
              }}
            >
              गणेश मिष्ठान
            </motion.div>

            <div style={{ height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentWordIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    fontFamily: "'Noto Sans Devanagari', sans-serif",
                    color: '#FFF6E9',
                    fontSize: '1.2rem',
                    letterSpacing: '0.3em',
                    fontWeight: 600
                  }}
                >
                  {words[currentWordIndex]}
                </motion.div>
              </AnimatePresence>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 1.5, duration: 1 }}
              style={{
                marginTop: '40px',
                fontFamily: "'Cinzel', serif",
                fontSize: '0.8rem',
                color: '#FFF6E9',
                letterSpacing: '0.3em'
              }}
            >
              ESTABLISHED 1955 • GORAKHPUR
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
