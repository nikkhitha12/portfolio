import { certifications } from '../data/portfolio';
import { AwardIcon, ExternalIcon } from './Icons';
import SectionHeading from './SectionHeading';

// Placeholder entries are shown only during development.
export const visibleCertifications = certifications.filter(
  (c) => !c.placeholder || import.meta.env.DEV
);

export default function Certifications() {
  if (visibleCertifications.length === 0) return null;
  return (
    <section id="certifications" className="section" aria-labelledby="certifications-title">
      <div className="container">
        <SectionHeading id="certifications-title" eyebrow="Certifications" title="Credentials & courses" />
        <div className="cert-grid">
          {visibleCertifications.map((c, i) => (
            <article key={i} className={`cert-card card reveal ${c.placeholder ? 'is-placeholder' : ''}`}>
              <span className="icon-tile"><AwardIcon /></span>
              <div>
                <h3>{c.name}</h3>
                <p className="cert-issuer">{c.issuer}</p>
                <p className="cert-date">{c.date}</p>
                {c.link && (
                  <a href={c.link} target="_blank" rel="noopener noreferrer" className="text-link">
                    View credential <ExternalIcon width={14} height={14} />
                  </a>
                )}
                {c.placeholder && <p className="placeholder-note">✎ Placeholder: edit in src/data/portfolio.js</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
