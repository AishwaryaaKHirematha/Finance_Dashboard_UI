import { useApp } from '../../context/AppContext';
import { Sun, Moon, Menu, ShieldCheck, Eye } from 'lucide-react';

const PAGE_META = {
  dashboard:    { title: 'Dashboard',     subtitle: 'Your financial overview at a glance' },
  transactions: { title: 'Transactions',  subtitle: 'Track every rupee that moves' },
  insights:     { title: 'Insights',      subtitle: 'Understand your spending patterns' },
};

export default function Header({ onMenuToggle }) {
  const { state, dispatch } = useApp();
  const meta = PAGE_META[state.activePage] || PAGE_META.dashboard;

  return (
    <header className="header" role="banner">
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
        {/* Mobile hamburger – shown via CSS media query */}
        <button
          className="header-btn mobile-menu-btn"
          id="mobile-menu-btn"
          aria-label="Open navigation"
          onClick={onMenuToggle}
        >
          <Menu size={18} />
        </button>

        <div className="header-left">
          <h1 className="header-title">{meta.title}</h1>
          <p className="header-subtitle">{meta.subtitle}</p>
        </div>
      </div>

      <div className="header-right">
        {/* Role indicator icon */}
        {state.role === 'admin'
          ? <ShieldCheck size={15} color="var(--accent)" />
          : <Eye size={15} color="var(--text-muted)" />
        }

        {/* Role switcher */}
        <select
          id="role-switcher"
          className="role-select"
          value={state.role}
          onChange={(e) => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
          aria-label="Switch role"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>

        {/* Theme toggle */}
        <button
          id="theme-toggle"
          className="header-btn"
          aria-label={`Switch to ${state.theme === 'dark' ? 'light' : 'dark'} mode`}
          onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
        >
          {state.theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
