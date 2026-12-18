import PageHead from '../components/PageHead.jsx';
import Section from '../components/Section.jsx';
import { applications } from '../ventures/ventureData.js';

export default function Applications() {
  return (
    <>
      <PageHead eyebrow="Applications" title="SO apps." intro="Each application launches individually after testing. Status is shown on every card." />
      <Section><div className="grid">{applications.map(([n, d, s]) => <div className="card lift" key={n}><span className="badge">{s}</span><h3>{n}</h3><p>{d}</p></div>)}</div></Section>
    </>
  );
}
