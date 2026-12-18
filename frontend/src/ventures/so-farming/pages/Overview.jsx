import { Link } from 'react-router-dom';
import Section from '../../../components/Section.jsx';
import { categories, steps } from '../catalogue/farmingData.js';

const base = '/ventures/so-farming';
export default function Overview() {
  return (
    <>
      <section className="farm-hero">
        <div className="container">
          <div className="eyebrow">SO FARMING · Planned</div>
          <h1>From farm to your table</h1>
          <p style={{ color: '#fff', fontSize: '1.2rem' }}>Growing responsibly. Supplying reliably. Connecting farms to people. SO FARMING combines selected SO-operated farms with a network of verified partner farms across South Africa.</p>
          <div className="btn-row">
            <Link className="btn green" to={`${base}/products`}>Explore products</Link>
            <Link className="btn ghost" to={`${base}/partner-network`}>Become a farm partner</Link>
          </div>
        </div>
      </section>
      <div className="container farm-strip">
        <span>Eggs</span><span>•</span><span>Dairy</span><span>•</span><span>Meat</span><span>•</span><span>Fresh produce</span><span>•</span>
        <span>South African supply focus</span><span>•</span><span>Quality checks</span><span>•</span><span>Traceable batches where active</span>
      </div>
      <Section eyebrow="Shop by category" title="What we supply">
        <div className="grid">{categories.map((c) => (
          <Link key={c.slug} to={`${base}/${c.slug}`} className="card"><h3>{c.label}</h3><p>{c.blurb}</p><span className="more">View →</span></Link>
        ))}</div>
      </Section>
      <Section inverse eyebrow="How it works" title="The chain, honestly described">
        <div className="grid">{steps.map(([t, d], i) => <div className="card" key={t}><div className="icon">{i + 1}</div><h3>{t}</h3><p>{d}</p></div>)}</div>
        <p style={{ marginTop: 24 }}>Capacity is growing in stages; we do not overstate what is live today.</p>
      </Section>
      <Section eyebrow="Featured products" title="Catalogue launching in stages">
        <div className="notice">Product listings, pack sizes, availability and pricing are published only once supply and compliance are confirmed. For now, request wholesale pricing.</div>
        <div className="btn-row"><Link className="btn" to={`${base}/retail`}>Request wholesale pricing</Link></div>
      </Section>
      <Section eyebrow="Partner farmers" title="Grow with SO FARMING">
        <p>Apply to become a verified partner farm. Applications are reviewed before any operational access is granted.</p>
        <div className="btn-row"><Link className="btn green" to={`${base}/partner-network`}>Learn about the programme</Link></div>
      </Section>
      <Section inverse eyebrow="Retail and hospitality" title="Reliable bulk supply">
        <p>Bulk supply, recurring orders and specifications for retailers, restaurants and caterers.</p>
        <div className="btn-row"><Link className="btn" to={`${base}/retail`}>Wholesale enquiry</Link></div>
      </Section>
    </>
  );
}
