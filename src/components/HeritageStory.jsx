import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const storyEvents = [
  {
    year: "1955",
    title: "The Humble Beginning",
    hindi: "आरंभ",
    description: "Shri Madan Lal Jalan starts a humble tea and snacks shop in the heart of Gorakhpur, laying the foundation of trust, quality, and purity that would define Ganesh Misthan.",
    illustration: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '80px', height: '80px', opacity: 0.85 }}>
        <path d="M50 20v60M20 50h60" stroke="#A41E22" strokeWidth="2" strokeLinecap="round" />
        <circle cx="50" cy="50" r="15" stroke="#D4AF37" strokeWidth="1.5" />
        <path d="M35 35l30 30M35 65l30-30" stroke="#4A2F20" strokeWidth="1" strokeDasharray="2 2" />
      </svg>
    )
  },
  {
    year: "1980s",
    title: "Sweet Expansion",
    hindi: "मिठास का विस्तार",
    description: "Venturing into traditional Indian sweets, capturing the hearts of Gorakhpur with signature Boondi Laddus, Kaju Katlis, and standard Desi Ghee preparations.",
    illustration: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '80px', height: '80px', opacity: 0.85 }}>
        <circle cx="50" cy="50" r="30" fill="none" stroke="#D4AF37" strokeWidth="2" />
        <path d="M50 30a20 20 0 1 1 0 40 20 20 0 0 1 0-40z" stroke="#A41E22" strokeWidth="1.5" />
        <path d="M50 10v10M50 80v10M10 50h10M80 50h10" stroke="#4A2F20" strokeWidth="1.5" />
      </svg>
    )
  },
  {
    year: "2000s",
    title: "A Trusted Destination",
    hindi: "एक अटूट विश्वास",
    description: "Expanding into a premium multi-cuisine family restaurant, becoming a household name synonymous with pure, hygienic, vegetarian dining (no onion, no garlic).",
    illustration: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '80px', height: '80px', opacity: 0.85 }}>
        <rect x="25" y="25" width="50" height="50" rx="4" stroke="#4A2F20" strokeWidth="2" />
        <path d="M50 25v50M25 50h50" stroke="#D4AF37" strokeWidth="1" />
        <circle cx="50" cy="50" r="10" fill="#A41E22" />
      </svg>
    )
  },
  {
    year: "Today",
    title: "Legacy Preserved",
    hindi: "परंपरा आज भी",
    description: "Three generations of the Jalan family serving authentic recipes, safeguarding the heritage of taste, purity, and trust while embracing the future.",
    illustration: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '80px', height: '80px', opacity: 0.85 }}>
        <path d="M50 15c-19.33 0-35 15.67-35 35s15.67 35 35 35 35-15.67 35-35-15.67-35-35-35zm0 10c13.8 0 25 11.2 25 25S63.8 75 50 75 25 63.8 25 50s11.2-25 25-25z" fill="#D4AF37" />
        <path d="M50 35v30" stroke="#A41E22" strokeWidth="3" strokeLinecap="round" />
        <path d="M35 50h30" stroke="#A41E22" strokeWidth="3" strokeLinecap="round" />
      </svg>
    )
  }
];

export default function HeritageStory() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const containerRef = useRef(null);
  const waxStampRef = useRef(null);
  const stampOverlayRef = useRef(null);
  const stampOutlineRef = useRef(null);
  const dustCanvasRef = useRef(null);

  const dustAnimationId = useRef(null);
  const activeShake = useRef(null);

  useEffect(() => {
    // 1. Unified Cinematic ScrollTrigger Timeline
    // This pins the section and drives the wax seal stamping, wiggling, and scaling down to become the first timeline node
    const mainTl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=2200", // Pinned scroll length
        pin: true,
        pinSpacing: true,
        scrub: 1.2, // scrub coordinates everything with the scrollbar
        invalidateOnRefresh: true, // Recalculates docking coordinates on layout/font resize
      }
    });

    // A. Outline emerges
    mainTl.fromTo(stampOutlineRef.current,
      { opacity: 0, scale: 1.4 },
      { opacity: 0.45, scale: 1, ease: "power1.out" }
    );

    // Subtitle Text emerges
    mainTl.fromTo('.stamp-subtitle-txt',
      { opacity: 0, y: 15 },
      { opacity: 0.7, y: 0, ease: "power1.out" },
      "<" // Start at the same time as the outline emerges
    );

    // B. Wax Stamp dramatically stamps down from above
    mainTl.to(waxStampRef.current, {
      opacity: 1,
      scale: 1,
      ease: "back.out(1.2)",
      onStart: () => {
        // Prevent duplicate shake tweens
        if (!activeShake.current || !activeShake.current.isActive()) {
          activeShake.current = gsap.to('.story-shaker', {
            x: "random(-8, 8)",
            y: "random(-8, 8)",
            duration: 0.04,
            repeat: 10,
            yoyo: true,
            onComplete: () => {
              gsap.set('.story-shaker', { x: 0, y: 0 });
            }
          });
        }

        // Throttle sound trigger
        const now = Date.now();
        if (window.playHeritageBell && (!window.lastBellTime || now - window.lastBellTime > 2000)) {
          window.playHeritageBell();
          window.lastBellTime = now;
        }

        // Trigger dust canvas particles burst
        createDustBurst();
      }
    });

    // C. Seal sits fullscreen, then scales down and translates down to become the 1955 node
    mainTl.to(waxStampRef.current, {
      scale: 0.32,
      y: () => {
        const target = document.getElementById('wax-seal-dock-target');
        const section = sectionRef.current;
        if (target && section) {
          const targetRect = target.getBoundingClientRect();
          const sectionRect = section.getBoundingClientRect();
          const distanceToNode = targetRect.top - sectionRect.top + (targetRect.height / 2);
          return distanceToNode - (window.innerHeight / 2);
        }
        return window.innerWidth <= 768 ? 80 : 130;
      },
      ease: "power2.inOut",
      delay: 0.8
    });

    // D. Faint outline and subtitle text fade out as stamp shrinks
    mainTl.to(stampOutlineRef.current, {
      opacity: 0,
      scale: 0.6,
      ease: "power2.inOut"
    }, "-=0.5");

    mainTl.to('.stamp-subtitle-txt', {
      opacity: 0,
      y: -15,
      ease: "power2.inOut"
    }, "-=0.5");

    // E. Stamp overlay background goes to transparent to reveal timeline
    mainTl.to('.stamp-overlay-bg', {
      opacity: 0,
      ease: "power1.inOut"
    }, "-=0.5");

    mainTl.to(stampOverlayRef.current, {
      pointerEvents: "none"
    }, "-=0.5");

    // F. Grow the central gold thread line
    mainTl.fromTo(lineRef.current,
      { scaleY: 0 },
      { scaleY: 1, transformOrigin: "top center", ease: "none" }
    , "-=0.2");

    // G. Reveal timeline milestones stagger
    const cards = gsap.utils.toArray('.timeline-card');
    cards.forEach((card, idx) => {
      mainTl.fromTo(card,
        { opacity: 0, y: 50, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, ease: "power2.out" }
      , "-=0.3");
    });

    // Dust particles helper
    function createDustBurst() {
      const canvas = dustCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const particles = [];

      // Cancel any running dust loops to avoid memory choke
      if (dustAnimationId.current) {
        cancelAnimationFrame(dustAnimationId.current);
      }

      class DustParticle {
        constructor() {
          this.x = centerX;
          this.y = centerY;
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 9 + 4;
          this.vx = Math.cos(angle) * speed;
          this.vy = Math.sin(angle) * speed;
          this.size = Math.random() * 3 + 1;
          this.color = Math.random() > 0.4 ? '#D4AF37' : '#C22F33';
          this.opacity = 1;
          this.gravity = 0.08;
        }
        update() {
          this.x += this.vx;
          this.y += this.vy;
          this.vy += this.gravity;
          this.opacity -= 0.025;
        }
        draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fillStyle = this.color;
          ctx.globalAlpha = this.opacity;
          ctx.fill();
        }
      }

      for (let i = 0; i < 50; i++) {
        particles.push(new DustParticle());
      }

      function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let active = false;
        particles.forEach((p) => {
          if (p.opacity > 0) {
            p.update();
            p.draw();
            active = true;
          }
        });
        if (active) {
          dustAnimationId.current = requestAnimationFrame(draw);
        } else {
          dustAnimationId.current = null;
        }
      }
      ctx.globalAlpha = 1;
      draw();
    }

    return () => {
      if (dustAnimationId.current) {
        cancelAnimationFrame(dustAnimationId.current);
      }
      if (activeShake.current) {
        activeShake.current.kill();
      }
      mainTl.kill();
    };
  }, []);

  return (
    <section
      id="heritage-story"
      ref={sectionRef}
      className="bg-parchment-texture section-padding story-shaker"
      style={{
        position: 'relative',
        minHeight: '100vh',
        overflow: 'hidden',
        zIndex: 9,
      }}
    >
      {/* 1. Cinematic Heritage Stamp Overlay (Absolute background block fading to reveal timeline) */}
      <div
        ref={stampOverlayRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          zIndex: 15,
          pointerEvents: 'all',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <div
          className="stamp-overlay-bg"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: '#FFF6E9',
            backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.7) 0%, rgba(245,230,204,0.4) 100%)',
            zIndex: 1
          }}
        />

        {/* Floating particles burst canvas */}
        <canvas
          ref={dustCanvasRef}
          style={{
            position: 'absolute',
            top: 0, left: 0, width: '100%', height: '100%',
            pointerEvents: 'none',
            zIndex: 2
          }}
        />

        {/* Centered Stamping Objects Container */}
        <div
          style={{
            position: 'relative',
            zIndex: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            width: '300px',
            height: '380px'
          }}
        >
          {/* Stamp Outline */}
          <div
            ref={stampOutlineRef}
            style={{
              position: 'absolute',
              width: '280px',
              height: '280px',
              border: '2px dashed rgba(212, 175, 55, 0.45)',
              borderRadius: '50%',
              opacity: 0
            }}
          />

          {/* Embossed Wax Stamp SVG (Scales down and docks into timeline) */}
          <div
            ref={waxStampRef}
            style={{
              width: '260px',
              height: '260px',
              opacity: 0,
              transform: 'scale(3)', // Stamp impact scaling
              filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.6))'
            }}
          >
            <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%' }}>
              <defs>
                <radialGradient id="waxGrad" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#C22F33" />
                  <stop offset="70%" stopColor="#8A1518" />
                  <stop offset="100%" stopColor="#4A0B0D" />
                </radialGradient>
                <filter id="emboss" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodColor="#000000" floodOpacity="0.65" />
                </filter>
                <path id="txtTop" d="M 30 100 A 70 70 0 0 1 170 100" fill="none" />
                <path id="txtBottom" d="M 170 100 A 70 70 0 0 1 30 100" fill="none" />
              </defs>

              {/* HANDCRAFTED UNEVEN WAX SEAL BODY */}
              <path
                d="M 100 12 
                   C 118 10, 134 16, 149 26 
                   C 162 34, 176 48, 183 63 
                   C 192 78, 188 98, 187 114 
                   C 186 132, 178 149, 166 161 
                   C 152 176, 133 186, 114 188 
                   C 96 190, 77 186, 61 179 
                   C 46 172, 29 161, 21 146 
                   C 12 130, 10 110, 11 92 
                   C 12 74, 21 57, 33 44 
                   C 47 30, 64 19, 82 14 Z"
                fill="url(#waxGrad)"
                filter="url(#emboss)"
              />

              {/* Inner concentric gold rings */}
              <circle cx="100" cy="100" r="68" stroke="#D4AF37" strokeWidth="0.8" fill="none" strokeDasharray="3 1.5" />
              <circle cx="100" cy="100" r="64" stroke="#D4AF37" strokeWidth="0.5" fill="none" />

              {/* Embossed Text */}
              <text fill="#D4AF37" fontSize="7.5" fontFamily="'Cinzel', serif" letterSpacing="1.2">
                <textPath href="#txtTop" startOffset="50%" textAnchor="middle">
                  GANESH MISTHAN &bull; GORAKHPUR
                </textPath>
              </text>
              <text fill="#D4AF37" fontSize="6.5" fontFamily="'Cinzel', serif" letterSpacing="0.8">
                <textPath href="#txtBottom" startOffset="50%" textAnchor="middle">
                  TRADITION &bull; PURITY &bull; TRUST
                </textPath>
              </text>

              {/* Central Lotus Motif */}
              <g transform="translate(100, 105) scale(0.38)">
                <path d="M 0 -35 C 10 -20, 20 -10, 0 15 C -20 -10, -10 -20, 0 -35 Z" fill="#D4AF37" opacity="0.9" />
                <path d="M 0 -35 C 25 -25, 30 -5, 10 10 C -10 -5, -25 -25, 0 -35 Z" fill="#D4AF37" opacity="0.6" />
                <path d="M -10 -15 C -30 -15, -35 5, -15 15 C 5 5, -10 -15, -10 -15 Z" fill="#D4AF37" opacity="0.7" />
                <path d="M 10 -15 C 30 -15, 35 5, 15 15 C -5 5, 10 -15, 10 -15 Z" fill="#D4AF37" opacity="0.7" />
              </g>

              {/* Seal Date */}
              <text x="100" y="132" fill="#D4AF37" fontSize="7" fontFamily="'Cinzel', serif" textAnchor="middle" letterSpacing="1" fontWeight="bold">
                ESTD. 1955
              </text>
            </svg>
          </div>

          {/* Subtitle Text */}
          <div
            className="stamp-subtitle-txt"
            style={{
              marginTop: '20px',
              fontFamily: "'Cinzel', serif",
              fontSize: '0.85rem',
              color: '#A41E22',
              letterSpacing: '0.2em',
              opacity: 0,
              textTransform: 'uppercase',
              fontWeight: 600
            }}
          >
            Authentic Merchant Seal
          </div>
        </div>
      </div>

      {/* Decorative border corners */}
      <div style={{
        position: 'absolute',
        top: '20px', left: '20px', width: '80px', height: '80px',
        borderTop: '2px solid #D4AF37', borderLeft: '2px solid #D4AF37',
        opacity: 0.4,
        zIndex: 5
      }} />
      <div style={{
        position: 'absolute',
        top: '20px', right: '20px', width: '80px', height: '80px',
        borderTop: '2px solid #D4AF37', borderRight: '2px solid #D4AF37',
        opacity: 0.4,
        zIndex: 5
      }} />

      {/* Heritage Story Header */}
      <div style={{ textAlign: 'center', marginBottom: '80px', position: 'relative', zIndex: 2 }}>
        <span
          className="font-hindi"
          style={{
            fontSize: '1.2rem',
            color: '#A41E22',
            letterSpacing: '0.2em',
            display: 'block',
            marginBottom: '10px'
          }}
        >
          हमारी गौरवगाथा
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
          A Journey of Pure Purity
        </h2>
        <div
          style={{
            width: '100px',
            height: '2px',
            backgroundColor: '#D4AF37',
            margin: '0 auto 20px',
            position: 'relative'
          }}
        >
          <div style={{
            position: 'absolute', top: '-4px', left: 'calc(50% - 5px)',
            width: '10px', height: '10px', backgroundColor: '#A41E22',
            borderRadius: '50%'
          }} />
        </div>
        <p
          className="font-serif"
          style={{
            fontSize: '1.2rem',
            color: '#4A2F20',
            maxWidth: '650px',
            margin: '0 auto',
            lineHeight: 1.6,
            opacity: 0.9
          }}
        >
          For over 70 years, we have been crafting sweet memories and keeping the eternal light of culinary tradition burning in Gorakhpur.
        </p>
      </div>

      {/* Timeline Wrapper */}
      <div style={{ position: 'relative', maxWidth: '1000px', margin: '0 auto', padding: '20px 0', zIndex: 2 }}>
        {/* Animated timeline growth line */}
        <div
          ref={lineRef}
          style={{
            position: 'absolute',
            left: '50%',
            top: '80px', // Starts exactly under the shrunken wax seal dock
            bottom: 0,
            width: '2px',
            backgroundColor: '#D4AF37',
            transform: 'translateX(-50%)',
            zIndex: 1,
          }}
        />

        {/* Timeline Events */}
        {storyEvents.map((event, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <div
              key={idx}
              className="timeline-item-container"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                marginBottom: '80px',
                position: 'relative',
                zIndex: 2,
              }}
            >
              {/* Event card (left/right toggle) */}
              <div
                className="timeline-card"
                style={{
                  width: '45%',
                  order: isEven ? 1 : 3,
                  textAlign: isEven ? 'right' : 'left',
                  padding: '10px'
                }}
              >
                <div
                  style={{
                    backgroundColor: '#FFFBF5',
                    border: '1px solid rgba(74, 47, 32, 0.1)',
                    boxShadow: '0 10px 30px rgba(74, 47, 32, 0.08)',
                    borderRadius: '8px',
                    padding: '30px',
                    position: 'relative',
                    transition: 'transform 0.4s ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)' }}
                >
                  {/* Subtle corner decor */}
                  <div style={{
                    position: 'absolute', top: '10px', left: '10px', width: '20px', height: '20px',
                    borderTop: '1px solid rgba(212,175,55,0.5)', borderLeft: '1px solid rgba(212,175,55,0.5)'
                  }} />
                  <div style={{
                    position: 'absolute', bottom: '10px', right: '10px', width: '20px', height: '20px',
                    borderBottom: '1px solid rgba(212,175,55,0.5)', borderRight: '1px solid rgba(212,175,55,0.5)'
                  }} />

                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isEven ? 'flex-end' : 'flex-start',
                    marginBottom: '15px'
                  }}>
                    <span style={{ fontSize: '0.85rem', color: '#D4AF37', letterSpacing: '0.1em', fontWeight: 600, textTransform: 'uppercase' }}>
                      {event.hindi}
                    </span>
                    <h3 style={{ fontSize: '1.5rem', color: '#4A2F20', fontWeight: 700, margin: '5px 0' }}>
                      {event.title}
                    </h3>
                  </div>

                  <p
                    className="font-serif"
                    style={{
                      fontSize: '1.05rem',
                      color: '#4A2F20',
                      lineHeight: 1.6,
                      opacity: 0.85,
                      marginBottom: '20px'
                    }}
                  >
                    {event.description}
                  </p>

                  <div style={{ display: 'flex', justifyContent: isEven ? 'flex-end' : 'flex-start' }}>
                    {event.illustration}
                  </div>
                </div>
              </div>

              {/* Central Year indicator node */}
              <div
                className="timeline-year"
                style={{
                  width: '10%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  order: 2,
                  zIndex: 5
                }}
              >
                {/* For the first node 1955, the shrunken wax seal sits behind it. For others, show traditional circle */}
                {idx === 0 ? (
                  <div id="wax-seal-dock-target" style={{ width: '80px', height: '80px' }} /> // spacer for shrunken wax seal
                ) : (
                  <div
                    style={{
                      width: '65px',
                      height: '65px',
                      borderRadius: '50%',
                      backgroundColor: '#A41E22',
                      border: '3px solid #D4AF37',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 15px rgba(164, 30, 34, 0.4)',
                      color: '#FFF6E9',
                      fontFamily: "'Cinzel', serif",
                      fontWeight: 700,
                      fontSize: '0.9rem'
                    }}
                  >
                    {event.year}
                  </div>
                )}
              </div>

              {/* Blank side spacer for alignment on desktop */}
              <div className="timeline-spacer" style={{ width: '45%', order: isEven ? 3 : 1 }} />
            </div>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 768px) {
          #heritage-story .timeline-item-container {
            flex-direction: column !important;
            margin-bottom: 50px !important;
          }
          #heritage-story .timeline-card {
            width: 100% !important;
            order: 2 !important;
            text-align: center !important;
          }
          #heritage-story .timeline-card > div {
            padding: 20px !important;
          }
          #heritage-story .timeline-card div[style*="display: flex"] {
            align-items: center !important;
            justify-content: center !important;
          }
          #heritage-story .timeline-year {
            order: 1 !important;
            margin: 20px 0 !important;
            width: 70px !important;
          }
          #heritage-story .timeline-spacer {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
