import { useId, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export default function SkillsSection() {
  const [query, setQuery] = useState('');
  const searchInputId = useId();
  const normalizedQuery = query.trim().toLowerCase();

  const matchCount = useMemo(() => {
    if (!normalizedQuery) return null;
    let count = 0;
    for (const group of SKILL_CATEGORIES) {
      for (const skill of group.items) {
        if (skill.toLowerCase().includes(normalizedQuery)) {
          count += 1;
        }
      }
    }
    return count;
  }, [normalizedQuery]);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">Technical Arsenal</p>
            <h2 className="section-title">Full-Stack &amp; Infrastructure Matrix</h2>
          </div>
          <p className="section-desc">
            Production expertise spanning modern React/Next.js front-ends, Node.js microservices, Generative AI pipelines, distributed caching, cloud CDN delivery, and automated testing.
          </p>
        </div>

        <search className="skills-toolbar">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="search-input-wrap"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: '1 1 320px', maxInlineSize: '460px' }}
          >
            <label htmlFor={searchInputId} className="visually-hidden">
              Filter technical skills
            </label>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={18} className="search-icon" aria-hidden="true" />
              <input
                id={searchInputId}
                type="search"
                name="skill_query"
                className="search-input"
                placeholder="Highlight a skill (e.g. Redis, Claude, WebRTC, Jest)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
              />
            </div>
            {query && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setQuery('')}
                aria-label="Clear skill filter"
              >
                <X size={16} aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </form>

          <p role="status" aria-live="polite" className="mono" style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            {normalizedQuery
              ? `${matchCount} matching ${matchCount === 1 ? 'skill' : 'skills'} highlighted`
              : `${SKILL_CATEGORIES.reduce((acc, g) => acc + g.items.length, 0)} verified skills across 7 domains`}
          </p>
        </search>

        <ul className="skills-grid">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.li
              key={category.id}
              className="skill-card"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
            >
              <h3 className="skill-card-title">
                <span>{category.title}</span>
                <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  {category.items.length}
                </span>
              </h3>

              <ul className="tag-list">
                {category.items.map((skill) => {
                  const isMatch = normalizedQuery && skill.toLowerCase().includes(normalizedQuery);
                  const isDimmed = normalizedQuery && !isMatch;
                  return (
                    <li
                      key={skill}
                      className={`tag ${isMatch ? 'skill-match' : ''} ${isDimmed ? 'skill-dim' : ''}`}
                    >
                      {skill}
                    </li>
                  );
                })}
              </ul>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
