import { useId, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const formHeadingId = useId();
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submittedNotice, setSubmittedNotice] = useState('');
  const [copiedKey, setCopiedKey] = useState('');

  const validateField = (field, val) => {
    const trimmed = val.trim();
    if (field === 'name') {
      if (!trimmed) return 'Please enter your name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
    }
    if (field === 'email') {
      if (!trimmed) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Please enter a valid email address (e.g. recruiter@company.com).';
      }
    }
    if (field === 'message') {
      if (!trimmed) return 'Please include a brief note about the role or project.';
      if (trimmed.length < 10) return 'Message should be at least 10 characters.';
    }
    return '';
  };

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      const nextErr = validateField(field, nextValue);
      if (!nextErr) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[field];
          return copy;
        });
      }
    }
  };

  const handleBlur = (field) => (event) => {
    const val = event.target.value;
    if (!val.trim() && !errors[field]) return;
    const err = validateField(field, val);
    setErrors((prev) => {
      if (!err) {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      }
      return { ...prev, [field]: err };
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    };

    const filteredErrors = Object.fromEntries(
      Object.entries(nextErrors).filter(([, msg]) => Boolean(msg))
    );

    if (Object.keys(filteredErrors).length > 0) {
      setErrors(filteredErrors);
      setSubmittedNotice('');
      if (filteredErrors.name) nameRef.current?.focus();
      else if (filteredErrors.email) emailRef.current?.focus();
      else if (filteredErrors.message) messageRef.current?.focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${values.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );

    try {
      await navigator.clipboard.writeText(
        `To: ${PROFILE.email}\nSubject: Portfolio Inquiry from ${values.name.trim()}\n\n${values.message.trim()}\nReply-To: ${values.email.trim()}`
      );
      setSubmittedNotice(
        'Message drafted in your email client and copied to clipboard as a backup. Thank you for reaching out!'
      );
    } catch {
      setSubmittedNotice(
        `Opening your default email client addressed to ${PROFILE.email}.`
      );
    }

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">Get In Touch</p>
            <h2 className="section-title">Open to Full Stack &amp; MERN Roles</h2>
          </div>
          <p className="section-desc">
            Currently serving notice period and available as an immediate joiner for Full Stack, MERN Stack, React/Next.js Frontend, or Node.js Backend engineering roles.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-cards">
            <div className="contact-item">
              <div className="contact-item-left">
                <div className="contact-icon-box" aria-hidden="true">
                  <Mail size={19} />
                </div>
                <div>
                  <p className="contact-label">Email</p>
                  <a href={PROFILE.emailHref} className="contact-value">
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                aria-label="Copy email address"
                onClick={() => handleCopyValue('email', PROFILE.email)}
              >
                {copiedKey === 'email' ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="contact-item">
              <div className="contact-item-left">
                <div className="contact-icon-box" aria-hidden="true">
                  <Phone size={19} />
                </div>
                <div>
                  <p className="contact-label">Phone</p>
                  <a href={PROFILE.phoneHref} className="contact-value">
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                aria-label="Copy phone number"
                onClick={() => handleCopyValue('phone', PROFILE.phone)}
              >
                {copiedKey === 'phone' ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="contact-item">
              <div className="contact-item-left">
                <div className="contact-icon-box" aria-hidden="true">
                  <ExternalLink size={19} />
                </div>
                <div>
                  <p className="contact-label">LinkedIn</p>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-value"
                  >
                    {PROFILE.linkedinDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-item-left">
                <div className="contact-icon-box" aria-hidden="true">
                  <MapPin size={19} />
                </div>
                <div>
                  <p className="contact-label">Location &amp; Notice</p>
                  <p className="contact-value">
                    {PROFILE.location} · {PROFILE.availability}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h3 id={formHeadingId} style={{ fontSize: '1.25rem', marginBlockEnd: '0.35rem' }}>
              Send a Direct Message
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBlockEnd: '1.25rem' }}>
              Compose your inquiry below to draft an email directly to {PROFILE.email}.
            </p>

            <form aria-labelledby={formHeadingId} onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor={nameId} className="form-label">
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameRef}
                  id={nameId}
                  name="name"
                  type="text"
                  autoComplete="name"
                  enterKeyHint="next"
                  required
                  minLength={2}
                  className="form-input"
                  value={values.name}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  aria-invalid={errors.name ? 'true' : undefined}
                  aria-describedby={errors.name ? `${nameId}-err` : undefined}
                />
                {errors.name && (
                  <span id={`${nameId}-err`} className="form-error">
                    <AlertCircle size={15} aria-hidden="true" />
                    <span>{errors.name}</span>
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor={emailId} className="form-label">
                  Work or personal email <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={emailRef}
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  required
                  className="form-input"
                  value={values.email}
                  onChange={handleChange('email')}
                  onBlur={handleBlur('email')}
                  aria-invalid={errors.email ? 'true' : undefined}
                  aria-describedby={errors.email ? `${emailId}-err` : undefined}
                />
                {errors.email && (
                  <span id={`${emailId}-err`} className="form-error">
                    <AlertCircle size={15} aria-hidden="true" />
                    <span>{errors.email}</span>
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor={messageId} className="form-label">
                  Role or project details <span aria-hidden="true">*</span>
                </label>
                <span id={`${messageId}-hint`} className="form-hint">
                  Minimum 10 characters. Share role, tech stack, or interview timeline.
                </span>
                <textarea
                  ref={messageRef}
                  id={messageId}
                  name="message"
                  required
                  minLength={10}
                  className="form-textarea"
                  value={values.message}
                  onChange={handleChange('message')}
                  onBlur={handleBlur('message')}
                  aria-invalid={errors.message ? 'true' : undefined}
                  aria-describedby={
                    errors.message ? `${messageId}-hint ${messageId}-err` : `${messageId}-hint`
                  }
                />
                {errors.message && (
                  <span id={`${messageId}-err`} className="form-error">
                    <AlertCircle size={15} aria-hidden="true" />
                    <span>{errors.message}</span>
                  </span>
                )}
              </div>

              <button type="submit" className="btn btn-primary" style={{ inlineSize: '100%' }}>
                <Send size={17} aria-hidden="true" />
                <span>Compose Email to Arjun</span>
              </button>

              <div role="status" aria-live="polite">
                {submittedNotice && (
                  <div className="form-status">
                    <CheckCircle2 size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} aria-hidden="true" />
                    <span>{submittedNotice}</span>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
