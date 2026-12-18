import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead.jsx';
import Section from '../components/Section.jsx';
import { solutions } from '../ventures/ventureData.js';

export default function Solutions() {
  return (
    <>
      <PageHead eyebrow="Solutions" title="Built to solve." intro="Delivered by SO Tech. Fixed-price packages and custom quotes, with scope and milestones stated up front." />
      <Section>
        <div className="grid">{solutions.map(([n, d]) => <div className="card lift" key={n}><h3>{n}</h3><p>{d}</p></div>)}</div>
        <div className="btn-row"><Link className="btn" to="/ventures/so-tech">Start a project enquiry</Link></div>
      </Section>
    </>
  );
}
