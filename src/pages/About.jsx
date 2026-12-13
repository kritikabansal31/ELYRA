// About — the original About Us page (bags.html): hero, story,
// values, team, stats and CTA, with its original CSS (scoped
// under .about-page) and the shared ELYRA navbar/footer.

import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-hero__content">
          <p className="about-hero__eyebrow">Our Story</p>
          <h1 className="about-hero__title">Dressed in<br /><em>intention.</em></h1>
          <p className="about-hero__sub">ELYRA was born from a belief that fashion should feel like a second skin — effortless, considered, and made to last beyond seasons.</p>
        </div>
      </section>

      <section className="story">
        <div className="story__inner">
          <div className="story__img-wrap">
            <img src="https://images.unsplash.com/photo-1589363360147-4f2d51541551?w=800&q=85&auto=format&fit=crop" alt="ELYRA Atelier" />
          </div>
          <div>
            <p className="story__eyebrow">Since 2018</p>
            <h2 className="story__title">A house built on the drape.</h2>
            <div className="story__body">
              <p>ELYRA was founded in 2018 by designer Ananya Mehra in a small studio in New Delhi. What started as a collection of twelve silk pieces has grown into a full ready-to-wear house with a flagship store at Connaught Place and a growing global presence.</p>
              <p>Every ELYRA piece begins the same way — with a length of cloth, a single fold, and the question: what is the most beautiful shape this fabric wants to become? We do not design against the cloth. We design with it.</p>
              <p>Our atelier employs 40 skilled artisans. We source only from certified sustainable mills and maintain a strict policy of slow production — nothing is made until it is right.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="values">
        <h2 className="values__heading">What we stand for</h2>
        <div className="values__grid">
          <div className="value-card">
            <div className="value-card__num">01</div>
            <div className="value-card__title">Craft first</div>
            <div className="value-card__text">Every stitch is placed by hand. We refuse to cut corners because our customers wear the consequences.</div>
          </div>
          <div className="value-card">
            <div className="value-card__num">02</div>
            <div className="value-card__title">Slow fashion</div>
            <div className="value-card__text">We release two collections per year, not forty. Less noise, more meaning — pieces that stay relevant for decades.</div>
          </div>
          <div className="value-card">
            <div className="value-card__num">03</div>
            <div className="value-card__title">Sustainable sourcing</div>
            <div className="value-card__text">100% of our fabrics come from certified ethical mills. We offset the carbon footprint of every shipment we send.</div>
          </div>
          <div className="value-card">
            <div className="value-card__num">04</div>
            <div className="value-card__title">Radical transparency</div>
            <div className="value-card__text">We publish our cost breakdowns, our supply chain map, and our factory audit results — publicly, every year.</div>
          </div>
        </div>
      </section>

      <section className="team">
        <h2 className="team__heading">The people behind ELYRA</h2>
        <p className="team__sub">A small, dedicated team of makers, thinkers and dreamers.</p>
        <div className="team__grid">
          <div className="team-card">
            <img className="team-card__img" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80&auto=format&fit=crop" alt="Ananya Mehra" />
            <div className="team-card__body">
              <div className="team-card__name">Ananya Mehra</div>
              <div className="team-card__role">Founder &amp; Creative Director</div>
              <p className="team-card__bio">Trained at NID Ahmedabad and Central Saint Martins, Ananya brings a philosophy of restraint and precision to every collection.</p>
            </div>
          </div>
          <div className="team-card">
            <img className="team-card__img" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80&auto=format&fit=crop" alt="Rohan Kapoor" />
            <div className="team-card__body">
              <div className="team-card__name">Rohan Kapoor</div>
              <div className="team-card__role">Head of Production</div>
              <p className="team-card__bio">With 18 years in luxury manufacturing, Rohan oversees every stage from pattern cutting to final quality control.</p>
            </div>
          </div>
          <div className="team-card">
            <img className="team-card__img" src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80&auto=format&fit=crop" alt="Priya Nair" />
            <div className="team-card__body">
              <div className="team-card__name">Priya Nair</div>
              <div className="team-card__role">Head of Sustainability</div>
              <p className="team-card__bio">Priya leads ELYRA's sourcing partnerships and ensures our environmental commitments are met season after season.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="stats">
        <div className="stats__inner">
          <div><div className="stat__num">2018</div><div className="stat__label">Year Founded</div></div>
          <div><div className="stat__num">40+</div><div className="stat__label">Artisans</div></div>
          <div><div className="stat__num">2</div><div className="stat__label">Collections / Year</div></div>
          <div><div className="stat__num">100%</div><div className="stat__label">Ethical Sourcing</div></div>
        </div>
      </div>

      <section className="cta">
        <h2 className="cta__title">Ready to explore the collection?</h2>
        <p className="cta__sub">New season pieces are now available in store and online.</p>
        <div className="cta__btns">
          <Link to="/womenswear" className="btn-gold">Shop Womenswear</Link>
          <Link to="/contact" className="btn-outline">Get in Touch</Link>
        </div>
      </section>
    </div>
  );
}
