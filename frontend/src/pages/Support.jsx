import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead.jsx';
import Section from '../components/Section.jsx';

const faqs = [
  ['How do I request a quote?', 'Open any venture page and complete the enquiry form. The SO team reviews it and replies with a quote or next step.'],
  ['Do I need an account?', 'No. Anyone can submit an enquiry. An SO account lets you track enquiries and use SO Easy.'],
  ['Does SO Easy connect to my bank?', 'Not yet. SO Easy starts with manual budgeting. Bank integrations are a later phase.'],
];

export default function Support() {
  return (
    <>
      <PageHead eyebrow="Support" title="Help and FAQs." />
      <Section>
        {faqs.map(([q, a]) => <details key={q} style={{ borderBottom: '1px solid var(--border)', padding: '16px 0' }}><summary style={{ cursor: 'pointer', fontWeight: 600 }}>{q}</summary><p style={{ marginTop: 12 }}>{a}</p></details>)}
        <div className="btn-row"><Link className="btn" to="/contact">Contact us</Link></div>
        <p className="hint" style={{ marginTop: 24 }}>Support tickets arrive in Phase 2 of the roadmap.</p>
      </Section>
    </>
  );
}
