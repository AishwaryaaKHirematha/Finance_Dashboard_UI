import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES, CATEGORY_COLORS } from '../../data/mockData';
import { X } from 'lucide-react';

const EMPTY = {
  description: '',
  amount: '',
  category: 'Food & Dining',
  type: 'expense',
  date: new Date().toISOString().split('T')[0],
};

export default function AddTransactionModal({ onClose, editData }) {
  const { dispatch } = useApp();
  const [form, setForm] = useState(editData ? { ...editData, amount: String(editData.amount) } : EMPTY);
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const validate = () => {
    const errs = {};
    if (!form.description.trim()) errs.description = 'Required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      errs.amount = 'Must be a positive number';
    if (!form.date) errs.date = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const payload = { ...form, amount: Number(form.amount) };
    if (editData) {
      dispatch({ type: 'EDIT_TRANSACTION', payload });
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload });
    }
    onClose();
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal">
        <header className="modal-header">
          <h2 className="modal-title" id="modal-title">
            {editData ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Description */}
            <div className="form-group">
              <label className="form-label" htmlFor="tx-desc">Description</label>
              <input
                id="tx-desc"
                className="form-input"
                type="text"
                placeholder="e.g. Monthly Salary"
                value={form.description}
                onChange={(e) => set('description', e.target.value)}
              />
              {errors.description && <span style={{ fontSize: 11, color: 'var(--expense)' }}>{errors.description}</span>}
            </div>

            <div className="form-row">
              {/* Amount */}
              <div className="form-group">
                <label className="form-label" htmlFor="tx-amount">Amount (₹)</label>
                <input
                  id="tx-amount"
                  className="form-input"
                  type="number"
                  min="1"
                  step="any"
                  placeholder="0"
                  value={form.amount}
                  onChange={(e) => set('amount', e.target.value)}
                />
                {errors.amount && <span style={{ fontSize: 11, color: 'var(--expense)' }}>{errors.amount}</span>}
              </div>

              {/* Date */}
              <div className="form-group">
                <label className="form-label" htmlFor="tx-modal-date">Date</label>
                <input
                  id="tx-modal-date"
                  className="form-input filter-date"
                  type="date"
                  value={form.date}
                  onChange={(e) => set('date', e.target.value)}
                />
                {errors.date && <span style={{ fontSize: 11, color: 'var(--expense)' }}>{errors.date}</span>}
              </div>
            </div>

            <div className="form-row">
              {/* Type */}
              <div className="form-group">
                <label className="form-label" htmlFor="tx-type">Type</label>
                <select
                  id="tx-type"
                  className="form-input filter-select"
                  value={form.type}
                  onChange={(e) => set('type', e.target.value)}
                >
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>

              {/* Category */}
              <div className="form-group">
                <label className="form-label" htmlFor="tx-category">Category</label>
                <select
                  id="tx-category"
                  className="form-input filter-select"
                  value={form.category}
                  onChange={(e) => set('category', e.target.value)}
                >
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            {/* Preview badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: 'var(--bg-hover)', borderRadius: 'var(--radius-md)' }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: CATEGORY_COLORS[form.category] || '#64748b', flexShrink: 0 }} />
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{form.category}</span>
              <span className={`type-badge ${form.type}`} style={{ marginLeft: 'auto' }}>{form.type}</span>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="reset-btn" onClick={onClose}>Cancel</button>
            <button id="modal-submit-btn" type="submit" className="btn-primary">
              {editData ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
