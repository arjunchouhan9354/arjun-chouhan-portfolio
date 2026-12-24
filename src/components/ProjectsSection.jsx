import { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ChevronUp, Code2, Github, Layers } from 'lucide-react';
import {
  ENTERPRISE_PHP_PROJECTS,
  KEY_PROJECTS,
  OPEN_SOURCE_PROJECTS,
} from '../data/portfolioData';
import ProjectDialog from './ProjectDialog';

const ALL_PROJECTS = [...KEY_PROJECTS, ...OPEN_SOURCE_PROJECTS];

const FILTERS = [
  { id: 'all', label: 'All Projects', count: ALL_PROJECTS.length },
  {
    id: 'mern-ai',
    label: 'MERN, Next.js & GenAI',
    count: KEY_PROJECTS.filter((p) => p.category === 'mern-ai').length,
  },
  {
    id: 'realtime-search',
    label: 'Real-Time, WebRTC & Search',
    count: KEY_PROJECTS.filter((p) => p.category === 'realtime-search').length,
  },
  {
    id: 'open-source',
    label: 'Open Source (GitHub)',
    count: OPEN_SOURCE_PROJECTS.length,
  },
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [showEnterprisePhp, setShowEnterprisePhp] = useState(false);
  const phpPanelId = useId();

  const filteredProjects =
    activeFilter === 'all'
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">Selected Engineering Work</p>
            <h2 className="section-title">Production Systems &amp; Platforms</h2>
          </div>
          <p className="section-desc">
            {KEY_PROJECTS.length} production MERN, Next.js, GenAI and WebRTC systems, {OPEN_SOURCE_PROJECTS.length} open-source projects on GitHub, and {ENTERPRISE_PHP_PROJECTS.length} enterprise PHP/Laravel platforms across media, live streaming, real estate, commerce, FinTech and SaaS.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter projects by domain">
          {FILTERS.map((filter) => {
            const isPressed = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                className="filter-btn"
                aria-pressed={isPressed}
                onClick={() => setActiveFilter(filter.id)}
              >
                <span>{filter.label}</span>
                <span className="mono" style={{ fontSize: '0.76rem', opacity: 0.85 }}>
                  ({filter.count})
                </span>
              </button>
            );
          })}
        </div>

        <ul className="projects-grid">
          {filteredProjects.map((project, index) => {
            const visibleStack = project.stack.slice(0, 6);
            const remainingCount = project.stack.length - visibleStack.length;

            return (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
              >
                <div>
                  <div className="project-card-top">
                    <div>
                      <span className="project-category">{project.categoryLabel}</span>
                      <h3 className="project-title">{project.title}</h3>
                    </div>
                    <div style={{ display: 'flex', gap: '0.25rem' }}>
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost btn-icon"
                          aria-label={`Open GitHub repository for ${project.title}`}
                        >
                          <Github size={18} aria-hidden="true" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost btn-icon"
                          aria-label={`Open live site for ${project.title} (${project.domain})`}
                        >
                          <ArrowUpRight size={18} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="project-tagline">{project.tagline}</p>

                  {project.metrics?.length > 0 && (
                    <ul className="project-metrics" aria-label={`${project.title} highlights`}>
                      {project.metrics.map((metric) => (
                        <li key={metric} className="project-metric-pill">
                          {metric}
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="project-summary">{project.summary}</p>

                  <ul className="tag-list" aria-label={`${project.title} tech stack`}>
                    {visibleStack.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                    {remainingCount > 0 && (
                      <li className="tag tag-accent">+{remainingCount} more</li>
                    )}
                  </ul>
                </div>

                <div className="project-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSelectedProject(project)}
                  >
                    <Layers size={15} aria-hidden="true" />
                    <span>{project.repoUrl ? 'Project Details' : 'Architecture Deep Dive'}</span>
                  </button>

                  {!project.liveUrl && project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono"
                      style={{
                        fontSize: '0.78rem',
                        color: 'var(--accent)',
                        textDecoration: 'none',
                        fontWeight: 600,
                      }}
                    >
                      GitHub ↗
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono"
                      style={{
                        fontSize: '0.78rem',
                        color: 'var(--accent)',
                        textDecoration: 'none',
                        fontWeight: 600,
                      }}
                    >
                      {project.domain} ↗
                    </a>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ul>

        <div className="php-panel">
          <div className="php-panel-header">
            <div>
              <p className="section-eyebrow" style={{ marginBlockEnd: '0.25rem' }}>
                <Code2
                  size={14}
                  style={{ display: 'inline', verticalAlign: '-2px', marginInlineEnd: '6px' }}
                  aria-hidden="true"
                />
                Additional Enterprise Experience
              </p>
              <h3 style={{ fontSize: '1.2rem' }}>
                Laravel, CodeIgniter &amp; PHP Production Verticals (5 Platforms)
              </h3>
            </div>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              aria-expanded={showEnterprisePhp}
              aria-controls={phpPanelId}
              onClick={() => setShowEnterprisePhp((prev) => !prev)}
            >
              <span>{showEnterprisePhp ? 'Hide Enterprise Projects' : 'View 5 Enterprise Projects'}</span>
              {showEnterprisePhp ? (
                <ChevronUp size={16} aria-hidden="true" />
              ) : (
                <ChevronDown size={16} aria-hidden="true" />
              )}
            </button>
          </div>

          {showEnterprisePhp && (
            <ul id={phpPanelId} className="php-grid">
              {ENTERPRISE_PHP_PROJECTS.map((item) => (
                <li key={item.id} className="php-card">
                  <div>
                    <span className="project-category">{item.categoryLabel}</span>
                    <h4 style={{ fontSize: '1.03rem', marginBlock: '0.3rem 0.45rem' }}>
                      {item.title}
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      {item.summary}
                    </p>
                  </div>
                  <ul className="tag-list">
                    {item.stack.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
