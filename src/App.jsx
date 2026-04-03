import { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import DashboardPage   from './pages/Dashboard';
import TransactionsPage from './pages/Transactions';
import InsightsPage    from './pages/Insights';
import './index.css';

function AppShell() {
  const { state } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const PAGE_MAP = {
    dashboard:    <DashboardPage />,
    transactions: <TransactionsPage />,
    insights:     <InsightsPage />,
  };

  return (
    <div className="app-shell">
      <Sidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <div className="main-content">
        <Header onMenuToggle={() => setMobileOpen((o) => !o)} />
        <div className="page-body">
          {PAGE_MAP[state.activePage] || <DashboardPage />}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
