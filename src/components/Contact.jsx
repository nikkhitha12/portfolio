import { profile } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon, MailIcon, ArrowRightIcon } from './Icons';
import Placeholder from './Placeholder';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const items = [
    profile.email && {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      Icon: MailIcon,
    },
    profile.linkedin && {
      label: 'LinkedIn',
      value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
      href: profile.linkedin,
      Icon: LinkedInIcon,
      external: true,
    },
    {
      label: 'GitHub',
      value: `github.com/${profile.githubUsername}`,
      href: profile.github,
      Icon: GitHubIcon,
      external: true,
    },
  ].filter(Boolean);

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-panel glass reveal">
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title="Let’s work together"
            subtitle="I’m a 2026 graduate looking for entry-level roles in Python, AI/ML, Generative AI and backend development. I’d love to hear from you."
          />
          <ul className="contact-list">
            {items.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  className="contact-item card"
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="icon-tile"><Icon /></span>
                  <span className="contact-text">
                    <span className="contact-label">{label}</span>
                    <span className="contact-value">{value}</span>
                  </span>
                  <ArrowRightIcon className="contact-arrow" width={18} height={18} />
                </a>
              </li>
            ))}
          </ul>
          {!profile.email && <Placeholder>Professional email</Placeholder>}
          {!profile.linkedin && <Placeholder>LinkedIn profile URL</Placeholder>}
        </div>
      </div>
    </section>
  );
}
