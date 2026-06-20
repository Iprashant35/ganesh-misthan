import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import logoImg from '../assets/logo.png';

export default function FinalHeritage() {
  const mandalaRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    // Continuous rotation of footer mandala
    gsap.to(mandalaRef.current, {
      rotate: -360,
      duration: 50,
      repeat: -1,
      ease: 'none'
    });

    // Subtle scale pulsing of logo
    gsap.fromTo(logoRef.current,
      { scale: 0.96 },
      {
        scale: 1.04,
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: 'power1.inOut'
      }
    );
  }, []);

  const handleVisit = () => {
    // Open Google Maps search for Ganesh Misthan Gorakhpur
    window.open('https://maps.google.com/?q=Ganesh+Misthan+Golghar+Gorakhpur', '_blank');
  };

  return (
    <footer
      style={{
        position: 'relative',
        backgroundColor: '#1E120C',
        backgroundImage: 'linear-gradient(to bottom, #701013 0%, #1E120C 100%)',
        padding: '100px 20px 40px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        zIndex: 8,
        borderTop: '1px solid rgba(212, 175, 55, 0.2)'
      }}
    >
      {/* Large Glowing Mandala behind logo */}
      <div
        ref={mandalaRef}
        style={{
          position: 'absolute',
          top: '10%',
          width: '500px',
          height: '500px',
          backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'%3E%3Ccircle cx=\'50\' cy=\'50\' r=\'45\' stroke=\'%23D4AF37\' stroke-width=\'0.15\' fill=\'none\' stroke-dasharray=\'0.5 1\'/%3E%3Ccircle cx=\'50\' cy=\'50\' r=\'38\' stroke=\'%23D4AF37\' stroke-width=\'0.08\' fill=\'none\'/%3E%3Ccircle cx=\'50\' cy=\'50\' r=\'25\' stroke=\'%23D4AF37\' stroke-width=\'0.1\' fill=\'none\' stroke-dasharray=\'2 2\'/%3E%3Cpath d=\'M50 5 L50 95 M5 50 L95 50\' stroke=\'%23D4AF37\' stroke-width=\'0.05\' opacity=\'0.3\'/%3E%3C/svg%3E")',
          opacity: 0.15,
          zIndex: 1,
          pointerEvents: 'none',
          transformOrigin: 'center'
        }}
      />

      {/* Floating Logo */}
      <div
        ref={logoRef}
        style={{
          position: 'relative',
          width: '200px',
          maxWidth: '50vw',
          marginBottom: '30px',
          zIndex: 2,
          filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.7))'
        }}
      >
        <img
          src={logoImg}
          alt="Ganesh Misthan Logo"
          style={{ width: '100%', height: 'auto' }}
        />
      </div>

      {/* Text Details */}
      <div style={{ position: 'relative', zIndex: 2, marginBottom: '40px' }}>
        <h2
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: '2rem',
            color: '#FFF6E9',
            fontWeight: 800,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '15px'
          }}
        >
          Ganesh Misthan
        </h2>

        <p
          className="font-serif"
          style={{
            fontSize: '1.4rem',
            color: '#D4AF37',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '10px'
          }}
        >
          Taste. Tradition. Trust.
        </p>

        <p
          style={{
            fontSize: '0.9rem',
            color: '#FFF6E9',
            opacity: 0.7,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginBottom: '35px'
          }}
        >
          Since 1955.
        </p>

        {/* CTA Button */}
        <div>
          <button
            className="btn-premium"
            onClick={handleVisit}
          >
            Visit Ganesh Misthan
          </button>
        </div>
      </div>

      {/* Footer Meta Details */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          borderTop: '1px solid rgba(255,246,233,0.1)',
          width: '100%',
          maxWidth: '800px',
          paddingTop: '30px',
          marginTop: '30px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '15px'
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px' }}>
          <span style={{ fontSize: '0.9rem', color: '#FFF6E9', opacity: 0.8 }}>
            <strong>Location:</strong> Ganesh Chowk, Golghar, Gorakhpur, India
          </span>
          <span style={{ fontSize: '0.9rem', color: '#FFF6E9', opacity: 0.8 }}>
            <strong>Contact:</strong> +91 551 2334455
          </span>
        </div>

        <p style={{ fontSize: '0.75rem', color: '#FFF6E9', opacity: 0.5, letterSpacing: '0.05em' }}>
          &copy; {new Date().getFullYear()} Ganesh Misthan. All Rights Reserved. Crafted with Purity & Honor.
        </p>
      </div>
    </footer>
  );
}
