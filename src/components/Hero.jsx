import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import logoImg from '../assets/logo.png';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const contentRef = useRef(null);
  const canvasRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    // 1. Canvas Golden Particles System
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height + canvas.height * 0.1;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = -(Math.random() * 0.6 + 0.2); // upward drift
        this.opacity = Math.random() * 0.5 + 0.2;
        this.fadeSpeed = Math.random() * 0.005 + 0.002;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= this.fadeSpeed;

        if (this.opacity <= 0 || this.y < 0 || this.x < 0 || this.x > canvas.width) {
          this.reset();
          this.y = canvas.height + 10; // start at bottom
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`;
        ctx.shadowBlur = this.size * 3;
        ctx.shadowColor = '#D4AF37';
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const count = Math.min(100, Math.floor(window.innerWidth / 15));
      for (let i = 0; i < count; i++) {
        const p = new Particle();
        p.y = Math.random() * canvas.height; // scatter at start
        particles.push(p);
      }
    };
    initParticles();

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.shadowBlur = 0; // reset
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animateParticles);
    };
    animateParticles();

    // 2. GSAP Entrance Animations
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // Initial state: hide elements
    gsap.set(logoRef.current, { scale: 0.7, opacity: 0 });
    gsap.set('.hero-text-item', { y: 30, opacity: 0 });
    gsap.set('.bloom-light', { opacity: 0, scale: 0.5 });

    tl.to(logoRef.current, {
      scale: 1,
      opacity: 1,
      duration: 2.2,
      ease: 'elastic.out(1, 0.75)',
      delay: 0.5
    })
    .to('.bloom-light', {
      opacity: 0.4,
      scale: 1.2,
      duration: 1.5,
      ease: 'power2.out'
    }, '-=1.2')
    .to('.hero-text-item', {
      y: 0,
      opacity: 1,
      stagger: 0.2,
      duration: 1.2
    }, '-=1.0');

    // 3. GSAP ScrollTrigger for zoom-through
    const scrollTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        pin: true,
        pinSpacing: true, // Push following content down normally so it is visible after the zoom-through
      }
    });

    scrollTimeline
      .to(logoRef.current, {
        scale: 15,
        opacity: 0,
        ease: 'power2.in'
      }, 0)
      .to(contentRef.current, {
        opacity: 0,
        y: -100,
        ease: 'power2.in'
      }, 0)
      .to(overlayRef.current, {
        opacity: 1,
        backgroundColor: '#FFF6E9',
        ease: 'none'
      }, 0);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const handleExplore = () => {
    const nextSection = document.querySelector('#heritage-story');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        backgroundColor: '#1E120C',
        backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(164, 30, 34, 0.25) 0%, rgba(30, 18, 12, 0.95) 100%)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
      }}
    >
      {/* 360 Rotation Mandala Pattern Background */}
      <div
        className="glow-mandala"
        style={{
          width: '700px',
          height: '700px',
          top: 'calc(50% - 350px)',
          left: 'calc(50% - 350px)',
          opacity: 0.12,
        }}
      />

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
        }}
      />

      {/* Radial backlight for logo */}
      <div
        className="bloom-light"
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(214, 175, 55, 0.2) 0%, rgba(214, 175, 55, 0) 70%)',
          pointerEvents: 'none',
          filter: 'blur(30px)',
          zIndex: 1,
        }}
      />

      {/* Hero Content Wrapper */}
      <div
        style={{
          zIndex: 5,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          padding: '0 20px',
          width: '100%',
        }}
      >
        {/* Floating Lotus / Brand Logo */}
        <div
          ref={logoRef}
          className="float-animation"
          style={{
            position: 'relative',
            width: '280px',
            maxWidth: '70vw',
            marginBottom: '30px',
            zIndex: 6,
            filter: 'drop-shadow(0 10px 25px rgba(0,0,0,0.6))',
          }}
        >
          <img
            src={logoImg}
            alt="Ganesh Misthan Logo"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
            }}
          />
        </div>

        {/* Textual Branding */}
        <div ref={contentRef} style={{ zIndex: 5 }}>
          <p
            className="hero-text-item font-hindi"
            style={{
              fontSize: '1.4rem',
              color: '#D4AF37',
              letterSpacing: '0.15em',
              fontWeight: 600,
              marginBottom: '10px',
            }}
          >
            स्थापित १९५५
          </p>

          <h1
            className="hero-text-item"
            style={{
              fontSize: 'clamp(2.2rem, 5vw, 4rem)',
              fontFamily: "'Cinzel', serif",
              fontWeight: 900,
              color: '#FFF6E9',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              lineHeight: 1.2,
              marginBottom: '15px',
              textShadow: '0 4px 15px rgba(0,0,0,0.8)',
            }}
          >
            For Over Seven Decades
          </h1>

          <p
            className="hero-text-item font-serif"
            style={{
              fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
              color: '#D4AF37',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontWeight: 400,
              marginBottom: '20px',
            }}
          >
            Taste. Tradition. Trust.
          </p>

          <p
            className="hero-text-item"
            style={{
              fontSize: 'clamp(0.85rem, 1.8vw, 1.1rem)',
              color: '#FFF6E9',
              opacity: 0.8,
              letterSpacing: '0.1em',
              marginBottom: '40px',
              fontWeight: 400,
            }}
          >
            Pure Desi Ghee &bull; No Onion &bull; No Garlic
          </p>

          <div className="hero-text-item">
            <button className="btn-premium" onClick={handleExplore}>
              Explore Our Legacy
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '30px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 5,
          opacity: 0.6,
        }}
      >
        <span
          style={{
            fontSize: '0.7rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: '#FFF6E9',
            marginBottom: '8px',
          }}
        >
          Scroll to enter
        </span>
        <div
          style={{
            width: '2px',
            height: '40px',
            backgroundColor: 'rgba(255,246,233,0.3)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '50%',
              backgroundColor: '#D4AF37',
              animation: 'scroll-line 2s infinite linear',
            }}
          />
        </div>
      </div>

      {/* Zoom-Through Transition Overlay */}
      <div
        ref={overlayRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: '#FFF6E9',
          opacity: 0,
          pointerEvents: 'none',
          zIndex: 8,
        }}
      />

      <style>{`
        @keyframes scroll-line {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </div>
  );
}
