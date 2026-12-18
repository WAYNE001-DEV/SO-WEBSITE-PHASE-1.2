import PageHead from '../../../components/PageHead.jsx';
import Section from '../../../components/Section.jsx';
import { steps } from '../catalogue/farmingData.js';

export default function HowWeWork() {
  return (
    <>
      <PageHead eyebrow="SO Farming" title="Our approach" intro="A hybrid model: selected SO-operated farms plus verified independent partner farms." />
      <Section>
        <div className="grid">{steps.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        <div className="notice">We start with contracted transport, rented cold storage and approved processors where commercially sensible. SO FARMING does not claim to own facilities it only contracts.</div>
        <p>We never describe partner-farm produce as grown on an SO-owned farm.</p>
      </Section>
    </>
  );
}
