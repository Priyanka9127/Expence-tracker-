import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import Footer from './components/Footer';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    start: '',
    end: '',
    category: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [analytics, setAnalytics] = useState({
    categoryLabels: [],
    categoryValues: [],
    dayLabels: [],
    dayValues: []
  });

  // Fetch expenses and analytics
  const fetchData = async (filterParams = filters) => {
    setLoading(true);
    setError(null);
    try {
      const queryParams = new URLSearchParams();
      if (filterParams.start) queryParams.append('start', filterParams.start);
      if (filterParams.end) queryParams.append('end', filterParams.end);
      if (filterParams.category) queryParams.append('category', filterParams.category);

      const [expensesRes, analyticsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/expenses?${queryParams}`),
        axios.get(`${API_BASE_URL}/analytics?${queryParams}`)
      ]);

      setExpenses(expensesRes.data.expenses);
      setAnalytics(analyticsRes.data);
    } catch (err) {
      setError('Failed to load data: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/categories`);
      setCategories(res.data.categories);
    } catch (err) {
      console.error('Failed to fetch categories:', err);
    }
  };

  // Initial load
  useEffect(() => {
    fetchCategories();
    fetchData();
  }, []);

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    fetchData(newFilters);
  };

  // Handle add expense
  const handleAddExpense = async (expenseData) => {
    try {
      await axios.post(`${API_BASE_URL}/expenses`, expenseData);
      fetchData(filters); // Refresh data
      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data?.error || 'Failed to add expense' };
    }
  };

  // Handle update expense
  const handleUpdateExpense = async (id, expenseData) => {
    try {
      await axios.put(`${API_BASE_URL}/expenses/${id}`, expenseData);
      fetchData(filters); // Refresh data
      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data?.error || 'Failed to update expense' };
    }
  };

  // Handle delete expense
  const handleDeleteExpense = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/expenses/${id}`);
      fetchData(filters); // Refresh data
      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data?.error || 'Failed to delete expense' };
    }
  };

  const handleExportCSV = async () => {
    try {
      const queryParams = new URLSearchParams();
      if (filters.start) queryParams.append('start', filters.start);
      if (filters.end) queryParams.append('end', filters.end);
      if (filters.category) queryParams.append('category', filters.category);

      const response = await axios.get(`${API_BASE_URL}/export-csv?${queryParams}`, {
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `expenses_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (err) {
      setError('Failed to export CSV: ' + err.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100">
      <Header />
      
      {error && (
        <div className="mx-auto max-w-6xl px-4 py-3 mt-4">
          <div className="bg-rose-500/10 text-rose-300 border border-rose-400/20 rounded-xl px-4 py-3 text-sm">
            {error}
          </div>
        </div>
      )}

      <main className="flex-1 mx-auto max-w-6xl px-4 py-8 w-full">
        <Dashboard
          expenses={expenses}
          categories={categories}
          filters={filters}
          analytics={analytics}
          loading={loading}
          onFilterChange={handleFilterChange}
          onAddExpense={handleAddExpense}
          onUpdateExpense={handleUpdateExpense}
          onDeleteExpense={handleDeleteExpense}
          onExportCSV={handleExportCSV}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;