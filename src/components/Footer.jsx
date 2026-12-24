import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.role}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={PROFILE.emailHref}>{PROFILE.email}</a>
          <a href="#about">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
