import React, { useState } from 'react';

function EditExpenseModal({ expenseId, expenses, categories, onClose, onUpdate }) {
  const expense = expenses.find(e => e.id === expenseId);
  const [formData, setFormData] = useState({
    description: expense?.description || '',
    amount: expense?.amount || '',
    date: expense?.date || '',
    category: expense?.category || ''
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!expense) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.description || !formData.amount || !formData.category) {
      setError('Please fill in all fields');
      return;
    }

    const amount = parseFloat(formData.amount);
    if (amount <= 0) {
      setError('Amount must be positive');
      return;
    }

    setLoading(true);
    const result = await onUpdate(expenseId, formData);
    setLoading(false);

    if (result.success) {
      onClose();
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full mx-4">
        <h2 className="text-xl font-semibold mb-4">Edit Expense</h2>
        
        {error && (
          <div className="text-sm text-rose-300 bg-rose-500/10 border border-rose-400/20 rounded px-3 py-2 mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <label className="block text-sm">
            <span className="mb-1 block text-slate-300">Description</span>
            <input
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block text-slate-300">Amount</span>
            <input
              name="amount"
              type="number"
              step="0.01"
              min="0.01"
              value={formData.amount}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block text-slate-300">Date</span>
            <input
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
            />
          </label>

          <label className="block text-sm">
            <span className="mb-1 block text-slate-300">Category</span>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </label>

          <div className="flex gap-2 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-xl bg-sky-400/20 hover:bg-sky-400/30 text-sky-400 px-4 py-2 border border-sky-400/30 font-medium disabled:opacity-50"
            >
              {loading ? 'Updating...' : 'Update'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl bg-slate-800 hover:bg-slate-700 px-4 py-2 border border-slate-700"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditExpenseModal;
