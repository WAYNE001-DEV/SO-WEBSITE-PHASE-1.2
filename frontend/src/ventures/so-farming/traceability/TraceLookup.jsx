import { useState } from 'react';
import { api } from '../../../services/api.js';

export default function TraceLookup({ initial = '' }) {
  const [code, setCode] = useState(initial);
  const [res, setRes] = useState(null);
  const [err, setErr] = useState('');
  async function lookup(e) {
    e.preventDefault(); setErr(''); setRes(null);
    try { setRes(await api(`/farming/batches/${encodeURIComponent(code.trim())}/public-traceability`)); }
    catch { setErr('No public traceability information is available for that code.'); }
  }
  return (
    <div>
      <form className="form" onSubmit={lookup}>
        <label>Batch code<input value={code} onChange={(e) => setCode(e.target.value)} required /></label>
        <button className="btn">Look up</button>
      </form>
      {err && <div className="msg error" role="alert" style={{ marginTop: 16 }}>{err}</div>}
      {res && (
        <table style={{ marginTop: 16 }}><tbody>
          <tr><th>Product</th><td>{res.productName}</td></tr>
          <tr><th>Batch</th><td>{res.batchCode}</td></tr>
          {res.productionDate && <tr><th>Produced</th><td>{res.productionDate}</td></tr>}
          {res.packedDate && <tr><th>Packed</th><td>{res.packedDate}</td></tr>}
          <tr><th>Note</th><td>{res.statement}</td></tr>
        </tbody></table>
      )}
    </div>
  );
}
