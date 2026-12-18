import { Link } from 'react-router-dom';
import PageHead from '../../../components/PageHead.jsx';
import Section from '../../../components/Section.jsx';
import PartnerApplicationForm from '../components/PartnerApplicationForm.jsx';

export default function PartnerNetwork() {
  return (
    <>
      <PageHead eyebrow="SO Farming" title="Partner network" intro="For farmers who want a reliable route to market. Partner terms, standards and eligibility are confirmed during review." />
      <Section title="Apply">
        <PartnerApplicationForm onDone={() => { window.location.assign('/account/farming/partner'); }} />
        <p style={{ marginTop: 24 }}>Already applied? <Link to="/account/farming/partner"><u>Open the partner portal</u></Link>.</p>
      </Section>
    </>
  );
}
