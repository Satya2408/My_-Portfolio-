import Section from './Section';
import Reveal from './Reveal';
import BorderGlow from './reactbits/BorderGlow';
import { projects } from '../data/resume';
import './Projects.css';

/**
 * The mesh gradient painted into the card's border on hover. A short arc around
 * the scarlet accent, shared by all four cards so the grid reads as one family
 * while each card's own `glow` hue tints its halo.
 */
const BORDER_COLORS = ['#ff2f45', '#ff8a94', '#ffd9a0'];

export default function Projects() {
  return (
    <Section
      id="projects"
      index={4}
      title="Projects"
      lead="Four things I have built, and what each one actually does."
    >
      <ul className="projects">
        {projects.map((project, i) => (
          <Reveal as="li" className="projects__item" key={project.name} delay={(i % 2) * 90}>
            {/*
              A panel, not a link — none of these have a public repo or demo URL
              in the résumé, so the card deliberately has no hover lift, no
              pointer cursor and nothing that promises a click
              that does not exist. The glow is ambient only.
            */}
            <BorderGlow
              className="pcard"
              backgroundColor="var(--bg-1)"
              glowColor={project.glow}
              colors={BORDER_COLORS}
              borderRadius={18}
              glowRadius={36}
              glowIntensity={0.85}
              edgeSensitivity={26}
              fillOpacity={0.32}
            >
              <div className="pcard__inner">
                <header className="pcard__head">
                  <span className="pcard__num mono" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="pcard__name">{project.name}</h3>
                    <p className="pcard__subtitle">{project.subtitle}</p>
                  </div>
                </header>

                <p className="pcard__blurb">{project.blurb}</p>

                <ul className="pcard__points">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <ul className="pcard__tags">
                  {project.tags.map((tag) => (
                    <li className="chip" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </BorderGlow>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
