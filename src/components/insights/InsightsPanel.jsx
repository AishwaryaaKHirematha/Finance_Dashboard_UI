import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORY_COLORS, MONTHS } from '../../data/mockData';
import { TrendingDown, TrendingUp, Lightbulb, Star } from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
} from 'recharts';

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0,
  }).format(amount);
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 10, padding: '10px 14px', fontSize: 13,
    }}>
      <p style={{ fontWeight: 700, marginBottom: 6, color: 'var(--text-primary)' }}>{label}</p>
      {payload.map((e) => (
        <p key={e.name} style={{ color: e.color, margin: '3px 0' }}>
          {e.name}: ₹{e.value?.toLocaleString('en-IN')}
        </p>
      ))}
    </div>
  );
};

export default function InsightsPanel() {
  const { state } = useApp();

  const insights = useMemo(() => {
    const expenses = state.transactions.filter((t) => t.type === 'expense');
    const incomes  = state.transactions.filter((t) => t.type === 'income');

    // Category totals
    const catMap = {};
    expenses.forEach(({ category, amount }) => {
      catMap[category] = (catMap[category] || 0) + amount;
    });
    const catEntries = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
    const totalExpense = expenses.reduce((s, t) => s + t.amount, 0);

    // Monthly data last 6 months
    const now = new Date();
    const monthly = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const m = d.getMonth();
      const y = d.getFullYear();
      const txs = state.transactions.filter((tx) => {
        const td = new Date(tx.date);
        return td.getMonth() === m && td.getFullYear() === y;
      });
      const income  = txs.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const expense = txs.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      monthly.push({ month: MONTHS[m], income, expense, net: income - expense });
    }

    // This vs last month
    const cur  = monthly[5];
    const prev = monthly[4];
    const expenseDelta = prev.expense > 0
      ? (((cur.expense - prev.expense) / prev.expense) * 100).toFixed(1)
      : null;

    // Avg monthly savings
    const avgSavings = monthly.reduce((s, m) => s + m.net, 0) / monthly.length;

    // Highest day of week for spending
    const dayMap = {};
    expenses.forEach((tx) => {
      const day = new Date(tx.date).toLocaleDateString('en-IN', { weekday: 'long' });
      dayMap[day] = (dayMap[day] || 0) + tx.amount;
    });
    const topDay = Object.entries(dayMap).sort((a, b) => b[1] - a[1])[0]?.[0];

    return { catEntries, totalExpense, monthly, expenseDelta, avgSavings, topDay, cur, prev };
  }, [state.transactions]);

  const tips = [
    insights.catEntries[0]
      ? `Your top spending category is "${insights.catEntries[0][0]}" — consider setting a budget limit.`
      : null,
    insights.avgSavings > 0
      ? `You're averaging ${formatCurrency(insights.avgSavings)} in savings per month. Great job!`
      : `Your monthly savings are negative. Review recurring expenses.`,
    insights.topDay
      ? `You spend the most on ${insights.topDay}s. Try planning purchases in advance.`
      : null,
    parseFloat(insights.expenseDelta) > 10
      ? `Expenses grew by ${insights.expenseDelta}% vs last month. Keep an eye on ${insights.catEntries[0]?.[0]}.`
      : `Your expenses are well controlled this month. 🎉`,
  ].filter(Boolean);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      {/* Top row insight cards */}
      <div className="insights-grid">
        {/* Highest spending category */}
        <article className="insight-card" aria-label="Top spending category">
          <p className="insight-card-title"><TrendingDown size={14} /> Top Category</p>
          {insights.catEntries[0] ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <span style={{ width: 14, height: 14, borderRadius: '50%', background: CATEGORY_COLORS[insights.catEntries[0][0]] || '#64748b', flexShrink: 0 }} />
                <span className="insight-value" style={{ fontSize: 22 }}>{insights.catEntries[0][0]}</span>
              </div>
              <p className="insight-sub">{formatCurrency(insights.catEntries[0][1])} — {((insights.catEntries[0][1] / insights.totalExpense) * 100).toFixed(1)}% of total expenses</p>
              <div className="progress-bar-wrap" style={{ marginTop: 'var(--space-3)' }}>
                {insights.catEntries.slice(0, 5).map(([cat, amt]) => (
                  <div key={cat} className="progress-row">
                    <span className="progress-label">{cat}</span>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${(amt / insights.catEntries[0][1]) * 100}%`,
                          background: CATEGORY_COLORS[cat] || '#64748b',
                        }}
                      />
                    </div>
                    <span className="progress-pct">{((amt / insights.totalExpense) * 100).toFixed(0)}%</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="insight-sub">No expense data yet.</p>
          )}
        </article>

        {/* Monthly comparison */}
        <article className="insight-card" aria-label="Month comparison">
          <p className="insight-card-title"><TrendingUp size={14} /> Month vs Last Month</p>
          <div className="insight-value" style={{ fontSize: 22, color: parseFloat(insights.expenseDelta) > 0 ? 'var(--expense)' : 'var(--income)' }}>
            {insights.expenseDelta !== null ? `${insights.expenseDelta > 0 ? '+' : ''}${insights.expenseDelta}%` : 'N/A'}
          </div>
          <p className="insight-sub">Expense change vs last month</p>

          <div style={{ marginTop: 'var(--space-2)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { label: 'This month income',  val: insights.cur.income,   color: 'var(--income)' },
              { label: 'This month expense', val: insights.cur.expense,  color: 'var(--expense)' },
              { label: 'Last month income',  val: insights.prev.income,  color: 'var(--income)', dim: true },
              { label: 'Last month expense', val: insights.prev.expense, color: 'var(--expense)', dim: true },
            ].map(({ label, val, color, dim }) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: dim ? 0.6 : 1 }}>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{label}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color }}>{formatCurrency(val)}</span>
              </div>
            ))}
          </div>
        </article>

        {/* Tips */}
        <article className="insight-card" aria-label="Financial tips">
          <p className="insight-card-title"><Lightbulb size={14} /> Smart Observations</p>
          <ul className="tip-list" aria-label="Financial tips">
            {tips.map((tip, i) => (
              <li key={i} className="tip-item">
                <Star size={13} className="tip-icon" />
                {tip}
              </li>
            ))}
          </ul>
        </article>
      </div>

      {/* Monthly income vs expense bar chart */}
      <div className="chart-card">
        <div className="chart-card-header">
          <div>
            <p className="chart-title">6-Month Comparison</p>
            <p className="chart-subtitle">Income vs Expenses by month</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={insights.monthly} margin={{ top: 4, right: 8, bottom: 0, left: 0 }} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} width={50} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text-secondary)', paddingTop: 12 }} />
            <Bar dataKey="income"  name="Income"  fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expense" name="Expense" fill="#f43f5e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
