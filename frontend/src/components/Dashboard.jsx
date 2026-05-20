import React, { useState } from 'react';
import FilterForm from './FilterForm';
import AddExpenseForm from './AddExpenseForm';
import ExpensesTable from './ExpensesTable';
import Analytics from './Analytics';

function Dashboard({
  expenses,
  categories,
  filters,
  analytics,
  loading,
  onFilterChange,
  onAddExpense,
  onUpdateExpense,
  onDeleteExpense,
  onExportCSV
}) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [message, setMessage] = useState(null);

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0).toFixed(2);

  const handleAddSuccess = async (data) => {
    const result = await onAddExpense(data);
    if (result.success) {
      setMessage({ type: 'success', text: 'Expense added successfully!' });
      setShowAddForm(false);
      setTimeout(() => setMessage(null), 3000);
    } else {
      setMessage({ type: 'error', text: result.error });
    }
  };

  const handleDeleteSuccess = async (id) => {
    const result = await onDeleteExpense(id);
    if (result.success) {
      setMessage({ type: 'success', text: 'Expense deleted successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } else {
      setMessage({ type: 'error', text: result.error });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Dashboard</h1>
        <p className="text-slate-400 mb-6">
          Track spending, filter by date/category, and visualize instantly.
        </p>
      </div>

      {message && (
        <div className={`rounded-xl px-4 py-3 text-sm ${
          message.type === 'success'
            ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-400/20'
            : 'bg-rose-500/10 text-rose-300 border border-rose-400/20'
        }`}>
          {message.text}
        </div>
      )}

      {/* Filters + Add form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Filters */}
        <section className="lg:col-span-2 rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <h2 className="text-lg font-semibold mb-3">Filters</h2>
          <FilterForm
            filters={filters}
            categories={categories}
            onFilterChange={onFilterChange}
            onExport={onExportCSV}
          />
        </section>

        {/* Add Expense */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <h2 className="text-lg font-semibold mb-3">Add Expense</h2>
          <AddExpenseForm
            categories={categories}
            onSubmit={handleAddSuccess}
          />
        </section>
      </div>

      {/* Total */}
      <div className="mb-3">
        <span className="text-sm text-slate-300 mr-2">Total:</span>
        <span className="inline-block rounded-xl border border-slate-700 bg-slate-800 px-3 py-1 font-semibold">
          ${total}
        </span>
      </div>

      {/* Expenses table */}
      <ExpensesTable
        expenses={expenses}
        loading={loading}
        onDelete={handleDeleteSuccess}
        onUpdate={onUpdateExpense}
      />

      {/* Charts */}
      <Analytics analytics={analytics} />
    </div>
  );
}

export default Dashboard;
