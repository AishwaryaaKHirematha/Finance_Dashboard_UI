import { useApp } from '../../context/AppContext';
import { LayoutDashboard, ArrowLeftRight, Lightbulb, ShieldCheck, Eye } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',    icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights',     label: 'Insights',     icon: Lightbulb },
];

export default function Sidebar({ mobileOpen, onClose }) {
  const { state, dispatch } = useApp();

  return (
    <>
      {mobileOpen && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.5)', zIndex: 99 }}
          onClick={onClose}
        />
      )}
      <aside className={`sidebar${mobileOpen ? ' open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">💰</div>
          <div>
            <div className="sidebar-logo-text">FinanceIQ</div>
            <div className="sidebar-logo-sub">Smart Money Tracker</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="sidebar-nav" aria-label="Main navigation">
          <p className="nav-section-label">Menu</p>
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              id={`nav-${id}`}
              className={`nav-item${state.activePage === id ? ' active' : ''}`}
              onClick={() => { dispatch({ type: 'SET_PAGE', payload: id }); onClose?.(); }}
              aria-current={state.activePage === id ? 'page' : undefined}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>Current Role</p>
          <span className={`role-badge ${state.role}`}>
            {state.role === 'admin' ? <ShieldCheck size={12} /> : <Eye size={12} />}
            {state.role}
          </span>
        </div>
      </aside>
    </>
  );
}
