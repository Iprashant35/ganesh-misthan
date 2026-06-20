import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ladduImg from '../assets/boondi_laddu.png';

gsap.registerPlugin(ScrollTrigger);

const ingredientsList = [
  { id: 'ghee', name: 'Desi Ghee', description: 'Pure clarifying butter', side: 'left', top: '15%' },
  { id: 'besan', name: 'Premium Besan', description: 'Coarse gram flour', side: 'right', top: '25%' },
  { id: 'tradition', name: 'Secret Tradition', description: 'Recipes of 1955', side: 'left', top: '65%' },
  { id: 'generations', name: 'Three Generations', description: 'Preserved with love', side: 'right', top: '75%' }
];

export default function SignatureLaddu() {
  const containerRef = useRef(null);
  const ladduRef = useRef(null);
  const rayRef = useRef(null);

  useEffect(() => {
    // 1. Laddu rotation on scroll
    gsap.fromTo(ladduRef.current,
      { rotate: 0, scale: 0.9 },
      {
        rotate: 360,
        scale: 1.15,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2
        }
      }
    );

    // 2. Light rays rotating slowly
    gsap.to(rayRef.current, {
      rotate: 360,
      duration: 30,
      repeat: -1,
      ease: 'linear'
    });

    // 3. MatchMedia for responsive animations
    let mm = gsap.matchMedia();

    mm.add("(min-width: 1025px)", () => {
      // Desktop: Fly-in from left and right sides
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          end: 'center 45%',
          scrub: 1.5,
        }
      });

      timeline
        .fromTo('.ingredient-left', 
          { x: '-150%', opacity: 0, scale: 0.7 },
          { x: '0%', opacity: 1, scale: 1, ease: 'power2.out' },
          0
        )
        .fromTo('.ingredient-right', 
          { x: '150%', opacity: 0, scale: 0.7 },
          { x: '0%', opacity: 1, scale: 1, ease: 'power2.out' },
          0
        );
    });

    mm.add("(max-width: 1024px)", () => {
      // Mobile: Simple fade-in and slide-up from bottom
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'center 50%',
          scrub: 1.2,
        }
      });

      timeline
        .fromTo('.ingredient-left, .ingredient-right', 
          { y: 50, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.15, ease: 'power2.out' },
          0
        );
    });

    // 4. Subtle particles flying into laddu
    const pTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 40%',
        end: 'bottom top',
        scrub: 1,
      }
    });
    
    pTimeline.to('.particle-dot', {
      x: 0,
      y: 0,
      opacity: 0,
      scale: 0.2,
      stagger: 0.05,
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="bg-dark-texture section-padding"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        zIndex: 9
      }}
    >
      {/* Background Radial Glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '80vw',
        height: '80vw',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(164, 30, 34, 0.25) 0%, rgba(30, 18, 12, 0) 70%)',
        zIndex: 1,
        pointerEvents: 'none'
      }} />

      {/* Headline Content */}
      <div style={{ textAlign: 'center', marginBottom: '60px', zIndex: 5, position: 'relative' }}>
        <span
          className="font-hindi"
          style={{
            fontSize: '1.3rem',
            color: '#D4AF37',
            letterSpacing: '0.2em',
            display: 'block',
            marginBottom: '10px'
          }}
        >
          हमारी पहचान
        </span>
        <h2
          style={{
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            color: '#FFF6E9',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '15px'
          }}
        >
          The Laddu That Became Our Identity
        </h2>
        <div
          style={{
            width: '80px',
            height: '2px',
            backgroundColor: '#D4AF37',
            margin: '0 auto'
          }}
        />
        <p
          className="font-serif"
          style={{
            fontSize: '1.25rem',
            color: '#FFF6E9',
            opacity: 0.8,
            maxWidth: '700px',
            margin: '20px auto 0',
            lineHeight: 1.6
          }}
        >
          Crafted with pure Desi Ghee, premium gram flour, and secrets passed down through three generations, each Ganesh Laddu is a bite of history.
        </p>
      </div>

      {/* Core Centerpiece Layout */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1200px',
          height: '600px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 4
        }}
      >
        {/* Light rays background */}
        <div
          ref={rayRef}
          style={{
            position: 'absolute',
            width: '600px',
            height: '600px',
            maxWidth: '100%',
            maxHeight: '100%',
            opacity: 0.1,
            zIndex: 1,
            pointerEvents: 'none'
          }}
        >
          <svg viewBox="0 0 100 100" fill="#D4AF37" style={{ width: '100%', height: '100%' }}>
            {[...Array(24)].map((_, i) => (
              <polygon
                key={i}
                points="50,50 47,0 53,0"
                transform={`rotate(${i * 15} 50 50)`}
              />
            ))}
          </svg>
        </div>

        {/* Central Rotating Laddu Image */}
        <div
          ref={ladduRef}
          style={{
            position: 'relative',
            width: '380px',
            height: '380px',
            maxWidth: '75vw',
            maxHeight: '75vw',
            zIndex: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            filter: 'drop-shadow(0 15px 35px rgba(0, 0, 0, 0.85)) drop-shadow(0 0 30px rgba(212, 175, 55, 0.2))',
          }}
        >
          <img
            src={ladduImg}
            alt="Signature Boondi Laddu"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain'
            }}
          />
        </div>

        {/* Floating ingredient particles flying in (SVG shapes scattering) */}
        <div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            top: 0,
            left: 0,
            zIndex: 2,
            pointerEvents: 'none'
          }}
        >
          {/* Cardamom Pod left */}
          <div className="particle-dot" style={{ position: 'absolute', top: '15%', left: '20%', transform: 'translate(100px, 150px)', transition: 'all 0.5s' }}>
            <span style={{ fontSize: '1.5rem', filter: 'drop-shadow(0 0 5px gold)' }}>🌟</span>
          </div>
          {/* Saffron Strand right */}
          <div className="particle-dot" style={{ position: 'absolute', top: '25%', right: '15%', transform: 'translate(-120px, 100px)', transition: 'all 0.5s' }}>
            <span style={{ fontSize: '1.2rem', color: '#D4AF37' }}>🍂</span>
          </div>
          {/* Almond piece left */}
          <div className="particle-dot" style={{ position: 'absolute', bottom: '20%', left: '18%', transform: 'translate(150px, -100px)', transition: 'all 0.5s' }}>
            <span style={{ fontSize: '1.4rem' }}>⭐</span>
          </div>
          {/* Pistachio slice right */}
          <div className="particle-dot" style={{ position: 'absolute', bottom: '25%', right: '22%', transform: 'translate(-140px, -80px)', transition: 'all 0.5s' }}>
            <span style={{ fontSize: '1.3rem' }}>✨</span>
          </div>
        </div>

        {/* Left Side Ingredients Cards */}
        <div
          style={{
            position: 'absolute',
            left: '10%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
            width: '280px',
            zIndex: 4,
            pointerEvents: 'none'
          }}
        >
          {ingredientsList.filter(i => i.side === 'left').map((ing) => (
            <div
              key={ing.id}
              className="ingredient-left"
              style={{
                backgroundColor: 'rgba(30, 18, 12, 0.85)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                padding: '20px',
                borderRadius: '6px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                textAlign: 'right',
                pointerEvents: 'auto',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#FFF6E9'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.3)'; }}
            >
              <h4 style={{ color: '#D4AF37', fontSize: '1.2rem', marginBottom: '5px' }}>{ing.name}</h4>
              <p style={{ color: '#FFF6E9', fontSize: '0.85rem', opacity: 0.8 }}>{ing.description}</p>
            </div>
          ))}
        </div>

        {/* Right Side Ingredients Cards */}
        <div
          style={{
            position: 'absolute',
            right: '10%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
            width: '280px',
            zIndex: 4,
            pointerEvents: 'none'
          }}
        >
          {ingredientsList.filter(i => i.side === 'right').map((ing) => (
            <div
              key={ing.id}
              className="ingredient-right"
              style={{
                backgroundColor: 'rgba(30, 18, 12, 0.85)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                padding: '20px',
                borderRadius: '6px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                textAlign: 'left',
                pointerEvents: 'auto',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#FFF6E9'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.3)'; }}
            >
              <h4 style={{ color: '#D4AF37', fontSize: '1.2rem', marginBottom: '5px' }}>{ing.name}</h4>
              <p style={{ color: '#FFF6E9', fontSize: '0.85rem', opacity: 0.8 }}>{ing.description}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          /* Stack layout for tablets and mobile */
          .ingredient-left, .ingredient-right {
            position: static !important;
            width: 100% !important;
            text-align: center !important;
            margin-bottom: 15px;
          }
          div[style*="max-width: 1200px"] {
            height: auto !important;
            flex-direction: column !important;
          }
          div[style*="justify-content: space-around"] {
            position: static !important;
            width: 90% !important;
            height: auto !important;
            margin-top: 20px;
          }
        }
      `}</style>
    </section>
  );
}
