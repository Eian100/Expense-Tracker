import React, { useState, useEffect, useRef } from 'react';

// API Configuration
const API_BASE = 'http://localhost:8000';

// Enhanced API with all CRUD operations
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
      const response = await fetch(`${API_BASE}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expense),
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return response.json();
    } catch (error) {
      console.error('Failed to add expense:', error);
      throw error;
    }
  },

  async updateExpense(id, expense) {
    try {
      const response = await fetch(`${API_BASE}/expenses/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expense),
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return response.json();
    } catch (error) {
      console.error('Failed to update expense:', error);
      throw error;
    }
  },

  async deleteExpense(id) {
    try {
      const response = await fetch(`${API_BASE}/expenses/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return response.json();
    } catch (error) {
      console.error('Failed to delete expense:', error);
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

// Enhanced categories with emojis and colors
const CATEGORIES = [
  { name: 'Food', emoji: '🍽️', color: 'from-orange-400 to-orange-600', bgColor: 'bg-orange-50', textColor: 'text-orange-700' },
  { name: 'Transportation', emoji: '🚗', color: 'from-blue-400 to-blue-600', bgColor: 'bg-blue-50', textColor: 'text-blue-700' },
  { name: 'Shopping', emoji: '🛍️', color: 'from-pink-400 to-pink-600', bgColor: 'bg-pink-50', textColor: 'text-pink-700' },
  { name: 'Entertainment', emoji: '🎬', color: 'from-purple-400 to-purple-600', bgColor: 'bg-purple-50', textColor: 'text-purple-700' },
  { name: 'Health', emoji: '🏥', color: 'from-red-400 to-red-600', bgColor: 'bg-red-50', textColor: 'text-red-700' },
  { name: 'Utilities', emoji: '💡', color: 'from-yellow-400 to-yellow-600', bgColor: 'bg-yellow-50', textColor: 'text-yellow-700' },
  { name: 'Education', emoji: '📚', color: 'from-green-400 to-green-600', bgColor: 'bg-green-50', textColor: 'text-green-700' },
  { name: 'Travel', emoji: '✈️', color: 'from-indigo-400 to-indigo-600', bgColor: 'bg-indigo-50', textColor: 'text-indigo-700' },
  { name: 'Housing', emoji: '🏠', color: 'from-gray-400 to-gray-600', bgColor: 'bg-gray-50', textColor: 'text-gray-700' },
  { name: 'Other', emoji: '📊', color: 'from-slate-400 to-slate-600', bgColor: 'bg-slate-50', textColor: 'text-slate-700' }
];

// Toast notification system
function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';
  
  return (
    <div className={`fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg transform transition-all duration-300 animate-pulse z-50`}>
      <div className="flex items-center gap-2">
        <span>{type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
        <span>{message}</span>
        <button onClick={onClose} className="ml-2 text-white hover:text-gray-200">×</button>
      </div>
    </div>
  );
}

// Premium Loading Component
function PremiumLoader() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-slate-200 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
          <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-r-purple-500 rounded-full animate-spin animation-delay-150"></div>
        </div>
        <h3 className="text-xl font-semibold text-slate-700 mb-2">Loading Your Expenses</h3>
        <p className="text-slate-500 animate-pulse">Preparing your financial dashboard...</p>
      </div>
    </div>
  );
}

// Premium Stats Card Component
function StatsCard({ title, value, change, changeType, icon, gradient }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group">
      <div className={`h-2 bg-gradient-to-r ${gradient}`}></div>
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-3 bg-gradient-to-r ${gradient} rounded-xl text-white`}>
              {icon}
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600">{title}</p>
              <p className="text-2xl font-bold text-slate-900">{value}</p>
            </div>
          </div>
          {change && (
            <div className={`flex items-center gap-1 text-sm ${
              changeType === 'positive' ? 'text-green-600' : changeType === 'negative' ? 'text-red-600' : 'text-slate-600'
            }`}>
              <span className="text-xs">{changeType === 'positive' ? '📈' : changeType === 'negative' ? '📉' : '📊'}</span>
              {change}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Premium Expense Item Component with actions
function ExpenseItem({ expense, onEdit, onDelete, category }) {
  const [showActions, setShowActions] = useState(false);

  return (
    <div 
      className="group bg-white rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-slate-100 hover:border-slate-200"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={`w-12 h-12 bg-gradient-to-r ${category?.color || 'from-gray-400 to-gray-600'} rounded-xl flex items-center justify-center text-white text-xl shadow-sm`}>
            {category?.emoji || '📊'}
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
              {expense.name}
            </h3>
            <div className="flex items-center gap-3 mt-1">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${category?.bgColor} ${category?.textColor}`}>
                {category?.emoji} {expense.category}
              </span>
              <span className="text-sm text-slate-500">
                {new Date(expense.date).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit'
                })}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-2xl font-bold text-slate-900">
              ${expense.amount.toFixed(2)}
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className={`flex items-center gap-2 transition-all duration-200 ${showActions ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}>
            <button
              onClick={() => onEdit(expense)}
              className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
              title="Edit expense"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={() => onDelete(expense)}
              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete expense"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Premium Modal Component
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-900">Edit Expense</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
}

// Main App Component
function App() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [editingExpense, setEditingExpense] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');
  
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    category: ''
  });

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getCategoryData = (categoryName) => {
    return CATEGORIES.find(cat => cat.name === categoryName) || CATEGORIES[CATEGORIES.length - 1];
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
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
      showToast('Failed to load data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.amount || !formData.category) {
      showToast('Please fill in all fields', 'error');
      return;
    }

    try {
      const expenseData = {
        name: formData.name.trim(),
        amount: parseFloat(formData.amount),
        category: formData.category
      };

      if (editingExpense) {
        await api.updateExpense(editingExpense.id, expenseData);
        showToast('Expense updated successfully!');
        setEditingExpense(null);
      } else {
        await api.addExpense(expenseData);
        showToast('Expense added successfully!');
      }
      
      setFormData({ name: '', amount: '', category: '' });
      await loadData();
    } catch (error) {
      showToast(`Failed to ${editingExpense ? 'update' : 'add'} expense`, 'error');
    }
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setFormData({
      name: expense.name,
      amount: expense.amount.toString(),
      category: expense.category
    });
  };

  const handleDelete = async (expense) => {
    if (window.confirm(`Are you sure you want to delete "${expense.name}"?`)) {
      try {
        await api.deleteExpense(expense.id);
        showToast('Expense deleted successfully!');
        await loadData();
      } catch (error) {
        showToast('Failed to delete expense', 'error');
      }
    }
  };

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Filter and sort expenses
  const filteredExpenses = expenses
    .filter(expense => {
      const matchesSearch = expense.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === 'all' || expense.category === filterCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date-desc': return new Date(b.date) - new Date(a.date);
        case 'date-asc': return new Date(a.date) - new Date(b.date);
        case 'amount-desc': return b.amount - a.amount;
        case 'amount-asc': return a.amount - b.amount;
        case 'name-asc': return a.name.localeCompare(b.name);
        default: return 0;
      }
    });

  if (loading) {
    return <PremiumLoader />;
  }

  const budgetUsed = summary ? (summary.total_spent / (summary.total_spent + summary.remaining_budget)) * 100 : 0;
  const isOverBudget = summary?.remaining_budget < 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Toast Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200/60 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl text-white shadow-lg">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                  Expense Tracker Pro
                </h1>
                <p className="text-slate-600">Your premium financial dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => window.open(`${API_BASE}/export-csv`, '_blank')}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-medium hover:from-emerald-600 hover:to-teal-700 transition-all transform hover:scale-105 shadow-lg"
                title="Export expenses to CSV"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export CSV
              </button>
              <div className="text-right">
                <p className="text-sm text-slate-500">Total Expenses</p>
                <p className="text-2xl font-bold text-slate-900">{expenses.length}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Premium Dashboard Stats */}
        {summary && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <StatsCard
              title="Total Spent"
              value={formatCurrency(summary.total_spent)}
              icon={<span className="text-xl">💸</span>}
              gradient="from-red-400 to-red-600"
            />
            <StatsCard
              title="Remaining Budget"
              value={formatCurrency(Math.abs(summary.remaining_budget))}
              change={isOverBudget ? "Over budget" : `${(100 - budgetUsed).toFixed(1)}% left`}
              changeType={isOverBudget ? "negative" : budgetUsed > 80 ? "neutral" : "positive"}
              icon={<span className="text-xl">🎯</span>}
              gradient="from-green-400 to-green-600"
            />
            <StatsCard
              title="Daily Budget"
              value={formatCurrency(summary.daily_budget)}
              icon={<span className="text-xl">📅</span>}
              gradient="from-blue-400 to-blue-600"
            />
            <StatsCard
              title="Categories"
              value={Object.keys(summary.amount_by_category || {}).length}
              icon={<span className="text-xl">📊</span>}
              gradient="from-purple-400 to-purple-600"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Enhanced Add Expense Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <span className="text-2xl">{editingExpense ? '✏️' : '➕'}</span>
                  {editingExpense ? 'Edit Expense' : 'Add New Expense'}
                </h2>
                <p className="text-indigo-100 mt-1">
                  {editingExpense ? 'Update your expense details' : 'Track your spending easily'}
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Expense Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Coffee at Starbucks"
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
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
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    required
                  >
                    <option value="">Select a category</option>
                    {CATEGORIES.map(cat => (
                      <option key={cat.name} value={cat.name}>
                        {cat.emoji} {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all transform hover:scale-105 shadow-lg"
                  >
                    {editingExpense ? 'Update Expense' : 'Add Expense'}
                  </button>
                  {editingExpense && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingExpense(null);
                        setFormData({ name: '', amount: '', category: '' });
                      }}
                      className="px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-all"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Enhanced Expense List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              {/* Enhanced Header with Search and Filters */}
              <div className="p-6 border-b border-slate-100">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-slate-900">Recent Expenses</h2>
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
                    {filteredExpenses.length} expenses
                  </span>
                </div>
                
                {/* Search and Filter Controls */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search expenses..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <select
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="px-3 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    >
                      <option value="all">All Categories</option>
                      {CATEGORIES.map(cat => (
                        <option key={cat.name} value={cat.name}>
                          {cat.emoji} {cat.name}
                        </option>
                      ))}
                    </select>
                    
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-2 border-2 border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    >
                      <option value="date-desc">Latest First</option>
                      <option value="date-asc">Oldest First</option>
                      <option value="amount-desc">Highest Amount</option>
                      <option value="amount-asc">Lowest Amount</option>
                      <option value="name-asc">Name A-Z</option>
                    </select>
                  </div>
                </div>
              </div>
              
              {/* Expense List */}
              <div className="max-h-[600px] overflow-y-auto">
                {filteredExpenses.length === 0 ? (
                  <div className="p-12 text-center">
                    <div className="text-6xl mb-4">📊</div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      {expenses.length === 0 ? 'No expenses yet' : 'No matching expenses'}
                    </h3>
                    <p className="text-slate-500 mb-4">
                      {expenses.length === 0
                        ? 'Add your first expense to get started tracking!'
                        : 'Try adjusting your search or filter criteria.'}
                    </p>
                  </div>
                ) : (
                  <div className="p-6 space-y-4">
                    {filteredExpenses.map((expense) => (
                      <ExpenseItem
                        key={expense.id}
                        expense={expense}
                        category={getCategoryData(expense.category)}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Category Breakdown */}
        {summary && summary.amount_by_category && (
          <div className="mt-12">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                  <span className="text-2xl">🎯</span>
                  Spending by Category
                </h2>
                <p className="text-slate-600 mt-1">Breakdown of your expenses across different categories</p>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(summary.amount_by_category)
                    .sort(([,a], [,b]) => b - a)
                    .map(([category, amount]) => {
                      const categoryData = getCategoryData(category);
                      const percentage = ((amount / summary.total_spent) * 100).toFixed(1);
                      return (
                        <div key={category} className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-4 hover:shadow-md transition-all">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 bg-gradient-to-r ${categoryData.color} rounded-lg flex items-center justify-center text-white`}>
                                {categoryData.emoji}
                              </div>
                              <div>
                                <h4 className="font-semibold text-slate-800">{category}</h4>
                                <p className="text-xs text-slate-500">{percentage}% of total</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-slate-900">{formatCurrency(amount)}</p>
                            </div>
                          </div>
                          <div className="w-full bg-slate-200 rounded-full h-2">
                            <div 
                              className={`bg-gradient-to-r ${categoryData.color} h-2 rounded-full transition-all duration-1000`}
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;