import { Link } from 'react-router-dom';
import Section from '../components/Section.jsx';
import VentureCard from '../components/VentureCard.jsx';
import { applications, solutions, ventures } from '../ventures/ventureData.js';
import { useState } from 'react';

export default function Home() {
  const [subscribed, setSubscribed] = useState(false);
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="eyebrow">SO. Stay Original™</div>
          <h1>Think.<br />Create.<br />Solve.</h1>
          <p className="lead">One ecosystem. Endless possibilities.</p>
          <div className="btn-row">
            <Link className="btn" to="/ecosystem">Explore the ecosystem</Link>
            <Link className="btn ghost" to="/contact">Work with SO</Link>
          </div>
        </div>
      </section>

      <Section eyebrow="Ecosystem" title="Ten ventures. One identity." intro="Each venture has its own catalogue and workflows. Identity, support and account management are shared.">
        <div className="grid">{ventures.map((v) => <VentureCard key={v.slug} venture={v} />)}</div>
      </Section>

      <Section inverse eyebrow="Featured solutions" title="Technology that works for your business.">
        <div className="grid">
          {solutions.map(([n, d]) => (
            <div className="card lift" key={n}><h3>{n}</h3><p>{d}</p></div>
          ))}
        </div>
        <div className="btn-row"><Link className="btn" to="/solutions">All solutions</Link></div>
      </Section>

      <Section eyebrow="SO Easy" title="Budget first. Grow from there.">
        <p>Start with budgets, income and expenses, categories, savings goals and financial education. Bank connections and investment features are later-phase capabilities, subject to partner, legal and regulatory readiness.</p>
        <div className="btn-row"><Link className="btn" to="/ventures/so-easy">Meet SO Easy</Link></div>
      </Section>

      <Section eyebrow="Applications" title="Apps for everyday life.">
        <div className="grid">
          {applications.map(([n, d, s]) => (
            <div className="card lift" key={n}><span className="badge">{s}</span><h3>{n}</h3><p>{d}</p></div>
          ))}
        </div>
      </Section>

      <Section inverse eyebrow="About" title="Stay Original.">
        <p>SO exists to give people and businesses original, trustworthy technology and services under one roof, built to grow over the long term.</p>
        <div className="btn-row"><Link className="btn" to="/about">About SO</Link><Link className="btn" to="/contact">Service enquiry</Link></div>
      </Section>

      <Section eyebrow="Newsletter" title="Stay in the loop.">
        {subscribed ? (
          <div className="msg ok" role="status">Thanks. Newsletter sign-up is not yet connected to an email provider in this starter.</div>
        ) : (
          <form className="form" onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}>
            <label>Email<input type="email" required autoComplete="email" /></label>
            <label style={{ gridTemplateColumns: 'auto 1fr', alignItems: 'start' }}>
              <input type="checkbox" required style={{ width: 'auto' }} />
              <span style={{ fontWeight: 400 }}>I agree to receive SO updates and can unsubscribe at any time.</span>
            </label>
            <button className="btn">Subscribe</button>
          </form>
        )}
      </Section>
    </>
  );
}
