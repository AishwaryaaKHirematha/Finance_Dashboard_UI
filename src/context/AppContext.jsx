import { createContext, useContext, useReducer, useEffect } from 'react';
import { INITIAL_TRANSACTIONS } from '../data/mockData';

const AppContext = createContext(null);

const STORAGE_KEY = 'finance_dashboard_state';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return null;
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

const initialState = {
  transactions: INITIAL_TRANSACTIONS,
  role: 'viewer', // 'viewer' | 'admin'
  theme: 'dark',  // 'dark' | 'light'
  filters: {
    search: '',
    category: 'all',
    type: 'all',
    dateFrom: '',
    dateTo: '',
    sortBy: 'date',
    sortDir: 'desc',
  },
  activePage: 'dashboard',
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload };

    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' };

    case 'SET_PAGE':
      return { ...state, activePage: action.payload };

    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case 'RESET_FILTERS':
      return { ...state, filters: initialState.filters };

    case 'ADD_TRANSACTION': {
      const newTx = {
        ...action.payload,
        id: Date.now().toString(),
      };
      return { ...state, transactions: [newTx, ...state.transactions] };
    }

    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((tx) =>
          tx.id === action.payload.id ? { ...tx, ...action.payload } : tx
        ),
      };

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((tx) => tx.id !== action.payload),
      };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const persisted = loadState();
  const [state, dispatch] = useReducer(reducer, persisted || initialState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  // Apply theme class to root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

// Derived selectors
export function useFilteredTransactions() {
  const { state } = useApp();
  const { transactions, filters } = state;

  let result = [...transactions];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (tx) =>
        tx.description.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q)
    );
  }

  if (filters.category !== 'all') {
    result = result.filter((tx) => tx.category === filters.category);
  }

  if (filters.type !== 'all') {
    result = result.filter((tx) => tx.type === filters.type);
  }

  if (filters.dateFrom) {
    result = result.filter((tx) => tx.date >= filters.dateFrom);
  }

  if (filters.dateTo) {
    result = result.filter((tx) => tx.date <= filters.dateTo);
  }

  result.sort((a, b) => {
    let va = a[filters.sortBy];
    let vb = b[filters.sortBy];
    if (filters.sortBy === 'amount') {
      va = Number(va);
      vb = Number(vb);
    }
    if (va < vb) return filters.sortDir === 'asc' ? -1 : 1;
    if (va > vb) return filters.sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  return result;
}
