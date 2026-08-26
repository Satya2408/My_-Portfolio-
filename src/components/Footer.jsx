import { profile } from '../data/resume';
import './Footer.css';

export default function Footer() {
  /* Evaluated at render, so the notice never goes stale. */
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__name">{profile.name}</p>
          <p className="footer__role mono" translate="no">
            {profile.roleLong}
          </p>
        </div>

        <div className="footer__meta">
          <p className="footer__copy">
            © <span className="nums">{year}</span> {profile.name}
          </p>
          {/* Credit where it is due — the interface components are vendored, not
              written from scratch. */}
          <p className="footer__credit">
            Built with React and Vite. Interface components from React&nbsp;Bits.
          </p>
        </div>

        <a className="footer__top" href="#top">
          <span>Back to top</span>
          <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" focusable="false">
            <path
              d="M8 13.2V3.4M4.4 7 8 3.4 11.6 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </footer>
  );
}
