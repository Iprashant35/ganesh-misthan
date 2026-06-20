import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const generations = [
  {
    era: "First Generation (1955)",
    role: "The Visionary Founder",
    hindi: "संस्थापक पीढ़ी",
    name: "Shri Madan Lal Jalan",
    description: "Laid the foundation stone of Ganesh Misthan on the bedrock of absolute purity. He vowed never to compromise on raw materials, using only the finest home-churned Desi Ghee and strictly prohibiting onion and garlic in the kitchen to preserve Satvik sanctitude.",
    icon: "🏮"
  },
  {
    era: "Second Generation",
    role: "The Custodian of Purity",
    hindi: "विकास और संरक्षण",
    name: "Shri Pramod Kumar Jalan",
    description: "Expanded the sweet counter into the iconic family restaurant destination of Gorakhpur. He institutionalized the family's secret recipes and made Ganesh Misthan a benchmark of hygiene and trust for generations of food lovers.",
    icon: "🔱"
  },
  {
    era: "Third Generation (Today)",
    role: "The Modern Legacy Custodian",
    hindi: "आधुनिक पीढ़ी",
    name: "The Jalan Successors",
    description: "Bringing modern culinary standards and aesthetic packaging while keeping the original flame burning. They ensure that every single Laddu and dish preserves the exact signature taste, texture, and devotion crafted in 1955.",
    icon: "⚜️"
  }
];

export default function ThreeGenerations() {
  const containerRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    // 1. Animated connecting golden thread path length calculation
    const path = pathRef.current;
    if (path) {
      const length = path.getTotalLength();
      gsap.fromTo(path,
        { strokeDasharray: length, strokeDashoffset: length },
        {
          strokeDashoffset: 0,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            end: "bottom 70%",
            scrub: 1.5,
          }
        }
      );
    }

    // 2. Animate profiles with parallax stagger
    const profiles = gsap.utils.toArray('.gen-profile');
    profiles.forEach((prof, idx) => {
      gsap.fromTo(prof,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          scrollTrigger: {
            trigger: prof,
            start: "top 80%",
            toggleActions: "play none none reverse",
          }
        }
      );
    });
  }, []);

  return (
    <section
      ref={containerRef}
      className="bg-parchment-texture section-padding"
      style={{
        position: 'relative',
        minHeight: '100vh',
        zIndex: 8,
        overflow: 'hidden'
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '80px', position: 'relative', zIndex: 3 }}>
          <span
            className="font-hindi"
            style={{
              fontSize: '1.25rem',
              color: '#A41E22',
              letterSpacing: '0.2em',
              display: 'block',
              marginBottom: '10px'
            }}
          >
            पीढ़ियों का विश्वास
          </span>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              color: '#4A2F20',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '15px'
            }}
          >
            Three Generations. One Commitment.
          </h2>
          <div
            style={{
              width: '100px',
              height: '2px',
              backgroundColor: '#D4AF37',
              margin: '0 auto'
            }}
          />
        </div>

        {/* Connecting SVG Glowing Thread - Desktop only */}
        <div
          style={{
            position: 'absolute',
            top: '250px',
            left: 0,
            width: '100%',
            height: '250px',
            zIndex: 1,
            pointerEvents: 'none',
            display: window.innerWidth <= 768 ? 'none' : 'block'
          }}
        >
          <svg width="100%" height="100%" viewBox="0 0 1000 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              ref={pathRef}
              d="M 166 100 C 330 300, 330 -100, 500 100 C 660 300, 660 -100, 833 100"
              stroke="url(#glowGradient)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="10 5"
            />
            <defs>
              <linearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#A41E22" />
                <stop offset="50%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#A41E22" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Generation Profiles Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '50px',
            position: 'relative',
            zIndex: 2,
            padding: '10px'
          }}
        >
          {generations.map((gen, idx) => (
            <div
              key={idx}
              className="gen-profile"
              style={{
                backgroundColor: '#FFFBF5',
                border: '1px solid rgba(74, 47, 32, 0.1)',
                boxShadow: '0 15px 35px rgba(74, 47, 32, 0.06)',
                borderRadius: '8px',
                padding: '40px 30px',
                textAlign: 'center',
                position: 'relative',
                transition: 'all 0.4s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 25px 50px rgba(164, 30, 34, 0.08)';
                e.currentTarget.style.borderColor = 'rgba(164, 30, 34, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(74, 47, 32, 0.06)';
                e.currentTarget.style.borderColor = 'rgba(74, 47, 32, 0.1)';
              }}
            >
              {/* Double border inside */}
              <div style={{
                position: 'absolute',
                top: '10px', left: '10px', right: '10px', bottom: '10px',
                border: '1px dashed rgba(212, 175, 55, 0.25)',
                pointerEvents: 'none'
              }} />

              {/* Generation Icon / Portrait Circle */}
              <div
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  backgroundColor: '#FFF6E9',
                  border: '2px solid #D4AF37',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
                  margin: '0 auto 25px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  position: 'relative',
                  zIndex: 2
                }}
              >
                {gen.icon}
                <div style={{
                  position: 'absolute',
                  top: '-4px', right: '-4px',
                  width: '24px', height: '24px',
                  borderRadius: '50%',
                  backgroundColor: '#A41E22',
                  border: '1px solid #D4AF37',
                  color: '#FFF6E9',
                  fontSize: '0.8rem',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {idx + 1}
                </div>
              </div>

              {/* Details */}
              <span
                className="font-hindi"
                style={{
                  fontSize: '0.85rem',
                  color: '#A41E22',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  display: 'block',
                  marginBottom: '5px'
                }}
              >
                {gen.hindi}
              </span>
              
              <h3 style={{ fontSize: '1.45rem', color: '#4A2F20', fontWeight: 700, fontFamily: "'Cinzel', serif" }}>
                {gen.name}
              </h3>
              
              <span
                className="font-serif"
                style={{
                  fontSize: '1rem',
                  color: '#D4AF37',
                  letterSpacing: '0.05em',
                  fontStyle: 'italic',
                  display: 'block',
                  marginBottom: '20px'
                }}
              >
                {gen.era} &bull; {gen.role}
              </span>

              <p
                className="font-serif"
                style={{
                  fontSize: '1.05rem',
                  color: '#4A2F20',
                  lineHeight: 1.6,
                  opacity: 0.85
                }}
              >
                {gen.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
