import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import assets
import ladduImg from '../assets/boondi_laddu.png';
import kajuImg from '../assets/kaju_katli.png';
import gulabImg from '../assets/gulab_jamun.png';

gsap.registerPlugin(ScrollTrigger);

const categories = [
  { id: 'sweets', name: 'Ganesh Signature', hindi: 'हस्ताक्षर मिठाई' },
  { id: 'traditional', name: 'Heritage Sweets', hindi: 'पारंपरिक मिष्ठान' },
  { id: 'savory', name: 'Namkeen & Chaat', hindi: 'नमकीन व चाट' },
  { id: 'restaurant', name: 'Pure Vegetarian Dining', hindi: 'शुद्ध शाकाहारी भोजन' }
];

const menuData = {
  sweets: [
    {
      name: "Signature Boondi Laddu",
      hindi: "गणेश मोतीचूर लड्डू",
      desc: "Our crown jewel. Made with pure Desi Ghee, premium gram flour, saffron, and love. Since 1955.",
      price: "₹680 / kg",
      image: ladduImg
    },
    {
      name: "Luxury Kaju Katli",
      hindi: "काजू कतली",
      desc: "Delicate melt-in-mouth cashew diamonds topped with premium silver leaf (varq). Crafted to perfection.",
      price: "₹950 / kg",
      image: kajuImg
    },
    {
      name: "Royal Saffron Gulab Jamun",
      hindi: "केसरिया गुलाब जामुन",
      desc: "Soft milk-solid dumplings soaked in rich saffron cardamom syrup. Served warm.",
      price: "₹450 / kg",
      image: gulabImg
    }
  ],
  traditional: [
    {
      name: "Desi Ghee Soan Papdi",
      hindi: "देसी घी सोहन पपड़ी",
      desc: "Crispy, flaky, multi-layered sweet threads loaded with pistachios and almonds.",
      price: "₹620 / kg",
      image: ladduImg // Fallback or placeholder, styling makes it look premium
    },
    {
      name: "Special Peda",
      hindi: "मथुरा पेड़ा",
      desc: "Caramelized milk solids flavored with fresh cardamom, stamped with traditional heritage motifs.",
      price: "₹580 / kg",
      image: kajuImg
    },
    {
      name: "Kesar Rasgulla",
      hindi: "केसरिया रसगुल्ला",
      desc: "Spongy cottage cheese balls soaked in a light, chilled saffron-infused syrup.",
      price: "₹400 / box",
      image: gulabImg
    }
  ],
  savory: [
    {
      name: "Ganesh Special Mixture",
      hindi: "गणेश स्पेशल मिक्चर",
      desc: "A crunchy, savory blend of premium dry fruits, cashews, gram flour strands, and traditional spices.",
      price: "₹380 / kg",
      image: kajuImg
    },
    {
      name: "Spicy Raj Kachori",
      hindi: "शाही राज कचौड़ी",
      desc: "Crispy hollow shell filled with sprouts, potatoes, sweet yogurt, tangy chutneys, and fresh pomegranate.",
      price: "₹180 / plate",
      image: ladduImg
    },
    {
      name: "Special Samosa",
      hindi: "देसी घी समोसा",
      desc: "Crispy crust pastry filled with heavily spiced potatoes and peas, fried in pure Ghee. (No onion, no garlic).",
      price: "₹40 / plate",
      image: gulabImg
    }
  ],
  restaurant: [
    {
      name: "North Indian Deluxe Thali",
      hindi: "उत्तर भारतीय विशेष थाली",
      desc: "A royal platter featuring Paneer butter masala, Dal makhani, seasonal veg, rice, butter naan, and sweet.",
      price: "₹350 / thali",
      image: kajuImg
    },
    {
      name: "Heritage Paper Masala Dosa",
      hindi: "मसाला डोसा",
      desc: "Paper-thin crispy crepe of fermented rice-lentil batter filled with tempered potato mash. Served with sambar.",
      price: "₹190 / plate",
      image: ladduImg
    },
    {
      name: "Baked Eggless Pastries",
      hindi: "अंडा रहित पेस्ट्री",
      desc: "Extremely rich, egg-free chocolate fudge and vanilla layered cake slices from our bakery section.",
      price: "₹90 / piece",
      image: gulabImg
    }
  ]
};

export default function SignatureCollection() {
  const [activeTab, setActiveTab] = useState('sweets');
  const sectionRef = useRef(null);

  useEffect(() => {
    // Reveal cards on scroll
    gsap.fromTo('.showcase-header',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      }
    );
  }, []);

  // 3D Card Hover effect using vanilla JS refs on mouse move
  const handleMouseMove = (e, card) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const angleX = (yc - y) / 15; // tilt angle limit
    const angleY = (x - xc) / 15;

    card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-5px)`;
    
    // Animate inner reflection/glow
    const glow = card.querySelector('.glow-layer');
    if (glow) {
      glow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(212, 175, 55, 0.15) 0%, transparent 80%)`;
    }
  };

  const handleMouseLeave = (card) => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    const glow = card.querySelector('.glow-layer');
    if (glow) {
      glow.style.background = 'transparent';
    }
  };

  return (
    <section
      ref={sectionRef}
      className="bg-dark-texture section-padding"
      style={{
        position: 'relative',
        minHeight: '100vh',
        zIndex: 8,
        borderTop: '1px solid rgba(212,175,55,0.1)'
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Showcase Header */}
        <div className="showcase-header" style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span
            className="font-hindi"
            style={{
              fontSize: '1.25rem',
              color: '#D4AF37',
              letterSpacing: '0.2em',
              display: 'block',
              marginBottom: '10px'
            }}
          >
            हमारा मेनू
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
            The Signature Collection
          </h2>
          <div
            style={{
              width: '80px',
              height: '2px',
              backgroundColor: '#D4AF37',
              margin: '0 auto 30px'
            }}
          />

          {/* Elegant Gold-Bordered Category Tabs */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '15px',
              maxWidth: '900px',
              margin: '0 auto',
              padding: '10px'
            }}
          >
            {categories.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: activeTab === tab.id ? 'linear-gradient(135deg, #A41E22 0%, #701013 100%)' : 'rgba(30,18,12,0.6)',
                  border: activeTab === tab.id ? '1px solid #D4AF37' : '1px solid rgba(212,175,55,0.3)',
                  color: activeTab === tab.id ? '#FFF6E9' : 'rgba(255,246,233,0.7)',
                  fontFamily: "'Cinzel', serif",
                  fontSize: '0.85rem',
                  padding: '10px 22px',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  fontWeight: 600,
                  transition: 'all 0.3s ease',
                  boxShadow: activeTab === tab.id ? '0 5px 15px rgba(164,30,34,0.3)' : 'none'
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== tab.id) {
                    e.currentTarget.style.borderColor = '#FFF6E9';
                    e.currentTarget.style.color = '#FFF6E9';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== tab.id) {
                    e.currentTarget.style.borderColor = 'rgba(212,175,55,0.3)';
                    e.currentTarget.style.color = 'rgba(255,246,233,0.7)';
                  }
                }}
              >
                <span className="font-hindi" style={{ fontSize: '0.75rem', display: 'block', marginBottom: '2px', opacity: 0.8 }}>
                  {tab.hindi}
                </span>
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Collection Display Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '30px',
            padding: '10px'
          }}
        >
          {menuData[activeTab].map((item, index) => (
            <div
              key={index}
              className="menu-item-card"
              onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
              onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
              style={{
                background: 'rgba(30, 18, 12, 0.95)',
                border: '1px solid rgba(212, 175, 55, 0.25)',
                borderRadius: '8px',
                padding: '30px',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6)',
                transition: 'transform 0.1s ease-out, border-color 0.4s ease, box-shadow 0.4s ease',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#D4AF37';
                e.currentTarget.style.boxShadow = '0 20px 45px rgba(212, 175, 55, 0.12)';
              }}
            >
              {/* Inner Glow Layer */}
              <div
                className="glow-layer"
                style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0, bottom: 0,
                  pointerEvents: 'none',
                  zIndex: 1,
                  transition: 'background 0.1s ease-out'
                }}
              />

              {/* Gold corners */}
              <div style={{ position: 'absolute', top: '10px', left: '10px', width: '15px', height: '15px', borderTop: '1px solid #D4AF37', borderLeft: '1px solid #D4AF37', pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', top: '10px', right: '10px', width: '15px', height: '15px', borderTop: '1px solid #D4AF37', borderRight: '1px solid #D4AF37', pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', bottom: '10px', left: '10px', width: '15px', height: '15px', borderBottom: '1px solid #D4AF37', borderLeft: '1px solid #D4AF37', pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', bottom: '10px', right: '10px', width: '15px', height: '15px', borderBottom: '1px solid #D4AF37', borderRight: '1px solid #D4AF37', pointerEvents: 'none' }} />

              {/* Item Image Container */}
              <div
                style={{
                  width: '100%',
                  height: '220px',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  position: 'relative',
                  marginBottom: '20px',
                  backgroundColor: '#1E120C',
                  border: '1px solid rgba(212, 175, 55, 0.1)'
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.8s ease'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.1)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                />
                
                {/* Price tag */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    backgroundColor: '#A41E22',
                    border: '1px solid #D4AF37',
                    color: '#FFF6E9',
                    fontFamily: "'Cinzel', serif",
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    padding: '4px 12px',
                    borderRadius: '2px',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.5)'
                  }}
                >
                  {item.price}
                </div>
              </div>

              {/* Typography Details */}
              <div style={{ position: 'relative', zIndex: 2 }}>
                <span className="font-hindi" style={{ color: '#D4AF37', fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                  {item.hindi}
                </span>
                <h3 style={{ fontSize: '1.35rem', color: '#FFF6E9', fontWeight: 700, marginBottom: '10px' }}>
                  {item.name}
                </h3>
                <p className="font-serif" style={{ fontSize: '1rem', color: '#FFF6E9', opacity: 0.75, lineHeight: 1.5, minHeight: '65px' }}>
                  {item.desc}
                </p>
              </div>

              {/* CTA button inside card */}
              <div style={{ marginTop: 'auto', paddingTop: '15px' }}>
                <span
                  style={{
                    fontFamily: "'Cinzel', serif",
                    color: '#D4AF37',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}
                >
                  Taste Legacy &rarr;
                </span>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
