import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/Icons';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { PROFILE } from '@/data/profile';
import styles from './Contact.module.scss';

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const trimmedName = values.name.trim();
  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  const trimmedSubject = values.subject.trim();
  if (!trimmedSubject) {
    errors.subject = 'Please enter a subject.';
  } else if (trimmedSubject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  const trimmedMessage = values.message.trim();
  if (!trimmedMessage) {
    errors.message = 'Please enter a message.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

function buildMailtoUrl(values: ContactFormValues): string {
  const body = `Hi Balaganeshan,\n\n${values.message.trim()}\n\nBest regards,\n${values.name.trim()}\n${values.email.trim()}`;
  const params = new URLSearchParams({
    subject: values.subject.trim(),
    body,
  });
  return `mailto:${PROFILE.email}?${params.toString().replace(/\+/g, '%20')}`;
}

export function Contact() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const githubLink = PROFILE.socials.find((s) => s.id === 'github');
  const linkedinLink = PROFILE.socials.find((s) => s.id === 'linkedin');

  const handleChange =
    (field: keyof ContactFormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const nextValue = event.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      setPreparedMailto(null);
      if (errors[field]) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedMailto(null);
      return;
    }

    setErrors({});
    setPreparedMailto(buildMailtoUrl(values));
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setPreparedMailto(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeading
          id="contact-heading"
          index="06"
          eyebrow="Contact"
          title="Get in Touch"
          subtitle="Open to discussing software engineering opportunities, full-stack systems, and AI application development."
        />

        <div className={styles.grid}>
          <Reveal className={styles.infoColumn}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Direct Contact</h3>
              <p className={styles.infoText}>
                Feel free to reach out directly via email or connect on GitHub and LinkedIn.
              </p>

              <ul className={styles.contactList}>
                <li className={styles.contactItem}>
                  <span className={styles.contactIcon} aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div className={styles.contactMeta}>
                    <span className={styles.contactLabel}>Email</span>
                    <div className={styles.emailRow}>
                      <a href={`mailto:${PROFILE.email}`} className={styles.contactLink}>
                        {PROFILE.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className={styles.copyBtn}
                        aria-label={copiedEmail ? 'Email copied' : 'Copy email address'}
                        title={copiedEmail ? 'Copied!' : 'Copy email address'}
                      >
                        {copiedEmail ? (
                          <Check size={14} aria-hidden="true" />
                        ) : (
                          <Copy size={14} aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                </li>

                {githubLink ? (
                  <li className={styles.contactItem}>
                    <span className={styles.contactIcon} aria-hidden="true">
                      <GitHubIcon size={18} />
                    </span>
                    <div className={styles.contactMeta}>
                      <span className={styles.contactLabel}>GitHub</span>
                      <a
                        href={githubLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.contactLink}
                      >
                        {githubLink.value}
                      </a>
                    </div>
                  </li>
                ) : null}

                {linkedinLink ? (
                  <li className={styles.contactItem}>
                    <span className={styles.contactIcon} aria-hidden="true">
                      <LinkedInIcon size={18} />
                    </span>
                    <div className={styles.contactMeta}>
                      <span className={styles.contactLabel}>LinkedIn</span>
                      <a
                        href={linkedinLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.contactLink}
                      >
                        {linkedinLink.value}
                      </a>
                    </div>
                  </li>
                ) : null}

                <li className={styles.contactItem}>
                  <span className={styles.contactIcon} aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div className={styles.contactMeta}>
                    <span className={styles.contactLabel}>Location</span>
                    <span className={styles.contactValue}>{PROFILE.location}</span>
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.06} className={styles.formCard}>
            <div className={styles.formHeader}>
              <h3 className={styles.infoTitle}>Send a Message</h3>
              <p className={styles.fallbackNotice}>
                No backend mail server is connected on this static site. Submitting validates your
                message and prepares a pre-filled <code>mailto:</code> draft to open in your email
                client.
              </p>
            </div>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.twoCol}>
                <div className={styles.field}>
                  <label htmlFor="contact-name" className={styles.label}>
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={handleChange('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                  />
                  {errors.name ? (
                    <span id="contact-name-error" className={styles.errorText} role="alert">
                      <AlertCircle size={13} aria-hidden="true" />
                      {errors.name}
                    </span>
                  ) : null}
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-email" className={styles.label}>
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                  />
                  {errors.email ? (
                    <span id="contact-email-error" className={styles.errorText} role="alert">
                      <AlertCircle size={13} aria-hidden="true" />
                      {errors.email}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-subject" className={styles.label}>
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Opportunity, collaboration, or question"
                  value={values.subject}
                  onChange={handleChange('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`${styles.input} ${errors.subject ? styles.inputError : ''}`}
                />
                {errors.subject ? (
                  <span id="contact-subject-error" className={styles.errorText} role="alert">
                    <AlertCircle size={13} aria-hidden="true" />
                    {errors.subject}
                  </span>
                ) : null}
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-message" className={styles.label}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  value={values.message}
                  onChange={handleChange('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                />
                {errors.message ? (
                  <span id="contact-message-error" className={styles.errorText} role="alert">
                    <AlertCircle size={13} aria-hidden="true" />
                    {errors.message}
                  </span>
                ) : null}
              </div>

              <div className={styles.formActions}>
                <button type="submit" className={styles.submitBtn}>
                  <Send size={16} aria-hidden="true" />
                  <span>Prepare Email Draft</span>
                </button>
                {(values.name || values.email || values.subject || values.message) && (
                  <button type="button" onClick={handleReset} className={styles.resetBtn}>
                    Clear
                  </button>
                )}
              </div>

              {preparedMailto ? (
                <div className={styles.successBanner} role="status" aria-live="polite">
                  <div className={styles.successTop}>
                    <CheckCircle2 size={18} aria-hidden="true" />
                    <p>
                      Message validated! Use the link below to open this pre-filled draft in your
                      email client.
                    </p>
                  </div>
                  <a href={preparedMailto} className={styles.mailtoBtn}>
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>Open in Email Client</span>
                  </a>
                </div>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
