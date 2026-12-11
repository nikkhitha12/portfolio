import { ExternalIcon, GitHubIcon, StarIcon } from './Icons';
import Placeholder from './Placeholder';

export default function ProjectCard({ project }) {
  const { name, description, tech, github, demo, featured, pipeline } = project;
  return (
    <article className={`project-card card reveal ${featured ? 'is-featured' : ''}`}>
      {featured && (
        <div className="project-visual" aria-hidden="true">
          <div className="terminal">
            <div className="terminal-bar"><span /><span /><span /></div>
            <pre>
              <code>
                <span className="t-dim">› ask</span> “Which students scored above 90?”{'\n'}
                <span className="t-dim">› sql</span> <span className="t-key">SELECT</span> name <span className="t-key">FROM</span> students{'\n'}
                {'      '}<span className="t-key">WHERE</span> score &gt; <span className="t-num">90</span>;
              </code>
            </pre>
          </div>
          {pipeline && (
            <ol className="pipeline">
              {pipeline.map((step, i) => (
                <li key={step}><span className="pipeline-num">{i + 1}</span>{step}</li>
              ))}
            </ol>
          )}
        </div>
      )}

      <div className="project-body">
        {featured && (
          <p className="featured-label"><StarIcon width={14} height={14} /> Featured project</p>
        )}
        <h3 className="project-title">{name}</h3>
        <p className="project-desc">{description}</p>
        <ul className="chips chips-sm" aria-label={`${name} technologies`}>
          {tech.map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>
        <div className="project-actions">
          {github ? (
            <a href={github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm" aria-label={`${name} source code on GitHub (opens in a new tab)`}>
              <GitHubIcon width={16} height={16} /> GitHub
            </a>
          ) : (
            <Placeholder inline>GitHub URL</Placeholder>
          )}
          {demo ? (
            <a href={demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm" aria-label={`${name} live demo (opens in a new tab)`}>
              <ExternalIcon width={16} height={16} /> Live Demo
            </a>
          ) : (
            <Placeholder inline>Live demo URL (optional)</Placeholder>
          )}
        </div>
      </div>
    </article>
  );
}
