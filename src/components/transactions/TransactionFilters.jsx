import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';
import { Search, X } from 'lucide-react';

export default function TransactionFilters() {
  const { state, dispatch } = useApp();
  const { filters } = state;

  const set = (patch) => dispatch({ type: 'SET_FILTER', payload: patch });

  const hasActiveFilters =
    filters.search || filters.category !== 'all' || filters.type !== 'all' ||
    filters.dateFrom || filters.dateTo;

  return (
    <div className="filters-bar" role="search" aria-label="Filter transactions">
      {/* Search */}
      <div className="search-wrap">
        <Search className="search-icon" size={15} />
        <input
          id="tx-search"
          type="text"
          className="filter-input"
          placeholder="Search transactions…"
          value={filters.search}
          onChange={(e) => set({ search: e.target.value })}
          aria-label="Search transactions"
        />
      </div>

      {/* Category */}
      <select
        id="tx-category-filter"
        className="filter-select"
        value={filters.category}
        onChange={(e) => set({ category: e.target.value })}
        aria-label="Filter by category"
      >
        <option value="all">All Categories</option>
        {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>

      {/* Type */}
      <select
        id="tx-type-filter"
        className="filter-select"
        value={filters.type}
        onChange={(e) => set({ type: e.target.value })}
        aria-label="Filter by type"
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* Date range */}
      <input
        id="tx-date-from"
        type="date"
        className="filter-date"
        value={filters.dateFrom}
        onChange={(e) => set({ dateFrom: e.target.value })}
        aria-label="From date"
      />
      <input
        id="tx-date-to"
        type="date"
        className="filter-date"
        value={filters.dateTo}
        onChange={(e) => set({ dateTo: e.target.value })}
        aria-label="To date"
      />

      {/* Reset */}
      {hasActiveFilters && (
        <button
          id="tx-reset-filter"
          className="reset-btn"
          onClick={() => dispatch({ type: 'RESET_FILTERS' })}
          aria-label="Reset all filters"
        >
          <X size={13} style={{ display: 'inline', marginRight: 4 }} />
          Reset
        </button>
      )}
    </div>
  );
}
