import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../../../services/api.js';
import PageHead from '../../../components/PageHead.jsx';
import Section from '../../../components/Section.jsx';
import StatusLabel from '../components/StatusLabel.jsx';
import { categories } from '../catalogue/farmingData.js';

export default function Products({ category }) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const cat = categories.find((c) => c.slug === category);
  useEffect(() => {
    api(`/farming/products${cat ? `?category=${cat.apiCategory}` : ''}`).then(setItems).catch((e) => setError(e.message));
  }, [cat]);
  return (
    <>
      <PageHead eyebrow="SO Farming" title={cat ? cat.label : 'Products'} intro={cat ? cat.blurb : 'Eggs, dairy, meat and fresh produce.'} />
      <Section>
        <div className="tabs">{categories.map((c) => <Link key={c.slug} className="btn ghost" style={{ padding: '8px 16px' }} to={`/ventures/so-farming/${c.slug}`}>{c.label}</Link>)}</div>
        {error && <div className="msg error">{error}</div>}
        {items && (
          <div className="grid">{items.map((p) => (
            <div className="card" key={p.id}><StatusLabel status={p.status} /><h3>{p.name}</h3><p>{p.description}</p>
              <p className="hint">Origin, availability and delivery area: to be confirmed. {p.priceMode === 'QUOTE' ? 'Request wholesale pricing.' : ''}</p></div>
          ))}</div>
        )}
        <div className="notice">Availability will be shown live or clearly timestamped. Indicative prices are always distinguished from confirmed quotes.</div>
        <Link className="btn" to="/ventures/so-farming/retail">Request wholesale pricing</Link>
      </Section>
    </>
  );
}
