import React from 'react';
import TobenxLogo from '../common/TobenxLogo';
import { WHATSAPP_NUMBER } from '../../config/contact';
import { footerLinkGroups, footerSocialLinks } from './footerData';
import './Footer.css';

function FooterLink({ label, href, whatsapp = false }) {
  const destination = whatsapp
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi, I’m interested in phone accessories.')}`
    : href;
  const external = whatsapp || destination.startsWith('https://');

  return (
    <a
      className="footer-link"
      href={destination}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      {label}
    </a>
  );
}

function FooterLinkGroup({ title, links }) {
  return (
    <nav className="footer-link-group" aria-label={title}>
      <h2 className="footer-link-group__title">{title}</h2>
      <ul className="footer-link-group__list">
        {links.map((link) => (
          <li key={link.label}><FooterLink {...link} /></li>
        ))}
      </ul>
    </nav>
  );
}

function SocialIcon({ platform }) {
  const common = { width: 17, height: 17, viewBox: '0 0 24 24', 'aria-hidden': true };

  switch (platform) {
    case 'Facebook':
      return <svg {...common}><path fill="currentColor" d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.2v3.2H10V21h3.4Z" /></svg>;
    case 'X':
      return <svg {...common}><path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.8 5.7 22H2.5l7.3-8.4L2 2h6.5l4.5 6.7L18.9 2Zm-1.1 17.9h1.7L7.5 4H5.7l12.1 15.9Z" /></svg>;
    case 'YouTube':
      return <svg {...common}><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" /></svg>;
    case 'Instagram':
      return <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.8" r=".8" fill="currentColor" stroke="none" /></svg>;
    case 'TikTok':
      return <svg {...common}><path fill="currentColor" d="M19.6 7.3a6.8 6.8 0 0 1-4.2-1.5v8.1a6.2 6.2 0 1 1-5.4-6.1v3.5a2.8 2.8 0 1 0 1.9 2.7V2h3.5a6.7 6.7 0 0 0 4.2 4.1v1.2Z" /></svg>;
    case 'LinkedIn':
      return <svg {...common}><path fill="currentColor" d="M5.2 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3.5 9h3.4v11.5H3.5V9Zm5.5 0h3.3v1.6h.1A3.6 3.6 0 0 1 15.7 8c3.5 0 4.2 2.3 4.2 5.3v7.2h-3.4v-6.4c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3v6.5H9V9Z" /></svg>;
    default:
      return null;
  }
}

function FooterSocialLink({ label, href }) {
  return (
    <a className="footer-social-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
      <SocialIcon platform={label} />
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer" data-component-name="footer">
      <div className="site-footer__inner">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-brand__logo" href="#main" aria-label="Tobenx home">
              <TobenxLogo variant="stacked" size="lg" />
            </a>
            <p className="footer-brand__description">
              Digital services, stores, learning, and career tools for businesses and people.
            </p>
          </div>

          <div className="footer-link-groups">
            {footerLinkGroups.map((group) => <FooterLinkGroup key={group.title} {...group} />)}
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">© {new Date().getFullYear()} Tobenx. All rights reserved.</p>

          <nav className="footer-socials" aria-label="Social media">
            {footerSocialLinks.map((link) => <FooterSocialLink key={link.label} {...link} />)}
          </nav>
        </div>
      </div>
    </footer>
  );
}
