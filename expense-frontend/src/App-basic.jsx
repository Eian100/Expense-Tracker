import React, { useState, useEffect } from 'react';

// Simple API functions
const API_BASE = 'http://localhost:8000';

const api = {
  async getExpenses() {
    try {
      const response = await fetch(`${API_BASE}/expenses`);
      return response.json();
    } catch (error) {
      console.error('Failed to fetch expenses:', error);
      return [];
    }
  },

  async addExpense(expense) {
    try {
      console.log('Sending expense:', expense);
      const response = await fetch(`${API_BASE}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expense),
      });
      console.log('Response status:', response.status);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      console.log('Response:', result);
      return result;
    } catch (error) {
      console.error('Failed to add expense:', error);
      throw error;
    }
  },

  async getSummary() {
    try {
      const response = await fetch(`${API_BASE}/summary`);
      return response.json();
    } catch (error) {
      console.error('Failed to fetch summary:', error);
      return null;
    }
  }
};

function App() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    category: ''
  });

  const categories = [
    'Food', 'Transportation', 'Shopping', 'Entertainment', 
    'Health', 'Utilities', 'Education', 'Travel', 'Housing', 'Other'
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString();
  };

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [expensesData, summaryData] = await Promise.all([
        api.getExpenses(),
        api.getSummary()
      ]);
      setExpenses(expensesData || []);
      setSummary(summaryData);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.amount || !formData.category) {
      alert('Please fill in all fields');
      return;
    }

    console.log('Form submitted with:', formData);
    
    try {
      const expenseData = {
        name: formData.name.trim(),
        amount: parseFloat(formData.amount),
        category: formData.category
      };
      
      console.log('Calling API with:', expenseData);
      const result = await api.addExpense(expenseData);
      console.log('API result:', result);
      
      setFormData({ name: '', amount: '', category: '' });
      await loadData(); // Reload data
      alert('Expense added successfully!');
    } catch (error) {
      console.error('Submit error:', error);
      alert(`Failed to add expense: ${error.message}`);
    }
  };

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your expenses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">💰 Expense Tracker</h1>
              <p className="text-slate-600">Manage your finances with ease</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">Total Expenses</p>
              <p className="text-2xl font-bold text-slate-900">{expenses.length}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Summary Cards */}
        {summary && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-slate-500">Total Spent</h3>
              <p className="text-2xl font-bold text-slate-900">{formatCurrency(summary.total_spent)}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-slate-500">Remaining Budget</h3>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(summary.remaining_budget)}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-slate-500">Daily Budget</h3>
              <p className="text-2xl font-bold text-blue-600">{formatCurrency(summary.daily_budget)}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm font-medium text-slate-500">Categories</h3>
              <p className="text-2xl font-bold text-purple-600">{Object.keys(summary.amount_by_category || {}).length}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Expense Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-slate-900 mb-6">Add New Expense</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Expense Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Coffee at Starbucks"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Amount ($)
                  </label>
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select a category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 text-white py-2 px-4 rounded-md hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-500 transition-colors"
                >
                  Add Expense
                </button>
              </form>
            </div>
          </div>

          {/* Expense List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-slate-200">
                <h2 className="text-xl font-semibold text-slate-900">Recent Expenses</h2>
                <p className="text-sm text-slate-500 mt-1">{expenses.length} total expenses</p>
              </div>
              
              <div className="divide-y divide-slate-200">
                {expenses.length === 0 ? (
                  <div className="p-8 text-center">
                    <p className="text-slate-500">No expenses yet. Add your first expense!</p>
                  </div>
                ) : (
                  expenses.map((expense) => (
                    <div key={expense.id} className="p-6 hover:bg-slate-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-medium text-slate-900">{expense.name}</h3>
                          <div className="flex items-center gap-4 mt-1">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                              {expense.category}
                            </span>
                            <span className="text-sm text-slate-500">
                              {formatDate(expense.date)}
                            </span>
                          </div>
                        </div>
                        <div className="text-xl font-semibold text-slate-900">
                          {formatCurrency(expense.amount)}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        {summary && summary.amount_by_category && (
          <div className="mt-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold text-slate-900 mb-6">Spending by Category</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(summary.amount_by_category).map(([category, amount]) => (
                  <div key={category} className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
                    <span className="font-medium text-slate-700">{category}</span>
                    <span className="font-semibold text-slate-900">{formatCurrency(amount)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;