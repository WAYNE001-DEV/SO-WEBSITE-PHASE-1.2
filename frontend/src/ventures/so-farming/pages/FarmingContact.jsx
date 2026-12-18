import { Link } from 'react-router-dom';
import PageHead from '../../../components/PageHead.jsx';
import Section from '../../../components/Section.jsx';
import EnquiryForm from '../../../features/enquiry/EnquiryForm.jsx';
import { faqs } from '../catalogue/farmingData.js';

export default function FarmingContact() {
  return (
    <>
      <PageHead eyebrow="SO Farming" title="Contact and support" intro="Order support, partnership support and wholesale enquiries." />
      <Section><EnquiryForm defaultVenture="so-farming" /><p style={{ marginTop: 16 }}>Wholesale? Use the <Link to="/ventures/so-farming/retail"><u>wholesale enquiry form</u></Link>.</p></Section>
      <Section title="FAQs">
        {faqs.map(([q, a]) => <details key={q} style={{ borderBottom: '1px solid var(--border)', padding: '16px 0' }}><summary style={{ cursor: 'pointer', fontWeight: 600 }}>{q}</summary><p style={{ marginTop: 12 }}>{a}</p></details>)}
      </Section>
    </>
  );
}
