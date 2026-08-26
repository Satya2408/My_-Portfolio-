import Section from './Section';
import Reveal from './Reveal';
import { asset } from '../lib/asset';
import { profile } from '../data/resume';
import './Contact.css';

/* Prefilled so a reply lands in a sensible thread. encodeURIComponent because
   the subject contains spaces and a non-ASCII character. */
const MAIL_HREF = `mailto:${profile.email}?subject=${encodeURIComponent(
  'Opportunity for Kasula Satyakann'
)}`;

function IconMail() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false">
      <rect x="2.5" y="4.5" width="15" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M3 6l7 5 7-5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false">
      <path
        d="M6.2 3.5h2.1l1.2 3-1.6 1.1a8.4 8.4 0 0 0 4.4 4.4l1.1-1.6 3 1.2v2.1a1.8 1.8 0 0 1-2 1.8C8.8 15 5 11.2 4.4 5.5a1.8 1.8 0 0 1 1.8-2z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconPin() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false">
      <path
        d="M10 17s5-4.6 5-8.4A5 5 0 0 0 5 8.6C5 12.4 10 17 10 17z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="8.4" r="1.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export default function Contact() {
  return (
    <Section
      id="contact"
      index={6}
      title="Contact"
      lead="I am looking for a role where I can keep building and keep learning. If that sounds like your team, my inbox is open."
      className="section--contact"
    >
      <div className="contact">
        <Reveal className="contact__actions">
          <a className="btn btn--primary" href={MAIL_HREF}>
            <IconMail />
            Email me
          </a>
          <a
            className="btn btn--ghost"
            href={asset(profile.resumeFile)}
            download={profile.resumeFile}
          >
            Download résumé
          </a>
        </Reveal>

        {/* No form: there is no backend behind this site, and a form that
            silently drops messages is worse than no form at all. */}
        <Reveal as="ul" className="contact__channels" delay={90}>
          <li className="channel">
            <span className="channel__icon" aria-hidden="true">
              <IconMail />
            </span>
            <span className="channel__label mono">Email</span>
            <a className="channel__value" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </li>

          <li className="channel">
            <span className="channel__icon" aria-hidden="true">
              <IconPhone />
            </span>
            <span className="channel__label mono">Phone</span>
            <a className="channel__value nums" href={`tel:${profile.phoneHref}`}>
              {profile.phone}
            </a>
          </li>

          <li className="channel">
            <span className="channel__icon" aria-hidden="true">
              <IconPin />
            </span>
            <span className="channel__label mono">Location</span>
            {/* Plain text, not a link — a map link is not something the résumé
                asks for and would look clickable for no reason. */}
            <span className="channel__value channel__value--static">{profile.location}</span>
          </li>
        </Reveal>
      </div>
    </Section>
  );
}
