import React from 'react';
import { Globe2 } from 'lucide-react';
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
          <div className="footer-region" aria-label="Current region and language">
            <Globe2 size={16} aria-hidden="true" />
            <span>Nigeria</span>
            <span className="footer-region__divider" aria-hidden="true">|</span>
            <span>English</span>
          </div>

          <nav className="footer-socials" aria-label="Social media">
            {footerSocialLinks.map((link) => <FooterLink key={link.label} {...link} />)}
          </nav>
        </div>
      </div>
    </footer>
  );
}
