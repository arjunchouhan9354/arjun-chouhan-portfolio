import { motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">Career Trajectory</p>
            <h2 className="section-title">Work Experience &amp; Education</h2>
          </div>
          <p className="section-desc">
            5+ years of continuous full-stack delivery from enterprise SaaS in PHP/Laravel to scaling high-traffic MERN, Next.js, WebRTC, and Generative AI systems.
          </p>
        </div>

        <ol className="timeline">
          {EXPERIENCE.map((job, idx) => (
            <motion.li
              key={`${job.company}-${job.period}`}
              className="timeline-item"
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-head">
                <div>
                  <h3 className="timeline-role">{job.role}</h3>
                  <p className="timeline-company">
                    <Briefcase
                      size={15}
                      style={{ display: 'inline', verticalAlign: '-2px', marginInlineEnd: '6px' }}
                      aria-hidden="true"
                    />
                    {job.company} · {job.location}
                  </p>
                </div>
                <span className="timeline-period">{job.period}</span>
              </div>

              <ul className="bullet-list">
                {job.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <ul className="tag-list" aria-label={`Technologies used at ${job.company}`}>
                {job.stack.map((tech) => (
                  <li key={tech} className="tag tag-accent">
                    {tech}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>

        <motion.div
          className="education-card"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35 }}
        >
          <div>
            <p className="section-eyebrow" style={{ marginBlockEnd: '0.35rem' }}>
              <GraduationCap
                size={15}
                style={{ display: 'inline', verticalAlign: '-2px', marginInlineEnd: '6px' }}
                aria-hidden="true"
              />
              Education
            </p>
            <h3 style={{ fontSize: '1.15rem', marginBlockEnd: '0.25rem' }}>{EDUCATION.degree}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
              {EDUCATION.university} · {EDUCATION.year}
            </p>
            <p className="mono" style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBlockStart: '0.45rem' }}>
              Languages: {EDUCATION.languages.join(' · ')}
            </p>
          </div>

          <div>
            <p className="section-eyebrow" style={{ marginBlockEnd: '0.5rem' }}>
              <Award
                size={15}
                style={{ display: 'inline', verticalAlign: '-2px', marginInlineEnd: '6px' }}
                aria-hidden="true"
              />
              Certifications
            </p>
            <ul className="bullet-list" style={{ marginBlockEnd: 0 }}>
              {EDUCATION.certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
