import { useEffect, useState } from 'react';
import { useAuth } from '../app/AuthContext.jsx';
import { api } from '../services/api.js';
import BudgetApp from '../features/easy/BudgetApp.jsx';
import PageHead from '../components/PageHead.jsx';
import Section from '../components/Section.jsx';

function AuthForm() {
  const { authenticate } = useAuth();
  const [mode, setMode] = useState('login');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError('');
    const f = new FormData(e.target);
    try { await authenticate(mode, f.get('email'), f.get('password')); } catch (err) { setError(err.message); }
    setBusy(false);
  }
  return (
    <>
      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={mode === 'login'} onClick={() => setMode('login')}>Sign in</button>
        <button role="tab" aria-selected={mode === 'register'} onClick={() => setMode('register')}>Create account</button>
      </div>
      <form className="form" onSubmit={submit}>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Password<input name="password" type="password" required minLength={mode === 'register' ? 10 : 1} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} /></label>
        {mode === 'register' && <p className="hint">At least 10 characters. Email verification is planned for Phase 2.</p>}
        {error && <div className="msg error" role="alert">{error}</div>}
        <button className="btn" disabled={busy}>{mode === 'login' ? 'Sign in' : 'Create account'}</button>
      </form>
    </>
  );
}

function MyEnquiries() {
  const [rows, setRows] = useState(null);
  useEffect(() => { api('/me/enquiries').then(setRows).catch(() => setRows([])); }, []);
  if (!rows) return null;
  return (
    <>
      <h3>My enquiries</h3>
      {rows.length === 0 ? <p>No enquiries yet.</p> : (
        <table><thead><tr><th>Date</th><th>Message</th><th>Status</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r.id}><td>{r.createdAt.slice(0, 10)}</td><td>{r.message.slice(0, 80)}</td><td>{r.status}</td></tr>)}</tbody></table>
      )}
    </>
  );
}

export default function Account() {
  const { user, loading, logout } = useAuth();
  if (loading) return <PageHead title="Loading…" />;
  if (!user) return (<><PageHead eyebrow="Account" title="Your SO account." intro="One identity across every venture." /><Section><AuthForm /></Section></>);
  return (
    <>
      <PageHead eyebrow="Account" title="Welcome." intro={user.email} />
      <Section><MyEnquiries /></Section>
      <Section eyebrow="SO Easy" title="Your budget."><BudgetApp /></Section>
      <Section><button className="btn ghost" onClick={logout}>Sign out</button></Section>
    </>
  );
}
