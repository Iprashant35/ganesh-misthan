import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const valuesData = [
  {
    title: "Pure Desi Ghee",
    hindi: "शुद्ध देसी घी",
    description: "Prepared exclusively using the finest quality milk-fat Desi Ghee, ensuring rich aroma and unmatched taste.",
    sealChar: "घी"
  },
  {
    title: "No Onion",
    hindi: "बिना प्याज",
    description: "Honoring traditional Satvik principles. Our foods are prepared entirely without any use of onions.",
    sealChar: "शु"
  },
  {
    title: "No Garlic",
    hindi: "बिना लहसुन",
    description: "Completely garlic-free cooking, preserving spiritual purity and traditional flavors in every dish.",
    sealChar: "चि"
  },
  {
    title: "Traditional Recipes",
    hindi: "पुरातन विधि",
    description: "Handcrafted secrets preserved since 1955. Time-tested proportions that evoke absolute nostalgia.",
    sealChar: "वि"
  },
  {
    title: "Pure Vegetarian",
    hindi: "पूर्ण शाकाहारी",
    description: "A 100% vegetarian establishment adhering to strict hygiene and absolute purity guidelines.",
    sealChar: "शा"
  },
  {
    title: "Family Legacy",
    hindi: "पारिवारिक धरोहर",
    description: "Over 70 years and three generations of culinary devotion, honesty, and hospitality.",
    sealChar: "प"
  }
];

export default function TraditionalValues() {
  useEffect(() => {
    // Animate cards entry
    const cards = gsap.utils.toArray('.value-card');
    cards.forEach((card, index) => {
      gsap.fromTo(card,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: index * 0.1,
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          }
        }
      );

      // Wax stamp animation trigger
      const seal = card.querySelector('.wax-seal');
      gsap.fromTo(seal,
        { scale: 3, opacity: 0, rotate: -45 },
        {
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.6,
          delay: (index * 0.1) + 0.4,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse",
          }
        }
      );
    });
  }, []);

  return (
    <section
      className="bg-parchment-texture section-padding"
      style={{
        position: 'relative',
        minHeight: '100vh',
        zIndex: 8,
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '75px' }}>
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
            हमारे मूल्य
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
            Our Sacred Traditional Values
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

        {/* Values Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '30px',
            padding: '10px'
          }}
        >
          {valuesData.map((val, idx) => (
            <div
              key={idx}
              className="value-card"
              style={{
                backgroundColor: '#FFFBF5',
                border: '1px solid rgba(212, 175, 55, 0.25)',
                padding: '40px 30px',
                borderRadius: '8px',
                textAlign: 'center',
                boxShadow: '0 10px 30px rgba(74, 47, 32, 0.05)',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.borderColor = '#A41E22';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(164, 30, 34, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.25)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(74, 47, 32, 0.05)';
              }}
            >
              {/* Subtle double borders inner */}
              <div style={{
                position: 'absolute',
                top: '8px', left: '8px', right: '8px', bottom: '8px',
                border: '1px dashed rgba(212, 175, 55, 0.3)',
                pointerEvents: 'none'
              }} />

              {/* Wax Seal Stamped Icon */}
              <div className="wax-seal">
                <div className="wax-seal-inner">
                  <span className="wax-seal-logo font-hindi">{val.sealChar}</span>
                </div>
              </div>

              {/* Text */}
              <span
                className="font-hindi"
                style={{
                  fontSize: '0.9rem',
                  color: '#A41E22',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  display: 'block',
                  marginBottom: '6px'
                }}
              >
                {val.hindi}
              </span>
              <h3
                style={{
                  fontSize: '1.4rem',
                  color: '#4A2F20',
                  fontWeight: 700,
                  marginBottom: '15px',
                  fontFamily: "'Cinzel', serif"
                }}
              >
                {val.title}
              </h3>
              <p
                className="font-serif"
                style={{
                  fontSize: '1.05rem',
                  color: '#4A2F20',
                  lineHeight: 1.6,
                  opacity: 0.85
                }}
              >
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
