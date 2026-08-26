import Section from './Section';
import Reveal from './Reveal';
import Statement from './Statement';
import { education, profile, stats } from '../data/resume';
import './About.css';

export default function About() {
  const school = education[0];

  return (
    <Section id="about" index={1} title="About">
      {/* The résumé's objective statement, carried by the scroll reveal. It is
          the section's lead — printed once, here, and nowhere else. */}
      <Statement className="about__statement">{profile.summary}</Statement>

      <div className="about">
        <Reveal className="about__body">
          <dl className="about__facts">
            <div className="about__fact">
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div className="about__fact">
              <dt>Studying</dt>
              <dd>
                {school.degree}
                <span className="about__fact-sub">
                  {school.org} · <span className="nums">{school.period}</span>
                </span>
              </dd>
            </div>
            <div className="about__fact">
              <dt>Reach me</dt>
              <dd>
                <a className="about__link" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>

        {/* A list, because these are four peer facts rather than a table of
            related measures. */}
        <Reveal as="ul" className="about__stats" delay={90}>
          {stats.map((stat) => (
            <li className="stat" key={stat.label}>
              <p className="stat__value nums">
                {stat.value}
                {stat.unit ? <span className="stat__unit">{stat.unit}</span> : null}
              </p>
              {/* pre-line honours the authored line break in the data while
                  still allowing normal rewrapping when the track narrows. */}
              <p className="stat__label">{stat.label}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
