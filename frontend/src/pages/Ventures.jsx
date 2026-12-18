import { useState } from 'react';
import PageHead from '../components/PageHead.jsx';
import Section from '../components/Section.jsx';
import VentureCard from '../components/VentureCard.jsx';
import { ventures } from '../ventures/ventureData.js';

export default function Ventures() {
  const [q, setQ] = useState('');
  const term = q.trim().toLowerCase();
  const shown = ventures.filter((v) => !term || `${v.name} ${v.tagline} ${v.description} ${v.services.join(' ')}`.toLowerCase().includes(term));
  return (
    <>
      <PageHead eyebrow="Ventures" title="Find your venture." />
      <Section>
        <label style={{ maxWidth: 420, marginBottom: 32 }}>Search ventures and services
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. website, budget, cleaning" />
        </label>
        {shown.length ? <div className="grid">{shown.map((v) => <VentureCard key={v.slug} venture={v} />)}</div> : <p>No matches. Try a different word.</p>}
      </Section>
    </>
  );
}
