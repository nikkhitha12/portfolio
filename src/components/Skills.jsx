import { skillGroups } from '../data/portfolio';
import { SkillIcon } from './Icons';
import SectionHeading from './SectionHeading';

export default function Skills() {
  return (
    <section id="skills" className="section section-alt" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills-title"
          eyebrow="Technical skills"
          title="My toolkit"
          subtitle="Languages, frameworks and tools I’ve used in coursework and projects."
        />
        <div className="skills-grid">
          {skillGroups.map((g) => (
            <article key={g.title} className={`skill-card card reveal ${g.wide ? 'is-wide' : ''}`}>
              <div className="skill-card-head">
                <span className="icon-tile"><SkillIcon name={g.icon} /></span>
                <h3>{g.title}</h3>
              </div>
              <ul className="chips" aria-label={`${g.title} skills`}>
                {g.skills.map((s) => (
                  <li key={s} className="chip">{s}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
