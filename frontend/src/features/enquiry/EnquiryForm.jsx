import { useState } from 'react';
import { api } from '../../services/api.js';
import { ventures } from '../../ventures/ventureData.js';

export default function EnquiryForm({ defaultVenture = 'so-tech' }) {
  const [form, setForm] = useState({ ventureSlug: defaultVenture, contactName: '', contactEmail: '', contactPhone: '', message: '' });
  const [state, setState] = useState({ busy: false, error: '', done: false });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setState({ busy: true, error: '', done: false });
    try {
      await api('/enquiries', { method: 'POST', body: { ...form, contactPhone: form.contactPhone || null } });
      setState({ busy: false, error: '', done: true });
    } catch (err) {
      setState({ busy: false, error: err.message, done: false });
    }
  }

  if (state.done) {
    return <div className="msg ok" role="status">Thank you. We have received your enquiry and the SO team will review it and reply by email.</div>;
  }
  return (
    <form className="form" onSubmit={submit}>
      <label>Venture
        <select value={form.ventureSlug} onChange={set('ventureSlug')}>
          {ventures.map((v) => <option key={v.slug} value={v.slug}>{v.name}</option>)}
        </select>
      </label>
      <label>Your name<input required value={form.contactName} onChange={set('contactName')} autoComplete="name" /></label>
      <label>Email<input required type="email" value={form.contactEmail} onChange={set('contactEmail')} autoComplete="email" /></label>
      <label>Phone (optional)<input value={form.contactPhone} onChange={set('contactPhone')} autoComplete="tel" /></label>
      <label>Brief<textarea required minLength={10} value={form.message} onChange={set('message')} /></label>
      <p className="hint">We only use your details to respond to this enquiry. See our <a href="/legal/privacy">privacy notice</a>.</p>
      {state.error && <div className="msg error" role="alert">{state.error}</div>}
      <button className="btn" disabled={state.busy}>{state.busy ? 'Sending…' : 'Send enquiry'}</button>
    </form>
  );
}
