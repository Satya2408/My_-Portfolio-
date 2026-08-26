import Statement from './Statement';
import './Section.css';

/**
 * Shared shell for every content section: the numbered eyebrow, the heading
 * that the section is labelled by, and an optional lead paragraph.
 *
 * The <h2> owns the id used by aria-labelledby so the section has an accessible
 * name even where the visual design de-emphasises the heading.
 *
 * The lead runs through the scroll reveal so the effect carries all the way down
 * the page rather than appearing once in About and never again. No rotation here
 * though — a tilt on a short paragraph sitting directly under a heading reads as
 * a layout bug, not an effect.
 */
export default function Section({ id, index, title, lead, children, className = '' }) {
  const titleId = `${id}-title`;

  return (
    <section id={id} className={['section', className].filter(Boolean).join(' ')} aria-labelledby={titleId}>
      <div className="container">
        <header className="section__head">
          <p className="section__eyebrow mono" aria-hidden="true">
            <span className="section__eyebrow-num">{String(index).padStart(2, '0')}</span>
            <span className="section__eyebrow-rule" />
            {title}
          </p>
          <h2 id={titleId} className="section__title">
            {title}
          </h2>
          {lead ? (
            <Statement className="section__lead" baseRotation={0} baseOpacity={0.26} blurStrength={4}>
              {lead}
            </Statement>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  );
}
