import Section from './Section';
import Reveal from './Reveal';
import { skillGroups } from '../data/resume';
import './Skills.css';

export default function Skills() {
  return (
    <Section
      id="skills"
      index={2}
      title="Skills"
      lead="What I reach for, grouped by where it sits in a stack rather than by how confident I feel about it."
    >
      <ul className="skills">
        {skillGroups.map((group, i) => (
          /* Staggered, but the step is capped so the last group never waits
             long enough to feel broken. */
          <Reveal as="li" className="skillgroup" key={group.title} delay={Math.min(i, 4) * 70}>
            <h3 className="skillgroup__title">{group.title}</h3>
            {/* Non-interactive chips: no pointer cursor, no hover lift, nothing
                that would promise a click that does not exist. */}
            <ul className="skillgroup__items">
              {group.items.map((item) => (
                <li className="chip" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
