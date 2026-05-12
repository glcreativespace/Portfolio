// ============================================================
//  APP.JSX — The main assembly file
//
//  This is where all the sections of your portfolio come
//  together in order. Think of it as the table of contents
//  for your site.
//
//  TO ADD A NEW SECTION:
//  1. Create your new component in src/components/
//  2. Import it here (follow the pattern below)
//  3. Add <YourNewSection /> in the JSX below
//
//  TO REORDER SECTIONS: just move the component lines around.
// ============================================================

import React from 'react';
import Navbar        from './components/Navbar';
import Hero          from './components/Hero';
import WorkSection   from './components/WorkSection';
import AboutSection  from './components/AboutSection';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <>
      {/* Fixed navigation — always visible at top */}
      <Navbar />

      {/* Main page content, top to bottom */}
      <main>
        <Hero />           {/* Full-screen opening with your name and tagline */}
        <WorkSection />    {/* Portfolio grid with category filters */}
        <AboutSection />   {/* Your bio, skills, and a scripture quote */}
        <ContactSection /> {/* Links + footer */}
      </main>
    </>
  );
}
