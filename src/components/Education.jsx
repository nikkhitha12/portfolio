import { education } from '../data/portfolio';
import { GradCapIcon } from './Icons';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id="education" className="section section-alt" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading id="education-title" eyebrow="Education" title="Academic background" />
        <div className="edu-list">
          {education.map((e) => (
            <article key={e.degree} className="edu-card card reveal">
              <span className="icon-tile icon-tile-lg"><GradCapIcon width={26} height={26} /></span>
              <div className="edu-main">
                <h3>{e.degree}</h3>
                <p className="edu-inst">{e.institution} · {e.location}</p>
              </div>
              <div className="edu-meta">
                <span className="edu-period">{e.period}</span>
                <span className="edu-score">{e.score}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
