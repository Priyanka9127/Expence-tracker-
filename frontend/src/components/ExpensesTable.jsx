import React, { useState } from 'react';
import EditExpenseModal from './EditExpenseModal';

function ExpensesTable({ expenses, loading, onDelete, onUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [categories] = useState(['Food', 'Transport', 'Rent', 'Utilities', 'Health', 'Other']);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      onDelete(id);
    }
  };

  if (loading) {
    return (
      <section className="rounded-2xl border border-slate-800 bg-slate-900">
        <div className="px-4 py-6 text-center text-slate-400">
          Loading...
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="rounded-2xl border border-slate-800 bg-slate-900">
        <div className="px-4 py-3 border-b border-slate-800">
          <h2 className="text-lg font-semibold">Expenses</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="text-slate-300 bg-slate-800/50">
              <tr>
                <th className="text-left px-4 py-3">Date</th>
                <th className="text-left px-4 py-3">Description</th>
                <th className="text-left px-4 py-3">Category</th>
                <th className="text-right px-4 py-3">Amount</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-4 py-6 text-center text-slate-400">
                    No expenses yet — add your first one above.
                  </td>
                </tr>
              ) : (
                expenses.map(expense => (
                  <tr key={expense.id} className="border-t border-slate-800 hover:bg-slate-800/30">
                    <td className="px-4 py-2">{expense.date}</td>
                    <td className="px-4 py-2">{expense.description}</td>
                    <td className="px-4 py-2">{expense.category}</td>
                    <td className="px-4 py-2 text-right">${expense.amount.toFixed(2)}</td>
                    <td className="px-4 py-2 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          onClick={() => setEditingId(expense.id)}
                          className="text-sky-300 hover:text-sky-200 text-xs border border-sky-400/30 px-3 py-1 rounded-lg"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(expense.id)}
                          className="text-rose-300 hover:text-rose-200 text-xs border border-rose-400/30 px-3 py-1 rounded-lg"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {editingId && (
        <EditExpenseModal
          expenseId={editingId}
          expenses={expenses}
          categories={categories}
          onClose={() => setEditingId(null)}
          onUpdate={onUpdate}
        />
      )}
    </>
  );
}

export default ExpensesTable;
