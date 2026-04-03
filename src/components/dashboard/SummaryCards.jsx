import { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function SummaryCards() {
  const { state } = useApp();

  const stats = useMemo(() => {
    const now = new Date();
    const thisMonth = now.getMonth();
    const thisYear = now.getFullYear();
    const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
    const lastYear  = thisMonth === 0 ? thisYear - 1 : thisYear;

    const monthTxs = (m, y) =>
      state.transactions.filter((tx) => {
        const d = new Date(tx.date);
        return d.getMonth() === m && d.getFullYear() === y;
      });

    const sumIncome  = (txs) => txs.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const sumExpense = (txs) => txs.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

    const curTxs  = monthTxs(thisMonth, thisYear);
    const prevTxs = monthTxs(lastMonth, lastYear);

    const income  = sumIncome(curTxs);
    const expense = sumExpense(curTxs);
    const prevIncome  = sumIncome(prevTxs);
    const prevExpense = sumExpense(prevTxs);

    const totalIncome  = sumIncome(state.transactions);
    const totalExpense = sumExpense(state.transactions);
    const balance = totalIncome - totalExpense;

    const savingsRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0;

    const incomeDelta  = prevIncome  > 0 ? (((income  - prevIncome)  / prevIncome)  * 100).toFixed(1) : null;
    const expenseDelta = prevExpense > 0 ? (((expense - prevExpense) / prevExpense) * 100).toFixed(1) : null;

    return { balance, income, expense, savingsRate, incomeDelta, expenseDelta };
  }, [state.transactions]);

  const cards = [
    {
      id: 'balance',
      label: 'Total Balance',
      value: formatCurrency(stats.balance),
      icon: Wallet,
      footer: 'All-time net balance',
    },
    {
      id: 'income',
      label: 'Monthly Income',
      value: formatCurrency(stats.income),
      icon: TrendingUp,
      delta: stats.incomeDelta,
      footer: 'vs last month',
    },
    {
      id: 'expense',
      label: 'Monthly Expenses',
      value: formatCurrency(stats.expense),
      icon: TrendingDown,
      delta: stats.expenseDelta !== null ? `-${Math.abs(stats.expenseDelta)}` : null,
      deltaInverted: true,
      footer: 'vs last month',
    },
    {
      id: 'savings',
      label: 'Savings Rate',
      value: `${stats.savingsRate}%`,
      icon: PiggyBank,
      footer: 'of monthly income saved',
    },
  ];

  return (
    <div className="cards-grid" role="region" aria-label="Financial summary">
      {cards.map(({ id, label, value, icon: Icon, delta, deltaInverted, footer }) => {
        const isPositiveDelta = deltaInverted ? parseFloat(delta) < 0 : parseFloat(delta) > 0;
        return (
          <article key={id} className={`summary-card ${id}`} aria-label={label}>
            <div className="card-header">
              <span className="card-label">{label}</span>
              <div className={`card-icon ${id}`}>
                <Icon size={18} />
              </div>
            </div>
            <div className="card-amount">{value}</div>
            <div className="card-footer">
              {delta !== null && delta !== undefined && (
                <span className={`card-badge ${isPositiveDelta ? 'up' : 'down'}`}>
                  {isPositiveDelta ? '↑' : '↓'} {Math.abs(parseFloat(delta))}%
                </span>
              )}
              <span>{footer}</span>
            </div>
          </article>
        );
      })}
    </div>
  );
}
