// Policy — a lightweight informational page for Privacy, Terms and
// Cookie notices. Receives a 'type' prop from App.jsx router.
// ELYRA is a demo project; these pages clarify that no real data
// is collected or processed.

import { Link } from 'react-router-dom';

const POLICIES = {
  privacy: {
    label: 'Legal',
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'About this document',
        body: 'ELYRA — The Drape is a fictional fashion e-commerce brand created as a college front-end engineering project. This page exists as a design placeholder. No real personal data is collected, stored on a server, or shared with any third party.',
      },
      {
        heading: 'What we store locally',
        body: 'Your cart, wishlist and login details are saved in your browser\'s LocalStorage. This data never leaves your device. Clearing your browser data removes it completely.',
      },
      {
        heading: 'Cookies',
        body: 'This demonstration site does not use tracking cookies, analytics scripts or advertising pixels. The only browser storage in use is LocalStorage for cart and session data.',
      },
      {
        heading: 'Contact',
        body: 'For questions about this project, use the Contact page.',
      },
    ],
  },
  terms: {
    label: 'Legal',
    title: 'Terms & Conditions',
    sections: [
      {
        heading: 'Demonstration project',
        body: 'ELYRA is a demonstration website built for academic purposes. No goods are sold, no payments are processed and no contracts of sale are formed through this website.',
      },
      {
        heading: 'No commercial activity',
        body: 'All products, prices and brand names shown are fictional. Any resemblance to real products or brands is coincidental.',
      },
      {
        heading: 'Intellectual property',
        body: 'All design work, code and content on this site is the original work of the student project authors unless otherwise credited.',
      },
      {
        heading: 'Limitation of liability',
        body: 'Because no real transactions occur, no warranty or guarantee is offered. The site is provided as-is for demonstration and assessment purposes only.',
      },
    ],
  },
  cookies: {
    label: 'Legal',
    title: 'Cookie Policy',
    sections: [
      {
        heading: 'Cookies on ELYRA',
        body: 'ELYRA does not place any cookies on your device. No third-party analytics, advertising or tracking cookies are used.',
      },
      {
        heading: 'LocalStorage',
        body: 'The site uses browser LocalStorage — not cookies — to save your cart, wishlist and account preferences. This data is stored only on your own device and is not transmitted anywhere.',
      },
      {
        heading: 'Managing your data',
        body: 'You can clear all stored data at any time by clearing your browser\'s site data or LocalStorage for this origin. No server-side session is created.',
      },
    ],
  },
};

export default function Policy({ type }) {
  const policy = POLICIES[type] || POLICIES.privacy;

  return (
    <main className="page-main">
      <section className="page-hero contact-hero">
        <span className="page-hero__label">{policy.label}</span>
        <h1 className="page-hero__title">{policy.title}</h1>
        <p className="page-hero__sub">
          ELYRA is a demonstration project. These pages exist for design
          completeness and do not constitute legally binding documents.
        </p>
      </section>

      <section className="policy-body scroll-animate">
        {policy.sections.map((s) => (
          <div key={s.heading} className="policy-section">
            <h2 className="policy-section__heading">{s.heading}</h2>
            <p className="policy-section__text">{s.body}</p>
          </div>
        ))}
        <p className="policy-back">
          <Link to="/" className="policy-back__link">← Back to Home</Link>
        </p>
      </section>
    </main>
  );
}
