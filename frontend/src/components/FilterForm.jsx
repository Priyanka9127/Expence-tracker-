import React, { useState } from 'react';

function FilterForm({ filters, categories, onFilterChange, onExport }) {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocalFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleApply = (e) => {
    e.preventDefault();
    onFilterChange(localFilters);
  };

  const handleReset = () => {
    setLocalFilters({ start: '', end: '', category: '' });
    onFilterChange({ start: '', end: '', category: '' });
  };

  return (
    <div className="space-y-3">
      <form className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end" onSubmit={handleApply}>
        <label className="text-sm">
          <span className="block mb-1 text-slate-300">Start</span>
          <input
            name="start"
            type="date"
            value={localFilters.start}
            onChange={handleChange}
            className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
          />
        </label>
        <label className="text-sm">
          <span className="block mb-1 text-slate-300">End</span>
          <input
            name="end"
            type="date"
            value={localFilters.end}
            onChange={handleChange}
            className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
          />
        </label>
        <label className="text-sm md:col-span-2">
          <span className="block mb-1 text-slate-300">Category</span>
          <select
            name="category"
            value={localFilters.category}
            onChange={handleChange}
            className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-slate-100"
          >
            <option value="">All</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </label>
        <div className="flex gap-2">
          <button
            type="submit"
            className="rounded-xl bg-sky-400/20 hover:bg-sky-400/30 text-sky-400 px-4 py-2 border border-sky-400/30"
          >
            Apply
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl bg-slate-800 hover:bg-slate-700 px-4 py-2 border border-slate-700"
          >
            Reset
          </button>
        </div>
      </form>

      {/* Export link */}
      <div className="mt-3">
        <button
          onClick={onExport}
          className="text-xs text-slate-400 hover:text-sky-400 underline"
        >
          Export CSV (current filter)
        </button>
      </div>
    </div>
  );
}

export default FilterForm;
