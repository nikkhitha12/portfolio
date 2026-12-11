import { profile } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.</p>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)"><GitHubIcon /></a>
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)"><LinkedInIcon /></a>
          )}
          {profile.email && (
            <a href={`mailto:${profile.email}`} aria-label="Send email"><MailIcon /></a>
          )}
          <a href="#home" className="back-top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
