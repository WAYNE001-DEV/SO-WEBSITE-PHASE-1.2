import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../app/AuthContext.jsx';
import { api } from '../../../services/api.js';

export default function PartnerApplicationForm({ onDone }) {
  const { user } = useAuth();
  const [state, setState] = useState({ busy: false, error: '' });
  if (!user) return <div className="msg">Please <Link to="/account"><u>sign in or create an SO account</u></Link> to apply as a farm partner.</div>;
  async function submit(e) {
    e.preventDefault();
    setState({ busy: true, error: '' });
    const d = Object.fromEntries(new FormData(e.target));
    try { const p = await api('/farming/partner-applications', { method: 'POST', body: d }); onDone?.(p); setState({ busy: false, error: '' }); }
    catch (err) { setState({ busy: false, error: err.message }); }
  }
  return (
    <form className="form" onSubmit={submit}>
      <label>Farm or business name<input name="businessName" required /></label>
      <label>Main production category
        <select name="partnerType"><option value="EGGS">Eggs</option><option value="DAIRY">Dairy</option><option value="MEAT">Meat</option><option value="FRESH">Fresh produce</option><option value="MIXED">Mixed</option></select>
      </label>
      <label>Location, capacity, seasonality and registrations<textarea name="details" required minLength={10} placeholder="Region, what you produce, volumes, seasons, relevant registrations or certifications" /></label>
      <p className="hint">Do not upload identity documents here. An authorised reviewer will request supporting documents securely if needed. Applications are reviewed before any operational access is given.</p>
      {state.error && <div className="msg error" role="alert">{state.error}</div>}
      <button className="btn green" disabled={state.busy}>{state.busy ? 'Submitting…' : 'Submit application'}</button>
    </form>
  );
}
