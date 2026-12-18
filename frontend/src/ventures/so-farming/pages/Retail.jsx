import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../app/AuthContext.jsx';
import { api } from '../../../services/api.js';
import PageHead from '../../../components/PageHead.jsx';
import Section from '../../../components/Section.jsx';
import WholesaleForm from '../components/WholesaleForm.jsx';

function RetailApplication() {
  const { user } = useAuth();
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  if (!user) return <div className="msg">Sign in to apply for a business account. <Link to="/account"><u>Sign in</u></Link></div>;
  async function submit(e) {
    e.preventDefault(); setErr('');
    const d = Object.fromEntries(new FormData(e.target));
    try { await api('/farming/retail/applications', { method: 'POST', body: d }); setMsg('Application received. We will verify your business and contact you.'); }
    catch (x) { setErr(x.message); }
  }
  if (msg) return <div className="msg ok" role="status">{msg}</div>;
  return (
    <form className="form" onSubmit={submit}>
      <label>Business name<input name="businessName" required /></label>
      <label>Delivery details<textarea name="deliveryProfile" required /></label>
      {err && <div className="msg error" role="alert">{err}</div>}
      <button className="btn green">Apply for business account</button>
    </form>
  );
}

export default function Retail() {
  return (
    <>
      <PageHead eyebrow="SO Farming" title="Retail & wholesale" intro="Tell us what you need. The team confirms capacity, specification, pricing and terms before any recurring order." />
      <Section title="Wholesale enquiry"><WholesaleForm /></Section>
      <Section inverse title="Business account application"><RetailApplication /></Section>
    </>
  );
}
