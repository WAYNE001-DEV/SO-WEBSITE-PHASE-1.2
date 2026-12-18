import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../app/AuthContext.jsx';
import { api } from '../../../services/api.js';
import PageHead from '../../../components/PageHead.jsx';
import Section from '../../../components/Section.jsx';
import PartnerApplicationForm from '../components/PartnerApplicationForm.jsx';
import '../styles/farming.css';

export default function PartnerPortal() {
  const { user, loading } = useAuth();
  const [partner, setPartner] = useState(undefined);
  useEffect(() => {
    if (!user) return;
    api('/farming/partners/me').then(setPartner).catch(() => setPartner(null));
  }, [user]);

  if (loading) return <PageHead title="Loading…" />;
  if (!user) return (<div className="farming"><PageHead eyebrow="SO Farming" title="Partner portal" /><Section><p>Sign in to apply or view your application.</p><Link className="btn" to="/account">Sign in</Link></Section></div>);
  return (
    <div className="farming">
      <PageHead eyebrow="SO Farming" title="Partner portal" intro="Farmers apply and are reviewed before receiving operational access. You only ever see your own records." />
      <Section>
        {partner === undefined && <p>Loading…</p>}
        {partner === null && <PartnerApplicationForm onDone={setPartner} />}
        {partner && (
          <>
            <div className="stats">
              <div className="stat"><span className="hint">Business</span><b>{partner.businessName}</b></div>
              <div className="stat"><span className="hint">Application</span><b>{partner.applicationStatus}</b></div>
              <div className="stat"><span className="hint">Contract</span><b>{partner.contractStatus}</b></div>
            </div>
            <div className="notice">Farm profile, produce offers, purchase orders and commercial records unlock after approval (Stage B). They are not available yet.</div>
          </>
        )}
      </Section>
    </div>
  );
}
