// ============================================================
//  WORK SECTION COMPONENT
//  The main portfolio gallery — shows all your projects
//  in a filterable grid.
//
//  Features:
//   - Category filter buttons (All / Photo / Video / Ministry / etc.)
//   - Smooth animated transitions between filter states
//   - Responsive grid layout (3 columns → 2 → 1 on mobile)
//
//  TO ADD A NEW PROJECT: just add it in src/data/projects.js
//  TO ADD A NEW CATEGORY: add it to the categories array in
//  src/data/projects.js AND add a matching category field
//  to your new project object.
// ============================================================

import React, { useState, useMemo } from 'react';
import { projects, categories } from '../data/projects';
import ProjectCard from './ProjectCard';
import './WorkSection.css';

export default function WorkSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  // Filter projects based on the selected category button.
  // useMemo prevents recalculation on every render — only runs
  // when activeCategory changes.
  const filtered = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="work-section section" id="work">
      <div className="container">

        {/* Section header */}
        <p className="section-subtitle">Selected Work</p>
        <h2 className="section-title">Projects & Media</h2>
        <div className="section-divider" />

        {/* Category filter tabs */}
        <div className="work-section__filters" role="tablist" aria-label="Filter by category">
          {categories.map(cat => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`work-section__filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
              {/* Show project count next to each label */}
              <span className="work-section__filter-count">
                {cat.id === 'all'
                  ? projects.length
                  : projects.filter(p => p.category === cat.id).length}
              </span>
            </button>
          ))}
        </div>

        {/* Project grid */}
        <div className="work-section__grid">
          {filtered.length > 0
            ? filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))
            : (
              <p className="work-section__empty">
                No projects in this category yet — add some in projects.js!
              </p>
            )
          }
        </div>

      </div>
    </section>
  );
}
