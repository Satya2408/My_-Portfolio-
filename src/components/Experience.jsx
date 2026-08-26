import Section from './Section';
import Reveal from './Reveal';
import { experience } from '../data/resume';
import './Experience.css';

export default function Experience() {
  return (
    <Section
      id="experience"
      index={3}
      title="Work"
      lead="Internships and simulations, most recent first."
    >
      {/* Ordered, because the sequence is the point. */}
      <ol className="timeline">
        {experience.map((job, i) => (
          <Reveal as="li" className="tl" key={`${job.org}-${job.role}`} delay={i * 80}>
            <span className="tl__marker" aria-hidden="true" />

            <div className="tl__body">
              {/* Two of the three résumé entries carry no dates, so the slot is
                  omitted rather than filled with a guess or an em dash. */}
              {job.period ? <p className="tl__period mono">{job.period}</p> : null}

              <h3 className="tl__role">{job.role}</h3>
              <p className="tl__org">{job.org}</p>

              <ul className="tl__points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <ul className="tl__tags">
                {job.tags.map((tag) => (
                  <li className="chip" key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
