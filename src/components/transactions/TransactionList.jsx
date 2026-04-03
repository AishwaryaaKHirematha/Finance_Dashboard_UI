import { useState } from 'react';
import { useApp, useFilteredTransactions } from '../../context/AppContext';
import { CATEGORY_COLORS } from '../../data/mockData';
import { Pencil, Trash2, Plus, Download, ArrowUpDown } from 'lucide-react';
import TransactionFilters from './TransactionFilters';
import AddTransactionModal from './AddTransactionModal';

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0,
  }).format(amount);
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

function exportCSV(transactions) {
  const header = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  const rows = transactions.map((t) => [
    t.date, `"${t.description}"`, t.category, t.type, t.amount,
  ]);
  const csv = [header, ...rows].map((r) => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url; a.download = 'transactions.csv'; a.click();
  URL.revokeObjectURL(url);
}

function SortIcon({ field, filters }) {
  if (filters.sortBy !== field) return <ArrowUpDown size={12} style={{ opacity: 0.35, marginLeft: 4 }} />;
  return <span style={{ marginLeft: 4 }}>{filters.sortDir === 'asc' ? '↑' : '↓'}</span>;
}

export default function TransactionList() {
  const { state, dispatch } = useApp();
  const filtered = useFilteredTransactions();
  const [showModal, setShowModal] = useState(false);
  const [editData,  setEditData]  = useState(null);
  const [deleteId,  setDeleteId]  = useState(null);

  const isAdmin  = state.role === 'admin';
  const { filters } = state;

  const toggleSort = (field) => {
    dispatch({
      type: 'SET_FILTER',
      payload: filters.sortBy === field
        ? { sortDir: filters.sortDir === 'asc' ? 'desc' : 'asc' }
        : { sortBy: field, sortDir: 'desc' },
    });
  };

  const openEdit = (tx) => { setEditData(tx);   setShowModal(true); };
  const openAdd  = ()   => { setEditData(null); setShowModal(true); };
  const confirmDelete = (id) => setDeleteId(id);
  const doDelete = () => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: deleteId });
    setDeleteId(null);
  };

  return (
    <>
      <section className="section-card" aria-label="Transactions list">
        {/* Header */}
        <div className="section-header">
          <div>
            <h2 className="section-title">Transactions</h2>
            <p className="section-count">{filtered.length} record{filtered.length !== 1 ? 's' : ''}</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              id="export-csv-btn"
              className="reset-btn"
              onClick={() => exportCSV(filtered)}
              aria-label="Export to CSV"
            >
              <Download size={13} style={{ display: 'inline', marginRight: 4 }} />
              Export CSV
            </button>
            {isAdmin && (
              <button id="add-transaction-btn" className="btn-primary" onClick={openAdd}>
                <Plus size={15} />
                Add
              </button>
            )}
          </div>
        </div>

        {/* Filters */}
        <TransactionFilters />

        {/* Table */}
        <div className="tx-table-wrap">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">🔍</span>
              <p className="empty-title">No transactions found</p>
              <p className="empty-desc">Try adjusting your filters or add a new transaction.</p>
            </div>
          ) : (
            <table className="tx-table" aria-label="Transactions table">
              <thead>
                <tr>
                  <th
                    className="sortable"
                    onClick={() => toggleSort('date')}
                    aria-sort={filters.sortBy === 'date' ? filters.sortDir + 'ending' : 'none'}
                  >
                    Date <SortIcon field="date" filters={filters} />
                  </th>
                  <th>Description</th>
                  <th
                    className="sortable"
                    onClick={() => toggleSort('category')}
                    aria-sort={filters.sortBy === 'category' ? filters.sortDir + 'ending' : 'none'}
                  >
                    Category <SortIcon field="category" filters={filters} />
                  </th>
                  <th>Type</th>
                  <th
                    className="sortable"
                    style={{ textAlign: 'right' }}
                    onClick={() => toggleSort('amount')}
                    aria-sort={filters.sortBy === 'amount' ? filters.sortDir + 'ending' : 'none'}
                  >
                    Amount <SortIcon field="amount" filters={filters} />
                  </th>
                  {isAdmin && <th style={{ textAlign: 'center' }}>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filtered.map((tx) => (
                  <tr key={tx.id}>
                    <td><span className="tx-date">{formatDate(tx.date)}</span></td>
                    <td><span className="tx-description">{tx.description}</span></td>
                    <td>
                      <span className="category-pill">
                        <span
                          className="category-dot"
                          style={{ background: CATEGORY_COLORS[tx.category] || '#64748b' }}
                        />
                        {tx.category}
                      </span>
                    </td>
                    <td><span className={`type-badge ${tx.type}`}>{tx.type}</span></td>
                    <td style={{ textAlign: 'right' }}>
                      <span className={tx.type === 'income' ? 'tx-amount-income' : 'tx-amount-expense'}>
                        {tx.type === 'income' ? '+' : '−'}{formatCurrency(tx.amount)}
                      </span>
                    </td>
                    {isAdmin && (
                      <td style={{ textAlign: 'center', whiteSpace: 'nowrap' }}>
                        <button
                          className="action-btn edit"
                          onClick={() => openEdit(tx)}
                          aria-label={`Edit ${tx.description}`}
                        >
                          <Pencil size={12} /> Edit
                        </button>
                        <button
                          className="action-btn delete"
                          onClick={() => confirmDelete(tx.id)}
                          aria-label={`Delete ${tx.description}`}
                        >
                          <Trash2 size={12} /> Del
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      {/* Add / Edit Modal */}
      {showModal && (
        <AddTransactionModal
          onClose={() => { setShowModal(false); setEditData(null); }}
          editData={editData}
        />
      )}

      {/* Delete Confirmation */}
      {deleteId && (
        <div className="modal-overlay" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title">
          <div className="modal" style={{ maxWidth: 360 }}>
            <div className="modal-header">
              <h2 className="modal-title" id="confirm-title">Confirm Delete</h2>
            </div>
            <div className="modal-body">
              <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                Are you sure you want to delete this transaction? This action cannot be undone.
              </p>
            </div>
            <div className="modal-footer">
              <button className="reset-btn" onClick={() => setDeleteId(null)}>Cancel</button>
              <button
                id="confirm-delete-btn"
                className="btn-primary"
                style={{ background: 'var(--expense)' }}
                onClick={doDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
