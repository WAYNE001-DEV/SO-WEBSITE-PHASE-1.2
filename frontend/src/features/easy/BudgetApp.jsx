import { useCallback, useEffect, useState } from 'react';
import { api } from '../../services/api.js';

const money = (n) => new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format(n ?? 0);
const today = () => new Date().toISOString().slice(0, 10);

export default function BudgetApp() {
  const [budgets, setBudgets] = useState([]);
  const [budgetId, setBudgetId] = useState('');
  const [cats, setCats] = useState([]);
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState('');

  const fail = (e) => setError(e.message);

  const loadBudgets = useCallback(async () => {
    const list = await api('/budgets');
    setBudgets(list);
    setBudgetId((cur) => cur || list[0]?.id || '');
  }, []);

  const loadDetail = useCallback(async (id) => {
    if (!id) { setCats([]); setSummary(await api('/finance/summary')); return; }
    const [c, s] = await Promise.all([api(`/budgets/${id}/categories`), api(`/finance/summary?budgetId=${id}`)]);
    setCats(c); setSummary(s);
  }, []);

  useEffect(() => { loadBudgets().catch(fail); }, [loadBudgets]);
  useEffect(() => { loadDetail(budgetId).catch(fail); }, [budgetId, loadDetail]);

  async function run(fn, e) {
    e.preventDefault();
    setError('');
    const data = Object.fromEntries(new FormData(e.target));
    try { await fn(data); e.target.reset(); await loadDetail(budgetId); } catch (err) { fail(err); }
  }

  const createBudget = (d) => api('/budgets', { method: 'POST', body: d }).then(async (b) => { await loadBudgets(); setBudgetId(b.id); });
  const addCategory = (d) => api(`/budgets/${budgetId}/categories`, { method: 'POST', body: { name: d.name, plannedAmount: Number(d.plannedAmount) } });
  const addTx = (d) => api('/transactions', { method: 'POST', body: { budgetId, categoryId: d.categoryId || null, amount: Number(d.amount), type: d.type, description: d.description, occurredAt: d.occurredAt } });
  const addGoal = (d) => api('/savings-goals', { method: 'POST', body: { name: d.name, targetAmount: Number(d.targetAmount), currentAmount: Number(d.currentAmount || 0), targetDate: d.targetDate || null } });

  return (
    <div>
      {error && <div className="msg error" role="alert">{error}</div>}

      <h3>Budget</h3>
      {budgets.length > 0 && (
        <label style={{ maxWidth: 360 }}>Active budget
          <select value={budgetId} onChange={(e) => setBudgetId(e.target.value)}>
            {budgets.map((b) => <option key={b.id} value={b.id}>{b.name} ({b.periodStart} to {b.periodEnd})</option>)}
          </select>
        </label>
      )}
      <form className="form" onSubmit={(e) => run(createBudget, e)} style={{ marginTop: 16 }}>
        <label>New budget name<input name="name" required placeholder="December 2026" /></label>
        <label>Start<input name="periodStart" type="date" required defaultValue={today()} /></label>
        <label>End<input name="periodEnd" type="date" required defaultValue={today()} /></label>
        <button className="btn ghost">Create budget</button>
      </form>

      {summary && (
        <div className="stats" aria-label="Summary">
          <div className="stat"><span className="hint">Income</span><b>{money(summary.income)}</b></div>
          <div className="stat"><span className="hint">Expenses</span><b>{money(summary.expenses)}</b></div>
          <div className="stat"><span className="hint">Net</span><b>{money(summary.net)}</b></div>
        </div>
      )}

      {budgetId && (
        <>
          <h3>Categories</h3>
          <table>
            <thead><tr><th>Category</th><th>Planned</th><th>Spent</th><th style={{ width: '30%' }}>Progress</th></tr></thead>
            <tbody>
              {(summary?.categories || []).map((c) => {
                const pct = c.planned > 0 ? Math.min(100, (c.spent / c.planned) * 100) : 0;
                return (
                  <tr key={c.id}>
                    <td>{c.name}</td><td>{money(c.planned)}</td><td>{money(c.spent)}</td>
                    <td><div className="meter" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin="0" aria-valuemax="100" aria-label={`${c.name} spent`}><span style={{ width: `${pct}%` }} /></div></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <form className="form" onSubmit={(e) => run(addCategory, e)} style={{ marginTop: 16 }}>
            <label>Category name<input name="name" required /></label>
            <label>Planned amount (ZAR)<input name="plannedAmount" type="number" step="0.01" min="0" required /></label>
            <button className="btn ghost">Add category</button>
          </form>

          <h3 style={{ marginTop: 48 }}>Record income or expense</h3>
          <form className="form" onSubmit={(e) => run(addTx, e)}>
            <label>Type<select name="type"><option value="EXPENSE">Expense</option><option value="INCOME">Income</option></select></label>
            <label>Amount (ZAR)<input name="amount" type="number" step="0.01" min="0.01" required /></label>
            <label>Category<select name="categoryId"><option value="">None</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
            <label>Description<input name="description" /></label>
            <label>Date<input name="occurredAt" type="date" required defaultValue={today()} /></label>
            <button className="btn">Save</button>
          </form>
        </>
      )}

      <h3 style={{ marginTop: 48 }}>Savings goals</h3>
      <table>
        <thead><tr><th>Goal</th><th>Saved</th><th>Target</th><th style={{ width: '30%' }}>Progress</th></tr></thead>
        <tbody>
          {(summary?.goals || []).map((g) => {
            const pct = Math.min(100, (g.currentAmount / g.targetAmount) * 100);
            return (
              <tr key={g.id}><td>{g.name}</td><td>{money(g.currentAmount)}</td><td>{money(g.targetAmount)}</td>
                <td><div className="meter" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin="0" aria-valuemax="100" aria-label={`${g.name} progress`}><span style={{ width: `${pct}%` }} /></div></td></tr>
            );
          })}
        </tbody>
      </table>
      <form className="form" onSubmit={(e) => run(addGoal, e)} style={{ marginTop: 16 }}>
        <label>Goal name<input name="name" required /></label>
        <label>Target (ZAR)<input name="targetAmount" type="number" step="0.01" min="0.01" required /></label>
        <label>Saved so far (ZAR)<input name="currentAmount" type="number" step="0.01" min="0" /></label>
        <label>Target date<input name="targetDate" type="date" /></label>
        <button className="btn ghost">Add goal</button>
      </form>
      <p className="hint" style={{ marginTop: 24 }}>SO Easy is for budgeting and education. It does not provide financial advice.</p>
    </div>
  );
}
