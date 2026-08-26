import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import './Reveal.css';

/**
 * Reveals its children once on first scroll into view.
 *
 * Only opacity and transform are animated (both compositor-friendly), and the
 * observer is disconnected after the first hit so scrolling back up does not
 * replay it — re-entrance animations read as jitter, not delight.
 *
 * With reduced motion requested the content is simply present from the start.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const ref = useRef(null);
  const [shown, setShown] = useState(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setShown(true);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      // Fire a little before the element is fully on screen so the motion has
      // finished by the time it reaches comfortable reading position.
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <Tag
      ref={ref}
      className={['reveal', shown && 'is-shown', className].filter(Boolean).join(' ')}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
