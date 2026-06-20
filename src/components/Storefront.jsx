import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import storefrontImg from '../assets/storefront.jpg';

gsap.registerPlugin(ScrollTrigger);

export default function Storefront() {
  const containerRef = useRef(null);
  const bgImageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Zoom & Parallax on storefront image
    gsap.fromTo(bgImageRef.current,
      { scale: 1.1, yPercent: -10 },
      {
        scale: 1.3,
        yPercent: 10,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      }
    );

    // Text slide up and fade
    gsap.fromTo(textRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 65%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  return (
    <section
      ref={containerRef}
      style={{
        position: 'relative',
        height: '80vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 8,
      }}
    >
      {/* Parallax Background Image */}
      <div
        ref={bgImageRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '120%', // larger height for parallax room
          backgroundImage: `url(${storefrontImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.4) contrast(1.1)',
          zIndex: 1,
        }}
      />

      {/* Cinematic Spotlight overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          background: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.1) 0%, rgba(30, 18, 12, 0.8) 100%)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* Glass sheen overlay reflection animation */}
      <div
        className="glass-shine"
        style={{
          position: 'absolute',
          top: 0,
          left: '-100%',
          width: '50%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.15), transparent)',
          transform: 'skewX(-25deg)',
          zIndex: 3,
          pointerEvents: 'none',
          animation: 'shine-effect 12s infinite linear',
        }}
      />

      {/* Frame border */}
      <div
        style={{
          position: 'absolute',
          top: '25px', left: '25px', right: '25px', bottom: '25px',
          border: '1px solid rgba(212, 175, 55, 0.3)',
          pointerEvents: 'none',
          zIndex: 4,
        }}
      />

      {/* Content */}
      <div
        ref={textRef}
        style={{
          position: 'relative',
          zIndex: 5,
          textAlign: 'center',
          padding: '0 20px',
          maxWidth: '800px',
        }}
      >
        <span
          className="font-hindi"
          style={{
            fontSize: '1.4rem',
            color: '#D4AF37',
            letterSpacing: '0.2em',
            display: 'block',
            marginBottom: '15px',
            textShadow: '0 2px 10px rgba(0,0,0,0.5)',
          }}
        >
          अविचल विश्वास • शाश्वत स्वाद
        </span>
        
        <h2
          style={{
            fontSize: 'clamp(2.2rem, 5vw, 4rem)',
            color: '#FFF6E9',
            fontFamily: "'Cinzel', serif",
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            lineHeight: 1.2,
            marginBottom: '20px',
            textShadow: '0 4px 15px rgba(0,0,0,0.9)',
          }}
        >
          Still Standing.<br />Still Trusted.<br />Still Serving.
        </h2>

        <p
          className="font-serif"
          style={{
            fontSize: '1.25rem',
            color: '#FFF6E9',
            opacity: 0.9,
            lineHeight: 1.6,
            textShadow: '0 2px 8px rgba(0,0,0,0.8)',
          }}
        >
          Located at the historic Ganesh Chowk, Golghar, Gorakhpur. Our storefront is not just a building; it is a portal to over seven decades of authentic culinary heritage.
        </p>
      </div>

      <style>{`
        @keyframes shine-effect {
          0% { left: -150%; }
          15% { left: 150%; }
          100% { left: 150%; }
        }
      `}</style>
    </section>
  );
}
