import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../app/AuthContext.jsx';
import EnquiryForm from '../features/enquiry/EnquiryForm.jsx';
import PageHead from '../components/PageHead.jsx';
import Section from '../components/Section.jsx';
import { findVenture } from '../ventures/ventureData.js';
import NotFound from './NotFound.jsx';

export default function VenturePage() {
  const { slug } = useParams();
  const v = findVenture(slug);
  const { user } = useAuth();
  if (!v) return <NotFound />;
  const isEasy = v.slug === 'so-easy';
  return (
    <>
      <PageHead eyebrow={`${v.status} · Venture`} title={v.name} intro={v.description} />
      <Section title="What we offer">
        <div className="grid">{v.services.map((s) => <div className="card lift" key={s}><h3>{s}</h3></div>)}</div>
        {v.extras.length > 0 && <ul style={{ marginTop: 32 }}>{v.extras.map((x) => <li key={x}>{x}</li>)}</ul>}
        {isEasy && <div className="btn-row"><Link className="btn" to="/account">{user ? 'Open your budget' : 'Sign in to start budgeting'}</Link></div>}
      </Section>
      <Section inverse title={v.cta}>
        <p>Tell us what you need. The SO team reviews every enquiry and replies with a quote or next step.</p>
        <EnquiryForm defaultVenture={v.slug} />
      </Section>
    </>
  );
}
