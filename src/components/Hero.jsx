// ============================================================
//  HERO COMPONENT
//  The full-screen opening section of your portfolio.
//
//  Features:
//   - Animated text reveal on load
//   - Floating organic particle background (canvas-based)
//   - Scroll indicator arrow
//
//  TO EDIT YOUR TAGLINE: edit about.js → tagline
//  TO EDIT YOUR NAME:    edit about.js → name
// ============================================================

import React, { useEffect, useRef } from 'react';
import { about } from '../data/about';
import './Hero.css';

// This draws floating warm-toned organic particles on a canvas
// Think of it like dust motes or embers drifting gently —
// it gives the earthy warm aesthetic without any external library.
function useParticleCanvas(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width, height, particles, animId;

    // Each particle has a position, size, speed, and opacity
    function createParticle() {
      return {
        x:    Math.random() * width,
        y:    Math.random() * height,
        r:    Math.random() * 2 + 0.5,
        vx:   (Math.random() - 0.5) * 0.3,
        vy:   -(Math.random() * 0.4 + 0.1),  // drift upward slowly
        alpha: Math.random() * 0.5 + 0.1,
        // Warm color: terracotta to gold range
        hue:  Math.random() * 30 + 20,  // 20–50 = orange-gold range
      };
    }

    function init() {
      width  = canvas.width  = window.innerWidth;
      height = canvas.height = window.innerHeight;
      // More particles on wider screens, fewer on mobile
      const count = Math.floor((width * height) / 14000);
      particles = Array.from({ length: count }, createParticle);
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 60%, 65%, ${p.alpha})`;
        ctx.fill();

        // Move the particle
        p.x += p.vx;
        p.y += p.vy;

        // Wrap particles that drift off-screen back to the bottom
        if (p.y < -5)      p.y = height + 5;
        if (p.x < -5)      p.x = width + 5;
        if (p.x > width+5) p.x = -5;
      }
      animId = requestAnimationFrame(draw);
    }

    init();
    draw();

    const onResize = () => { init(); };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, [canvasRef]);
}

export default function Hero() {
  const canvasRef = useRef(null);
  useParticleCanvas(canvasRef);

  return (
    <section className="hero" id="hero">
      {/* Particle background canvas */}
      <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />

      {/* Radial warm glow behind the text */}
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__content">
        {/* Small eyebrow label */}
        <p className="hero__eyebrow fade-up" style={{ animationDelay: '0.1s' }}>
          Portfolio
        </p>

        {/* Main name — large serif display */}
        <h1 className="hero__name fade-up" style={{ animationDelay: '0.25s' }}>
          {about.name}
        </h1>

        {/* Animated horizontal rule */}
        <div className="hero__rule fade-up" style={{ animationDelay: '0.4s' }} />

        {/* Tagline */}
        <p className="hero__tagline fade-up" style={{ animationDelay: '0.55s' }}>
          {about.tagline}
        </p>

        {/* CTA button */}
        <a
          href="#work"
          className="hero__cta fade-up"
          style={{ animationDelay: '0.75s' }}
        >
          View My Work
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll-indicator" aria-hidden="true">
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
