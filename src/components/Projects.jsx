import { projects } from '../data/portfolio';
import ProjectCard from './ProjectCard';
import SectionHeading from './SectionHeading';

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          eyebrow="Featured projects"
          title="Things I’ve built"
          subtitle="Projects across Generative AI, backend development and DevOps."
        />
        <div className="projects-featured">
          {featured.map((p) => <ProjectCard key={p.name} project={p} />)}
        </div>
        <div className="projects-grid">
          {others.map((p) => <ProjectCard key={p.name} project={p} />)}
        </div>
      </div>
    </section>
  );
}
