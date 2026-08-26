import RoleTicker from './RoleTicker';
import { asset } from '../lib/asset';
import { profile } from '../data/resume';
import './Hero.css';

/**
 * The hero is now pure type. The backdrop it used to own lives at page level
 * (see App.jsx) so the scene runs the full length of the document rather than
 * ending at the fold, which also means the hero no longer needs its own
 * stacking context or overflow clipping.
 *
 * `motion` is the page-wide motion state, threaded down from App so the pause
 * button also stops the role line from typing.
 */
export default function Hero({ motion = true }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow mono">
            <span className="hero__pin" aria-hidden="true" />
            {profile.location}
            <span className="hero__eyebrow-sep" aria-hidden="true">
              /
            </span>
            <span className="hero__available">Open to opportunities</span>
          </p>

          <h1 className="hero__title" id="hero-title">
            <span className="hero__title-line">{profile.nameLines[0]}</span>
            <span className="hero__title-line hero__title-line--accent">{profile.nameLines[1]}</span>
          </h1>

          <p className="hero__role mono" translate="no">
            <RoleTicker animate={motion} />
          </p>

          <p className="hero__tagline">{profile.tagline}</p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#contact">
              Get in touch
            </a>
            <a className="btn btn--ghost" href="#projects">
              View projects
            </a>
            <a
              className="hero__resume"
              href={asset(profile.resumeFile)}
              download={profile.resumeFile}
            >
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
                <path
                  d="M8 2v8.4M4.6 7.2 8 10.6l3.4-3.4M3 13.2h10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {/* Non-breaking space keeps the unit welded to its number. */}
              <span>Download résumé&nbsp;· PDF, 66&nbsp;KB</span>
            </a>
          </div>
        </div>
      </div>

      <span className="hero__scroll-cue" aria-hidden="true">
        <span className="hero__scroll-cue-line" />
      </span>
    </section>
  );
}
