import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const memories = [
  { text: "A tradition in our family for generations.", offset: "5%", align: "left" },
  { text: "The taste has never changed.", offset: "40%", align: "right" },
  { text: "Every festival begins with Ganesh Laddu.", offset: "15%", align: "left" },
  { text: "Since childhood, this is our sweet shop.", offset: "50%", align: "right" }
];

const hindiWords = [
  { word: "परंपरा", meaning: "Tradition" },
  { word: "विश्वास", meaning: "Trust" },
  { word: "शुद्धता", meaning: "Purity" },
  { word: "स्वाद", meaning: "Taste" },
  { word: "प्रेम", meaning: "Love" }
];

export default function LegacyTransition() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    // 1. Canvas Golden Dust Particles
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    const resizeCanvas = () => {
      canvas.width = containerRef.current.offsetWidth;
      canvas.height = containerRef.current.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.3 - 0.15;
        this.speedY = -(Math.random() * 0.4 + 0.15); // upward drift
        this.opacity = Math.random() * 0.45 + 0.15;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.y < 0) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`;
        ctx.shadowBlur = this.size * 2;
        ctx.shadowColor = '#D4AF37';
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < 60; i++) {
        particles.push(new Particle());
      }
    };
    initParticles();

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.shadowBlur = 0;
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animateParticles);
    };
    animateParticles();

    // 2. Corner Floral motifs entering on scroll
    gsap.fromTo('.floral-motif-1',
      { scale: 0.6, rotate: -25, opacity: 0 },
      {
        scale: 1, rotate: 0, opacity: 0.35,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'top 20%',
          scrub: true
        }
      }
    );
    gsap.fromTo('.floral-motif-2',
      { scale: 0.6, rotate: 25, opacity: 0 },
      {
        scale: 1, rotate: 0, opacity: 0.35,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'top 20%',
          scrub: true
        }
      }
    );

    // 3. Floating organic memories animation
    const memoryElms = gsap.utils.toArray('.floating-memory-text');
    memoryElms.forEach((elm, idx) => {
      // Fade in and slide
      gsap.fromTo(elm,
        { opacity: 0, y: 80, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.5,
          scrollTrigger: {
            trigger: elm,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Slow drift movement
      gsap.to(elm, {
        x: "random(-15, 15)",
        y: "random(-10, 10)",
        duration: 8 + (idx * 2),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    // 4. Draw ink paths on scroll
    const inkPaths = gsap.utils.toArray('.ink-sketch-path');
    inkPaths.forEach((path) => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(path, {
        strokeDashoffset: 0,
        scrollTrigger: {
          trigger: path,
          start: 'top 85%',
          end: 'bottom 50%',
          scrub: 1.5
        }
      });
    });

    // 5. Calligraphic Hindi Words Reveal (Fade and golden glow)
    const words = gsap.utils.toArray('.calligraphy-word-block');
    words.forEach((wordBlock, idx) => {
      gsap.fromTo(wordBlock,
        { scale: 0.8, opacity: 0, filter: 'blur(5px)' },
        {
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.2,
          delay: idx * 0.15,
          scrollTrigger: {
            trigger: wordBlock,
            start: 'top 90%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="legacy-transition-section"
      className="bg-parchment-texture"
      style={{
        position: 'relative',
        minHeight: '120vh',
        overflow: 'hidden',
        zIndex: 9,
        padding: '100px 30px',
        filter: 'sepia(0.2) contrast(0.95)', // Sepia vintage effect
        borderBottom: '1px solid rgba(74, 47, 32, 0.1)'
      }}
    >
      {/* Floating particles canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1
        }}
      />

      {/* Decorative corner motifs */}
      <div
        className="floral-motif-1"
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          width: '280px',
          height: '280px',
          pointerEvents: 'none',
          zIndex: 2,
          opacity: 0
        }}
      >
        {/* Intricate Indian paisley SVG */}
        <svg viewBox="0 0 100 100" fill="none" stroke="#D4AF37" strokeWidth="0.4" style={{ width: '100%', height: '100%' }}>
          <path d="M 0 0 C 40 10, 60 40, 60 60 C 50 70, 30 70, 0 50 Z" />
          <path d="M 0 0 C 10 40, 40 60, 60 60 C 70 50, 70 30, 50 0 Z" />
          <circle cx="25" cy="25" r="12" strokeWidth="0.2" strokeDasharray="1 1" />
          <path d="M 0 25 Q 25 25, 25 0" />
          <path d="M 0 45 Q 45 45, 45 0" />
        </svg>
      </div>

      <div
        className="floral-motif-2"
        style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',
          width: '280px',
          height: '280px',
          pointerEvents: 'none',
          zIndex: 2,
          opacity: 0,
          transform: 'rotate(180deg)'
        }}
      >
        <svg viewBox="0 0 100 100" fill="none" stroke="#D4AF37" strokeWidth="0.4" style={{ width: '100%', height: '100%' }}>
          <path d="M 0 0 C 40 10, 60 40, 60 60 C 50 70, 30 70, 0 50 Z" />
          <path d="M 0 0 C 10 40, 40 60, 60 60 C 70 50, 70 30, 50 0 Z" />
          <circle cx="25" cy="25" r="12" strokeWidth="0.2" strokeDasharray="1 1" />
          <path d="M 0 25 Q 25 25, 25 0" />
          <path d="M 0 45 Q 45 45, 45 0" />
        </svg>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 3 }}>
        
        {/* Section Title */}
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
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
            जीवंत स्मृतियाँ
          </span>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              color: '#4A2F20',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            Living Memories
          </h2>
          <div style={{ width: '60px', height: '2px', backgroundColor: '#D4AF37', margin: '15px auto' }} />
        </div>

        {/* 1. Living Memories - Floating Organic Text */}
        <div
          style={{
            position: 'relative',
            minHeight: '350px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '60px',
            marginBottom: '100px',
            padding: '20px'
          }}
        >
          {memories.map((mem, idx) => (
            <div
              key={idx}
              className="floating-memory-text"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(1.4rem, 3.5vw, 2.5rem)',
                fontStyle: 'italic',
                fontWeight: 600,
                color: '#4A2F20',
                maxWidth: '650px',
                width: '100%',
                opacity: 0,
                alignSelf: mem.align === 'right' ? 'flex-end' : 'flex-start',
                textAlign: mem.align === 'right' ? 'right' : 'left',
                marginLeft: mem.align === 'left' ? mem.offset : '0',
                marginRight: mem.align === 'right' ? mem.offset : '0',
                textShadow: '0 2px 5px rgba(255, 246, 233, 0.9), 0 0 15px rgba(212, 175, 55, 0.1)',
                lineHeight: 1.3
              }}
            >
              "{mem.text}"
            </div>
          ))}
        </div>

        {/* 2. Cinematic Transition: Ink Sketches & Calligraphic Hindi Words */}
        <div
          style={{
            borderTop: '1px solid rgba(74, 47, 32, 0.15)',
            paddingTop: '80px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-around',
            gap: '50px'
          }}
        >
          {/* Sitar & Sweets Ink Sketch */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: '350px' }}>
            <svg width="220" height="200" viewBox="0 0 100 100" fill="none">
              {/* Indian Sweet plate sketch */}
              <path className="ink-sketch-path" d="M 15 65 Q 50 85, 85 65" stroke="#4A2F20" strokeWidth="1.2" strokeLinecap="round" />
              <path className="ink-sketch-path" d="M 20 65 Q 50 80, 80 65" stroke="#4A2F20" strokeWidth="0.8" />
              {/* Laddus */}
              <circle className="ink-sketch-path" cx="38" cy="52" r="9" stroke="#4A2F20" strokeWidth="1.2" />
              <circle className="ink-sketch-path" cx="54" cy="50" r="10" stroke="#4A2F20" strokeWidth="1.2" />
              <circle className="ink-sketch-path" cx="46" cy="38" r="9.5" stroke="#4A2F20" strokeWidth="1.2" />
              <circle className="ink-sketch-path" cx="64" cy="45" r="8" stroke="#4A2F20" strokeWidth="1.2" />
              {/* Details */}
              <path className="ink-sketch-path" d="M 38 52 M 46 38 M 54 50" stroke="#4A2F20" strokeWidth="1" />
            </svg>
            <p className="font-serif" style={{ fontSize: '1.2rem', color: '#4A2F20', opacity: 0.85, lineHeight: 1.5 }}>
              Handcrafted with devotion, mapping stories of festivals and simple family tea times since 1955.
            </p>
          </div>

          {/* Hindi Heritage Words (Calligraphic Golden Glow) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '20px',
              minWidth: '280px'
            }}
          >
            <span
              className="font-serif"
              style={{
                fontSize: '0.85rem',
                color: '#A41E22',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                fontWeight: 600,
                marginBottom: '10px'
              }}
            >
              Our Core Pillars
            </span>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '15px',
                maxWidth: '400px'
              }}
            >
              {hindiWords.map((item, idx) => (
                <div
                  key={idx}
                  className="calligraphy-word-block"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    backgroundColor: 'rgba(255, 251, 245, 0.75)',
                    border: '1px solid rgba(212,175,55,0.3)',
                    padding: '12px 20px',
                    borderRadius: '4px',
                    boxShadow: '0 4px 15px rgba(74,47,32,0.03)',
                    opacity: 0
                  }}
                >
                  <span
                    className="font-hindi"
                    style={{
                      fontSize: '1.8rem',
                      fontWeight: 900,
                      color: '#A41E22',
                      textShadow: '0 0 10px rgba(212,175,55,0.2)'
                    }}
                  >
                    {item.word}
                  </span>
                  <span
                    className="font-serif"
                    style={{
                      fontSize: '0.75rem',
                      color: '#4A2F20',
                      letterSpacing: '0.1em',
                      opacity: 0.7,
                      textTransform: 'uppercase',
                      marginTop: '3px'
                    }}
                  >
                    {item.meaning}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
