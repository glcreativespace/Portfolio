// ============================================================
//  ABOUT SECTION COMPONENT
//  Displays your bio, skills, and a call to explore your work.
//
//  Uses an intersection observer to trigger the fade-in
//  animation only when the section scrolls into view —
//  a common ReactBits-style scroll reveal technique.
//
//  TO UPDATE YOUR BIO: edit src/data/about.js → bio
//  TO UPDATE SKILLS:   edit src/data/about.js → skills
// ============================================================

import React, { useEffect, useRef, useState } from 'react';
import { about } from '../data/about';
import './AboutSection.css';

// Custom hook: fires when element enters the viewport.
// This is what enables scroll-triggered animations without
// any external library.
function useInView(ref, threshold = 0.2) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return inView;
}

export default function AboutSection() {
  const sectionRef = useRef(null);
  const inView     = useInView(sectionRef);

  return (
    <section className="about-section section" id="about" ref={sectionRef}>
      <div className="container">
        <div className={`about-section__inner ${inView ? 'about-section__inner--visible' : ''}`}>

          {/* Left column — text */}
          <div className="about-section__text">
            <p className="section-subtitle">About</p>
            <h2 className="section-title">The Person<br /><em>Behind the Work</em></h2>
            <div className="section-divider" />

            {/* Render each paragraph in the bio array */}
            {about.bio.map((paragraph, i) => (
              <p key={i} className="about-section__para">{paragraph}</p>
            ))}
          </div>

          {/* Right column — skills */}
          <div className="about-section__skills-col">
            <p className="section-subtitle" style={{ marginTop: 0 }}>Skills & Tools</p>
            <div className="about-section__skills">
              {about.skills.map((skill, i) => (
                <span
                  key={skill}
                  className="about-section__skill"
                  // Stagger each skill tag's animation slightly
                  style={{ animationDelay: `${0.05 * i}s` }}
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Decorative quote element */}
            <blockquote className="about-section__quote">
              "Whatever you do, work at it with all your heart."
              <cite>— Colossians 3:23</cite>
            </blockquote>
          </div>

        </div>
      </div>
    </section>
  );
}
