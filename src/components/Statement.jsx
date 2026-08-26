import ScrollReveal from './reactbits/ScrollReveal';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

/**
 * A pull-statement whose words brighten and sharpen as the page scrolls past.
 *
 * The seam between the vendored ScrollReveal and this site:
 *
 * - `as="div"` because the surrounding <Section> already owns the real <h2>.
 *   The stock component hardcodes a heading, which would put a second, phantom
 *   heading into the outline.
 * - `animate` is off under reduced motion. The effect's whole mechanism is
 *   starting the text unreadable and revealing it on scroll, which is precisely
 *   what someone asking for reduced motion is asking not to happen.
 * - `baseOpacity` is raised from the stock 0.1. At 10%, body ink on a near-black
 *   page is not dim, it is invisible — mid-scroll you would be looking at a
 *   paragraph with a hole in it. 0.22 still reads as unlit but keeps the words
 *   legible the entire way through.
 *
 * The three feel knobs are forwarded so the same seam covers both uses: the big
 * display pull-quote in About, and the quieter section leads.
 */
export default function Statement({
  children,
  className = '',
  baseOpacity = 0.22,
  baseRotation = 2,
  blurStrength = 6,
  enableBlur = true,
}) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <ScrollReveal
      as="div"
      animate={!prefersReducedMotion}
      containerClassName={className}
      baseOpacity={baseOpacity}
      baseRotation={baseRotation}
      blurStrength={blurStrength}
      enableBlur={enableBlur}
    >
      {children}
    </ScrollReveal>
  );
}
