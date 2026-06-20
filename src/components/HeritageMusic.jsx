import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

class AudioSynthesizer {
  constructor() {
    this.ctx = null;
    this.tanpuraNodes = [];
    this.isActive = false;
    this.bellGain = null;
    this.sitarInterval = null;
  }

  init() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioContext();
    this.isActive = true;

    // Start Tanpura Drone
    this.startTanpura();

    // Start ambient Sitar plucks
    this.startSitarAmbience();
  }

  // Synthesize Tanpura Drone (C3 + G3 + C4 strings)
  startTanpura() {
    const baseFreq = 130.81; // C3
    const frequencies = [baseFreq, baseFreq * 1.5, baseFreq * 2, baseFreq * 0.75]; // C3, G3, C4, G2

    frequencies.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      // Rich harmonic saw wave
      osc.type = 'sawtooth';
      osc.frequency.value = freq;

      // Low pass filter to make it warm and woody
      filter.type = 'lowpass';
      filter.frequency.value = 400;

      // Modulation LFO for drone swelling/plucking simulation
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.value = 0.15 + (idx * 0.05); // slow drift
      lfoGain.gain.value = 0.04;

      lfo.connect(lfoGain);
      lfoGain.connect(gainNode.gain);

      // Base volume: quiet and ambient
      gainNode.gain.value = 0.06;

      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      osc.start();
      lfo.start();

      this.tanpuraNodes.push({ osc, lfo, gainNode });
    });
  }

  // Synthesize a Sitar-like pluck
  pluckSitar(frequency) {
    if (!this.ctx || this.ctx.state === 'suspended') return;

    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    // Sitar pluck utilizes a triangle wave with frequency modulation
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(frequency, this.ctx.currentTime);
    
    // Sitar pitch bend (meend) simulation
    osc.frequency.quadraticRampToValueAtTime(frequency * 1.05, this.ctx.currentTime + 0.15);
    osc.frequency.linearRampToValueAtTime(frequency, this.ctx.currentTime + 0.6);

    filter.type = 'peaking';
    filter.Q.value = 8;
    filter.frequency.value = 1000;

    gainNode.gain.setValueAtTime(0.01, this.ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.12, this.ctx.currentTime + 0.03); // quick pluck strike
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1.8); // ringing buzz decay

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 2.0);
  }

  // Play ambient Sitar notes in a traditional Indian Raga Yaman scale
  startSitarAmbience() {
    const scale = [130.81, 146.83, 164.81, 185.00, 196.00, 220.00, 246.94, 261.63]; // Yaman (C, D, E, F#, G, A, B, C)
    
    const playNext = () => {
      if (!this.isActive) return;
      
      // Randomly select a note from Raga Yaman scale (transpose up for higher sitar sound)
      const noteFreq = scale[Math.floor(Math.random() * scale.length)] * 2; 
      this.pluckSitar(noteFreq);

      // Schedule next pluck at random intervals (3 to 6 seconds)
      const delay = Math.random() * 3000 + 3000;
      this.sitarInterval = setTimeout(playNext, delay);
    };

    playNext();
  }

  // Synthesize a Temple Bell sound
  playTempleBell() {
    if (!this.ctx || this.ctx.state === 'suspended') return;

    const now = this.ctx.currentTime;
    const fundamental = 392.00; // G4 temple bell note

    // Bell overtones mix (non-harmonic metal resonance)
    const partials = [1.0, 1.2, 1.5, 2.0, 2.5, 3.2];
    const gains = [0.18, 0.1, 0.08, 0.05, 0.04, 0.02];

    partials.forEach((part, idx) => {
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.value = fundamental * part;

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(gains[idx], now + 0.02); // quick strike
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 4.5); // long fading chime ring

      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 5.0);
    });
  }

  stop() {
    this.isActive = false;
    clearTimeout(this.sitarInterval);
    this.tanpuraNodes.forEach(node => {
      try {
        node.osc.stop();
      } catch (e) {}
    });
    this.tanpuraNodes = [];
    if (this.ctx) {
      this.ctx.close();
    }
  }
}

export const synthInstance = new AudioSynthesizer();

export default function HeritageMusic() {
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleSound = () => {
    if (isPlaying) {
      synthInstance.stop();
      setIsPlaying(false);
    } else {
      synthInstance.init();
      setIsPlaying(true);
      // Play introductory bell chime
      setTimeout(() => {
        synthInstance.playTempleBell();
      }, 500);
    }
  };

  useEffect(() => {
    // Connect to window so other components can trigger the bell chime (e.g. the stamp hit!)
    window.playHeritageBell = () => {
      if (isPlaying) {
        synthInstance.playTempleBell();
      }
    };

    return () => {
      window.playHeritageBell = null;
    };
  }, [isPlaying]);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        zIndex: 9999,
        pointerEvents: 'auto'
      }}
    >
      <button
        onClick={toggleSound}
        className="btn-premium"
        style={{
          borderRadius: '50px',
          padding: '12px 24px',
          fontSize: '0.8rem',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          backgroundColor: isPlaying ? '#A41E22' : 'rgba(30, 18, 12, 0.95)',
          borderColor: '#D4AF37',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
          transition: 'all 0.3s ease'
        }}
      >
        {isPlaying ? (
          <>
            <VolumeX size={16} color="#FFF6E9" />
            <span style={{ color: '#FFF6E9' }}>Mute / Turn Off Sound</span>
          </>
        ) : (
          <>
            <Volume2 size={16} color="#D4AF37" />
            <span style={{ color: '#D4AF37' }}>Experience With Sound</span>
          </>
        )}
      </button>
    </div>
  );
}
