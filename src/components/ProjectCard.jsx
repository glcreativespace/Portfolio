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

// Securely extracts YouTube 11-character video ID from multiple formats (watch?v=, share links, embeds)
function getYouTubeId(url) {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

export default function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const delay = `${(index % 6) * 0.1}s`;

  const youtubeId = project.mediaType === 'youtube' ? getYouTubeId(project.videoUrl) : null;

  const handlePlayClick = (e) => {
    if (youtubeId) {
      e.preventDefault();
      e.stopPropagation();
      setIsPlaying(true);
    }
  };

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
        className={`project-card fade-up ${isPlaying ? 'is-playing' : ''}`}
        style={{ animationDelay: delay }}
        onMouseEnter={() => !isPlaying && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div 
          className="project-card__image-wrap"
          onClick={youtubeId && !isPlaying ? handlePlayClick : undefined}
          style={{ cursor: youtubeId && !isPlaying ? 'pointer' : 'default' }}
        >
          {isPlaying && youtubeId ? (
            <div className="project-card__iframe-container">
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&showinfo=0`}
                title={project.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="project-card__iframe"
              />
            </div>
          ) : (
            <>
              <img
                src={project.thumbnail || `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`}
                alt={project.title}
                className="project-card__image"
                loading="lazy"
              />

              <div className={`project-card__overlay ${hovered && !isPlaying ? 'project-card__overlay--visible' : ''}`}>
                <p className="project-card__desc">{project.description}</p>
                <div className="project-card__tags">
                  {project.tags?.map(tag => (
                    <span key={tag} className="project-card__tag">{tag}</span>
                  ))}
                </div>
                {youtubeId ? (
                  <button 
                    className="project-card__link"
                    onClick={handlePlayClick}
                    style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontFamily: 'inherit' }}
                  >
                    Play Video ↗
                  </button>
                ) : (
                  <>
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
                  </>
                )}
              </div>

              {project.featured && (
                <span className="project-card__featured-badge">Featured</span>
              )}
              {(project.mediaType === 'video' || project.mediaType === 'youtube') && (
                <div className="project-card__play-icon" aria-hidden="true">▶</div>
              )}
            </>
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
