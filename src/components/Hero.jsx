import { profile } from '../data/portfolio';
import { ArrowRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon } from './Icons';
import Placeholder from './Placeholder';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            {profile.status}
          </p>
          <p className="hero-hello">Hello, I’m</p>
          <h1 id="hero-title" className="hero-name">
            <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="hero-tagline">{profile.tagline}</p>
          <p className="hero-intro">{profile.intro}</p>
          <p className="hero-location">
            <MapPinIcon width={16} height={16} /> {profile.location}
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Projects <ArrowRightIcon width={18} height={18} />
            </a>
            {profile.resume ? (
              <a href={profile.resume} className="btn btn-ghost" download>
                <DownloadIcon width={18} height={18} /> Download Resume
              </a>
            ) : (
              <Placeholder inline>Resume: add public/resume.pdf</Placeholder>
            )}
            <a href="#contact" className="btn btn-ghost">
              <MailIcon width={18} height={18} /> Contact Me
            </a>
          </div>

          <div className="hero-socials">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label="GitHub profile (opens in a new tab)">
              <GitHubIcon />
              <span>GitHub</span>
            </a>
            {profile.linkedin ? (
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label="LinkedIn profile (opens in a new tab)">
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>
            ) : (
              <Placeholder inline>LinkedIn URL</Placeholder>
            )}
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait">
            <div className="portrait-glow" aria-hidden="true" />
            <div className="portrait-frame">
              <img
                src={profile.photo}
                alt={profile.photoAlt}
                width="760"
                height="1013"
                fetchpriority="high"
                decoding="async"
              />
            </div>
            <div className="portrait-badge glass">
              <span className="badge-label">Focus</span>
              <span className="badge-value">Python · GenAI · Backend</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
