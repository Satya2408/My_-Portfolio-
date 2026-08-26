import Section from './Section';
import Reveal from './Reveal';
import { achievements, certifications, education, leadership } from '../data/resume';
import './Education.css';

export default function Education() {
  return (
    <Section
      id="education"
      index={5}
      title="Education"
      lead="Where I study, what I have certified, and what I do outside the syllabus."
    >
      <div className="edu">
        <div className="edu__col">
          <Reveal>
            <h3 className="edu__subhead">Degree</h3>
            <ul className="edu__list">
              {education.map((item) => (
                <li className="degree" key={item.degree}>
                  <p className="degree__name">{item.degree}</p>
                  <p className="degree__meta">
                    {item.org}
                    {item.period ? (
                      <>
                        <span className="edu__sep" aria-hidden="true">
                          ·
                        </span>
                        <span className="nums">{item.period}</span>
                      </>
                    ) : null}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80}>
            <h3 className="edu__subhead">Leadership &amp; activities</h3>
            <ul className="edu__list">
              {leadership.map((item) => (
                <li className="role" key={`${item.role}-${item.org}`}>
                  <p className="role__name">{item.role}</p>
                  <p className="role__org">{item.org}</p>
                  {/* Only the first entry carries detail in the résumé. */}
                  {item.points ? (
                    <ul className="role__points">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="edu__col">
          <Reveal delay={40}>
            <h3 className="edu__subhead">Certifications</h3>
            <ul className="edu__list edu__list--certs">
              {certifications.map((cert) => (
                <li className="cert" key={cert.name}>
                  <span className="cert__name">{cert.name}</span>
                  <span className="cert__issuer">{cert.issuer}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <h3 className="edu__subhead">Achievements</h3>
            <ul className="edu__list edu__list--bullets">
              {achievements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
