import React, { useState } from 'react';

function AddExpenseForm({ categories, onSubmit }) {
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    category: categories[0] || ''
  });
  const [error, setError] = useState(null);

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

    await onSubmit(formData);
    
    // Reset form
    setFormData({
      description: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      category: categories[0] || ''
    });
    setError(null);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {error && (
        <div className="text-xs text-rose-300 bg-rose-500/10 border border-rose-400/20 rounded px-2 py-1">
          {error}
        </div>
      )}

      <label className="block text-sm">
        <span className="mb-1 block text-slate-300">Description</span>
        <input
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="e.g., Groceries"
          className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100 placeholder-slate-500"
        />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm">
          <span className="mb-1 block text-slate-300">Amount</span>
          <input
            name="amount"
            type="number"
            step="0.01"
            min="0.01"
            value={formData.amount}
            onChange={handleChange}
            placeholder="25.00"
            className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100 placeholder-slate-500"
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
      </div>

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

      <button
        type="submit"
        className="w-full rounded-xl bg-sky-400/20 hover:bg-sky-400/30 text-sky-400 px-4 py-2 border border-sky-400/30 font-medium"
      >
        Add Expense
      </button>
    </form>
  );
}

export default AddExpenseForm;
