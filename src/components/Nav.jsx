import { useCallback, useEffect, useState } from 'react';
import GooeyNav from './reactbits/GooeyNav';
import StaggeredMenu from './reactbits/StaggeredMenu';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { asset } from '../lib/asset';
import { profile, sections } from '../data/resume';
import './Nav.css';

const DESKTOP_NAV = '(min-width: 1000px)';

const navItems = sections.map((section) => ({ label: section.label, href: `#${section.id}` }));

const menuItems = sections.map((section) => ({
  label: section.label,
  ariaLabel: `Go to the ${section.label} section`,
  link: `#${section.id}`,
}));

const socialItems = [
  { label: 'Email', link: `mailto:${profile.email}` },
  { label: 'Phone', link: `tel:${profile.phoneHref}` },
];

export default function Nav({ activeIndex }) {
  const isDesktop = useMediaQuery(DESKTOP_NAV);
  const [scrolled, setScrolled] = useState(false);

  // The header is transparent over the hero and picks up a backdrop once the
  // page scrolls, so nav labels never sit on unpredictable content.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      // Defer the scrollY read into the frame so it batches with other reads.
      frame = requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY > 24);
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /**
   * While the small-screen panel is open, the page behind it is made inert and
   * scroll-locked. StaggeredMenu handles its own panel, but it has no concept of
   * the rest of the document — without this, focus tabs straight through the
   * overlay into content the visitor cannot see.
   */
  const setPageBlocked = useCallback((blocked) => {
    const main = document.getElementById('main');
    if (main) main.inert = blocked;
    document.body.style.overflow = blocked ? 'hidden' : '';
  }, []);

  const handleMenuOpen = useCallback(() => setPageBlocked(true), [setPageBlocked]);
  const handleMenuClose = useCallback(() => setPageBlocked(false), [setPageBlocked]);

  // Never leave the page inert if this unmounts mid-transition (e.g. the
  // viewport crosses the breakpoint while the panel is open).
  useEffect(() => () => setPageBlocked(false), [setPageBlocked]);

  if (!isDesktop) {
    return (
      <StaggeredMenu
        isFixed
        position="right"
        items={menuItems}
        socialItems={socialItems}
        displaySocials
        displayItemNumbering
        logoUrl={asset('logo.svg')}
        /* Scarlet layers sweep in ahead of the panel. */
        colors={['#ff8a94', '#ff2f45']}
        accentColor="#b30f22"
        menuButtonColor="#f6f4f1"
        openMenuButtonColor="#08080c"
        changeMenuColorOnOpen
        onMenuOpen={handleMenuOpen}
        onMenuClose={handleMenuClose}
      />
    );
  }

  return (
    <header className={['siteheader', scrolled && 'is-scrolled'].filter(Boolean).join(' ')}>
      <div className="siteheader__inner">
        <a className="siteheader__brand" href="#top" aria-label={`${profile.name} — back to top`}>
          <span className="siteheader__brand-dot" aria-hidden="true" />
          <span className="siteheader__brand-name" translate="no">
            {profile.shortName}
          </span>
        </a>

        <nav className="siteheader__nav" aria-label="Sections">
          <GooeyNav
            items={navItems}
            activeIndex={activeIndex}
            initialActiveIndex={activeIndex}
            particleCount={14}
            particleDistances={[78, 8]}
            particleR={92}
            animationTime={560}
            timeVariance={260}
            colors={[1, 2, 3, 1, 2, 4, 1, 3]}
          />
        </nav>

        <a
          className="siteheader__cta"
          href={asset(profile.resumeFile)}
          download={profile.resumeFile}
        >
          <span>Résumé</span>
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
        </a>
      </div>
    </header>
  );
}
