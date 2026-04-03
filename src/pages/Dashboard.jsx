import SummaryCards from '../components/dashboard/SummaryCards';
import BalanceTrendChart from '../components/dashboard/BalanceTrendChart';
import SpendingBreakdown from '../components/dashboard/SpendingBreakdown';
import { useApp } from '../context/AppContext';

export default function DashboardPage() {
  const { state } = useApp();

  return (
    <main className="page-enter" aria-label="Dashboard overview">
      {/* Role-specific banner for viewer */}
      {state.role === 'viewer' && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px 16px',
          background: 'var(--accent-light)',
          borderRadius: 'var(--radius-md)',
          marginBottom: 'var(--space-3)',
          fontSize: 13,
          color: 'var(--accent)',
          border: '1px solid rgba(99,102,241,.2)',
        }}>
          <span>👁️</span>
          <span><strong>Viewer mode</strong> — switch to Admin using the role selector in the header to add or edit data.</span>
        </div>
      )}

      <SummaryCards />

      <div className="charts-row">
        <BalanceTrendChart />
        <SpendingBreakdown />
      </div>
    </main>
  );
}
