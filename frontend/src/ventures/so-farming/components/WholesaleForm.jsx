import { useState } from 'react';
import { api } from '../../../services/api.js';

export default function WholesaleForm() {
  const [state, setState] = useState({ busy: false, error: '', done: false });
  async function submit(e) {
    e.preventDefault();
    setState({ busy: true, error: '', done: false });
    const d = Object.fromEntries(new FormData(e.target));
    try {
      await api('/farming/wholesale-enquiries', { method: 'POST', body: { ...d, contactPhone: d.contactPhone || null, notes: d.notes || null } });
      setState({ busy: false, error: '', done: true });
    } catch (err) { setState({ busy: false, error: err.message, done: false }); }
  }
  if (state.done) return <div className="msg ok" role="status">Thank you. The SO Farming team will confirm capacity, specification, pricing and terms with you.</div>;
  return (
    <form className="form" onSubmit={submit}>
      <label>Name<input name="contactName" required autoComplete="name" /></label>
      <label>Email<input name="contactEmail" type="email" required autoComplete="email" /></label>
      <label>Phone (optional)<input name="contactPhone" autoComplete="tel" /></label>
      <label>Product<input name="product" required placeholder="e.g. eggs, milk, fresh produce" /></label>
      <label>Estimated volume<input name="estimatedVolume" required placeholder="e.g. 200 trays" /></label>
      <label>Frequency<input name="frequency" required placeholder="e.g. weekly" /></label>
      <label>Delivery location<input name="deliveryLocation" required /></label>
      <label>Notes (optional)<textarea name="notes" /></label>
      {state.error && <div className="msg error" role="alert">{state.error}</div>}
      <button className="btn" disabled={state.busy}>{state.busy ? 'Sending…' : 'Send wholesale enquiry'}</button>
    </form>
  );
}
