import React from 'react';
import { WHATSAPP_NUMBER } from '../../config/contact';
import { TECH_EBOOKS_URL } from '../../config/links';
import './AboutSection.css';

const PILLARS = [
  {
    number: '01',
    title: 'Shop',
    description: (
      <>Explore seasonal fashion, products, and <a href={TECH_EBOOKS_URL} target="_blank" rel="noopener noreferrer">tech e-books</a> from Tobenx.</>
    ),
  },
  {
    number: '02',
    title: 'Build',
    description: 'Websites, automation, marketing, and cloud support to help businesses grow online.',
  },
  {
    number: '03',
    title: 'Learn',
    description: 'Practical learning in technology, design, and marketing through Tobenx Academy.',
  },
  {
    number: '04',
    title: 'Connect',
    description: 'Job and talent tools that help people find work and businesses find the right skills.',
  },
];

export default function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-heading">
      <div className="about-section__inner">
        <div className="about-section__intro">
          <p className="about-section__eyebrow">About Tobenx</p>
          <h2 id="about-heading">Shop, build, learn, and grow with Tobenx.</h2>
          <p className="about-section__summary">
            Tobenx brings together places to shop, services to help businesses grow, practical learning,
            and tools for finding work. Explore{' '}
            <a href="#season-x">Season X</a>, shop{' '}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi, I’m interested in shopping.')}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Shop
            </a>, and{' '}
            <a href={TECH_EBOOKS_URL} target="_blank" rel="noopener noreferrer">discover tech e-books</a>, or learn how Tobenx can support your business and career.
          </p>
        </div>

        <div className="about-section__pillars">
          {PILLARS.map((pillar) => (
            <article className="about-pillar" key={pillar.number}>
              <span className="about-pillar__number">{pillar.number}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
