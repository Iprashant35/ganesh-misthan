import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const countersData = [
  { id: 'years', target: 70, label: "Years of Legacy", suffix: "+", hindi: "७०+ वर्षों की विरासत" },
  { id: 'reviews', target: 3000, label: "Happy Reviews", suffix: "+", hindi: "३०००+ संतुष्ट ग्राहक" },
  { id: 'gens', target: 3, label: "Generations", suffix: "", hindi: "३ पीढ़ियां" },
  { id: 'memories', target: 1000000, label: "Sweet Memories", suffix: "+", hindi: "असंख्य मीठी यादें" }
];

export default function CustomerTrust() {
  const containerRef = useRef(null);

  useEffect(() => {
    const counters = gsap.utils.toArray('.counter-number');
    
    counters.forEach((counter) => {
      const targetVal = parseInt(counter.getAttribute('data-target'), 10);
      const isLarge = targetVal >= 1000000;
      
      const countObj = { val: 0 };
      
      gsap.to(countObj, {
        val: targetVal,
        duration: 2.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: counter,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        onUpdate: () => {
          if (isLarge) {
            // format as 1 Million or 10 Lakhs, or just standard formatting
            counter.innerText = "Countless";
          } else {
            // standard numbers
            counter.innerText = Math.floor(countObj.val).toLocaleString();
          }
        }
      });
    });
  }, []);

  return (
    <section
      ref={containerRef}
      className="bg-parchment-texture"
      style={{
        padding: '80px 20px',
        position: 'relative',
        zIndex: 8,
        borderBottom: '1px solid rgba(74, 47, 32, 0.1)',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '40px',
          textAlign: 'center',
        }}
      >
        {countersData.map((ctr) => (
          <div
            key={ctr.id}
            style={{
              padding: '20px',
              position: 'relative',
            }}
          >
            {/* Subtle background glow */}
            <div style={{
              position: 'absolute',
              top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              width: '120px', height: '120px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)',
              zIndex: 1
            }} />

            <span
              className="font-hindi"
              style={{
                fontSize: '0.85rem',
                color: '#A41E22',
                fontWeight: 600,
                letterSpacing: '0.1em',
                display: 'block',
                marginBottom: '5px',
                position: 'relative',
                zIndex: 2
              }}
            >
              {ctr.hindi}
            </span>

            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'center',
                color: '#4A2F20',
                position: 'relative',
                zIndex: 2
              }}
            >
              <h3
                className="counter-number"
                data-target={ctr.target}
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
                  fontFamily: "'Cinzel', serif",
                  fontWeight: 900,
                  lineHeight: 1,
                }}
              >
                0
              </h3>
              <span
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                  fontFamily: "'Cinzel', serif",
                  fontWeight: 900,
                  color: '#D4AF37',
                  marginLeft: '2px'
                }}
              >
                {ctr.suffix}
              </span>
            </div>

            <p
              className="font-serif"
              style={{
                fontSize: '1.1rem',
                color: '#4A2F20',
                opacity: 0.8,
                marginTop: '8px',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                position: 'relative',
                zIndex: 2
              }}
            >
              {ctr.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
