import { useEffect, useId, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'about', label: 'Overview' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

function getSystemDark() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function getEffectiveScheme() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const content = meta?.getAttribute('content');
  if (content === 'dark' || content === 'light') {
    return content;
  }
  return getSystemDark() ? 'dark' : 'light';
}

export default function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileNavId = useId();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const syncFromStorage = (event) => {
      if (event.key !== 'color-scheme') return;
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (!meta) return;
      if (event.newValue === 'light' || event.newValue === 'dark') {
        meta.setAttribute('content', event.newValue);
      } else {
        meta.setAttribute('content', 'light dark');
      }
    };
    window.addEventListener('storage', syncFromStorage);
    return () => window.removeEventListener('storage', syncFromStorage);
  }, []);

  const handleToggleTheme = () => {
    const current = getEffectiveScheme();
    const target = current === 'dark' ? 'light' : 'dark';
    const systemScheme = getSystemDark() ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="color-scheme"]');

    try {
      if (target === systemScheme) {
        localStorage.removeItem('color-scheme');
        meta?.setAttribute('content', 'light dark');
      } else {
        localStorage.setItem('color-scheme', target);
        meta?.setAttribute('content', target);
      }
    } catch {
      meta?.setAttribute('content', target);
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />

      <header className="site-header">
        <div className="container header-inner">
          <a href="#about" className="brand-link">
            <span className="brand-badge" aria-hidden="true">
              {PROFILE.initials}
            </span>
            <span>{PROFILE.name}</span>
          </a>

          <nav className="primary-nav" aria-label="Primary">
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="nav-link"
                    aria-current={activeSection === item.id ? 'true' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="btn btn-ghost btn-icon theme-toggle"
              onClick={handleToggleTheme}
            >
              <span className="theme-toggle__dark">
                <Moon size={18} aria-hidden="true" />
                <span className="visually-hidden">Switch to dark theme</span>
              </span>
              <span className="theme-toggle__light">
                <Sun size={18} aria-hidden="true" />
                <span className="visually-hidden">Switch to light theme</span>
              </span>
            </button>

            <a
              href={PROFILE.resumePdfPath}
              download="Arjun_Chouhan_MERN_Developer.pdf"
              className="btn btn-secondary btn-sm"
            >
              <Download size={16} aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              className="btn btn-ghost btn-icon mobile-menu-btn"
              aria-expanded={menuOpen}
              aria-controls={mobileNavId}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div id={mobileNavId} className="container mobile-drawer">
            <nav aria-label="Mobile">
              <ul className="mobile-nav-list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="nav-link"
                      aria-current={activeSection === item.id ? 'true' : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
