import TextType from './reactbits/TextType';
import { profile } from '../data/resume';

/**
 * The hero's role line, typed out one field at a time.
 *
 * Every entry is a claim the résumé actually supports — the skills table, not an
 * aspiration. "React.js (Basic)" is why the frontend line names the languages
 * rather than the framework.
 */
const FIELDS = ['Machine Learning', 'Data Science', 'Backend · MySQL', 'Frontend · HTML/CSS', 'Data Structures'];

/* Kept short on purpose: the prefix plus the longest field still fits one line at
   360px in this face at this tracking, so the line box never changes height and
   nothing below it moves while the text types. */
const PREFIX = 'CS Student · ';

export default function RoleTicker({ animate = true }) {
  /* No typing when motion is off — and no live-region churn either. The static
     line is the same string the rest of the site uses for the role. */
  if (!animate) return profile.roleLong;

  return (
    <>
      {/*
        The animated line is hidden from assistive technology and replaced by one
        stable string. A screen reader pointed at the real thing would announce a
        line that rewrites itself every 60ms, forever; there is no reading of that
        which is useful.
      */}
      <span className="visually-hidden">{profile.roleLong}</span>

      <span aria-hidden="true">
        {PREFIX}
        <TextType
          as="span"
          className="hero__role-type"
          text={FIELDS}
          typingSpeed={62}
          deletingSpeed={26}
          /* Long enough to actually read the field before it starts deleting. */
          pauseDuration={1900}
          /* Lets the hero settle first; the name is what should land first. */
          initialDelay={800}
          variableSpeed={{ min: 46, max: 96 }}
          cursorCharacter="_"
          cursorClassName="hero__role-caret"
          cursorBlinkDuration={0.62}
        />
      </span>
    </>
  );
}
