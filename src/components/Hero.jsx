import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Github,
  Hammer,
  Layers,
  MapPin,
  Terminal,
} from 'lucide-react';
import { ARCHITECTURE_BLUEPRINTS, PROFILE } from '../data/portfolioData';

export default function Hero() {
  const [selectedArchId, setSelectedArchId] = useState(ARCHITECTURE_BLUEPRINTS[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const tabBaseId = useId();

  const activeBlueprint =
    ARCHITECTURE_BLUEPRINTS.find((item) => item.id === selectedArchId) || ARCHITECTURE_BLUEPRINTS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = PROFILE.emailHref;
    }
  };

  const handleTabKeyDown = (event, index) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const nextIndex =
      event.key === 'ArrowRight'
        ? (index + 1) % ARCHITECTURE_BLUEPRINTS.length
        : (index - 1 + ARCHITECTURE_BLUEPRINTS.length) % ARCHITECTURE_BLUEPRINTS.length;
    setSelectedArchId(ARCHITECTURE_BLUEPRINTS[nextIndex].id);
  };

  return (
    <section id="about" className="hero-section">
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="availability-pill">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 id="main-heading" tabIndex={-1} className="hero-title">
            {PROFILE.name}
            <span className="hero-title-accent">{PROFILE.heroHeadline}</span>
          </h1>

          <p className="hero-lead">{PROFILE.summary}</p>

          <p
            className="hero-building"
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.5rem',
              fontSize: '0.92rem',
              color: 'var(--text-secondary)',
              marginBlockEnd: '1.1rem',
            }}
          >
            <Hammer size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginBlockStart: '3px' }} aria-hidden="true" />
            <span>
              <strong style={{ color: 'var(--text-primary)' }}>Currently building:</strong>{' '}
              {PROFILE.currentlyBuilding}
            </span>
          </p>

          <ul className="hero-checklist">
            {PROFILE.coreStrengths.map((point) => (
              <li key={point}>
                <CheckCircle2 size={17} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumePdfPath}
              download="Arjun_Chouhan_MERN_Developer.pdf"
              className="btn btn-secondary"
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button type="button" className="btn btn-ghost" onClick={handleCopyEmail}>
              {copiedEmail ? (
                <>
                  <Check size={16} aria-hidden="true" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy size={16} aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          <div role="status" aria-live="polite" className="visually-hidden">
            {copiedEmail ? `Copied ${PROFILE.email} to clipboard.` : ''}
          </div>

          <div className="hero-meta-bar">
            <span className="hero-meta-item">
              <MapPin size={15} aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>
            <span className="hero-meta-item">
              <Terminal size={15} aria-hidden="true" />
              <span>Experience: {PROFILE.experienceYears}</span>
            </span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-meta-item"
            >
              <span>LinkedIn</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-meta-item"
            >
              <Github size={14} aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </motion.div>

        <motion.aside
          aria-label="Production system architecture blueprints"
          className="arch-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
        >
          <div className="arch-card-header">
            <span className="arch-eyebrow">
              <Layers size={14} style={{ display: 'inline', verticalAlign: '-2px', marginInlineEnd: '6px' }} aria-hidden="true" />
              Production Architectures
            </span>

            <div className="arch-tabs" role="tablist" aria-label="Select architecture blueprint">
              {ARCHITECTURE_BLUEPRINTS.map((bp, index) => {
                const isSelected = bp.id === activeBlueprint.id;
                return (
                  <button
                    key={bp.id}
                    id={`${tabBaseId}-tab-${bp.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`${tabBaseId}-panel-${bp.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    className="arch-tab"
                    onClick={() => setSelectedArchId(bp.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                  >
                    {bp.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeBlueprint.id}
              id={`${tabBaseId}-panel-${activeBlueprint.id}`}
              role="tabpanel"
              aria-labelledby={`${tabBaseId}-tab-${activeBlueprint.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
            >
              <h2 className="arch-title">{activeBlueprint.title}</h2>
              <p className="arch-subtitle">{activeBlueprint.subtitle}</p>

              <ol className="arch-stages">
                {activeBlueprint.stages.map((stage) => (
                  <li key={stage.step} className="arch-stage">
                    <span className="arch-step-num">{stage.step}</span>
                    <div>
                      <div className="arch-stage-top">
                        <span className="arch-stage-name">{stage.name}</span>
                        <span className="arch-stage-tech">{stage.tech}</span>
                      </div>
                      <p className="arch-stage-detail">{stage.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <ul className="arch-footer-tags" aria-label="Blueprint technologies">
                {activeBlueprint.footerTags.map((tag) => (
                  <li key={tag} className="tag tag-accent">
                    {tag}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </motion.aside>
      </div>
    </section>
  );
}
