import { useEffect, useId, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';

export default function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      {project && (
        <div>
          <div className="dialog-header">
            <div>
              <p className="project-category">{project.categoryLabel}</p>
              <h2 id={titleId} className="project-title">
                {project.title}
              </h2>
              <p className="project-tagline" style={{ marginBlockEnd: 0 }}>
                {project.tagline}
              </p>
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-icon"
              aria-label={`Close ${project.title} details`}
              onClick={onClose}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="dialog-body">
            {project.metrics?.length > 0 && (
              <ul className="project-metrics" aria-label="Key project highlights">
                {project.metrics.map((metric) => (
                  <li key={metric} className="project-metric-pill">
                    {metric}
                  </li>
                ))}
              </ul>
            )}

            <div>
              <h3 style={{ fontSize: '1rem', marginBlockEnd: '0.6rem' }}>
                Engineering Breakdown &amp; Architecture
              </h3>
              <ul className="bullet-list" style={{ marginBlockEnd: 0 }}>
                {project.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '1rem', marginBlockEnd: '0.6rem' }}>Complete Tech Stack</h3>
              <ul className="tag-list">
                {project.stack.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="dialog-footer">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <span>Visit Live Platform ({project.domain})</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            ) : (
              <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Internal / Enterprise Deployment
              </span>
            )}
            <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
