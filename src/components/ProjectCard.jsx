// ============================================================
//  PROJECT CARD COMPONENT
//  Renders one project tile in the portfolio grid.
//
//  Each card is wrapped in a BorderGlow component so hovering
//  near any card edge produces a warm terracotta/gold glow.
//
//  TO ADD PROJECTS: edit src/data/projects.js — not this file.
//  TO ADJUST GLOW:  change the BorderGlow props below.
// ============================================================

import React, { useState } from 'react';
import BorderGlow from './BorderGlow';
import './ProjectCard.css';

export default function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const delay = `${(index % 6) * 0.1}s`;

  return (
    <BorderGlow
      glowColor="200 149 108"
      colors={['#c8956c', '#d4a96a', '#a07050', '#e8b99a']}
      backgroundColor="#1a1612"
      borderRadius={4}
      edgeSensitivity={35}
      glowRadius={48}
      glowIntensity={0.95}
      coneSpread={30}
      animated={false}
    >
      <article
        className="project-card fade-up"
        style={{ animationDelay: delay }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="project-card__image-wrap">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="project-card__image"
            loading="lazy"
          />

          <div className={`project-card__overlay ${hovered ? 'project-card__overlay--visible' : ''}`}>
            <p className="project-card__desc">{project.description}</p>
            <div className="project-card__tags">
              {project.tags?.map(tag => (
                <span key={tag} className="project-card__tag">{tag}</span>
              ))}
            </div>
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer"
                className="project-card__link" onClick={e => e.stopPropagation()}>
                View Project ↗
              </a>
            )}
            {project.pdfUrl && (
              <a href={project.pdfUrl} target="_blank" rel="noopener noreferrer"
                className="project-card__link">
                View PDF ↗
              </a>
            )}
          </div>

          {project.featured && (
            <span className="project-card__featured-badge">Featured</span>
          )}
          {project.mediaType === 'video' && (
            <div className="project-card__play-icon" aria-hidden="true">▶</div>
          )}
        </div>

        <div className="project-card__info">
          <span className="project-card__category">{project.category}</span>
          <h3 className="project-card__title">{project.title}</h3>
        </div>
      </article>
    </BorderGlow>
  );
}
