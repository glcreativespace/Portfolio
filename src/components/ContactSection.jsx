// ============================================================
//  CONTACT SECTION COMPONENT
//  A clean closing section with your contact details
//  and social media links.
//
//  TO UPDATE CONTACT INFO: edit src/data/about.js → contact
//  Set any link to null to hide it automatically.
// ============================================================

import React from 'react';
import { about } from '../data/about';
import './ContactSection.css';

// Social icons as simple SVG strings — no icon library needed.
// Add more icons here if you need them.
const icons = {
  email: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="M2 7l10 7 10-7"/>
    </svg>
  ),
  instagram: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5"/>
      <circle cx="12" cy="12" r="5"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  ),
  youtube: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M22.5 6.5a2.5 2.5 0 00-1.8-1.8C19 4.2 12 4.2 12 4.2s-7 0-8.7.5A2.5 2.5 0 001.5 6.5C1 8.2 1 12 1 12s0 3.8.5 5.5a2.5 2.5 0 001.8 1.8C5 19.8 12 19.8 12 19.8s7 0 8.7-.5a2.5 2.5 0 001.8-1.8c.5-1.7.5-5.5.5-5.5s0-3.8-.5-5.5z"/>
      <polygon points="9.75,15.02 15.5,12 9.75,8.98" fill="currentColor" stroke="none"/>
    </svg>
  ),
  facebook: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
    </svg>
  ),
  linkedin: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="3"/>
      <path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 014 0v4M11 10v7"/>
    </svg>
  ),
};

export default function ContactSection() {
  const { contact } = about;

  // Build a list of only the links the user has filled in
  const links = [
    contact.email    && { key: 'email',     href: `mailto:${contact.email}`,  label: 'Email',     icon: icons.email },
    contact.instagram && { key: 'instagram', href: contact.instagram,          label: 'Instagram', icon: icons.instagram },
    contact.youtube   && { key: 'youtube',   href: contact.youtube,            label: 'YouTube',   icon: icons.youtube },
    contact.facebook  && { key: 'facebook',  href: contact.facebook,           label: 'Facebook',  icon: icons.facebook },
    contact.linkedin  && { key: 'linkedin',  href: contact.linkedin,           label: 'LinkedIn',  icon: icons.linkedin },
  ].filter(Boolean);

  return (
    <section className="contact-section section" id="contact">
      <div className="container">
        <div className="contact-section__inner">

          {/* Header */}
          <p className="section-subtitle">Contact</p>
          <h2 className="section-title">Let's Connect</h2>
          <div className="section-divider" />

          <p className="contact-section__body">
            Whether you'd like to collaborate on a project, discuss ministry media,
            or just say hello — feel free to reach out through any of the channels below.
          </p>

          {/* Social / contact links */}
          {links.length > 0 ? (
            <div className="contact-section__links">
              {links.map(link => (
                <a
                  key={link.key}
                  href={link.href}
                  className="contact-section__link"
                  target={link.key !== 'email' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                >
                  {link.icon}
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          ) : (
            // Shown if all links are null — a helpful reminder
            <p className="contact-section__placeholder">
              Add your contact info in <code>src/data/about.js</code> to display links here.
            </p>
          )}

        </div>
      </div>

      {/* Footer bar */}
      <div className="contact-section__footer">
        <p>© {new Date().getFullYear()} {about.name}. All rights reserved.</p>
        <p className="contact-section__footer-sub">Built with React + Vite</p>
      </div>
    </section>
  );
}
