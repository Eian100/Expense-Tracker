import React, { useState, useEffect } from 'react';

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

// Enhanced categories with colors
const CATEGORIES = [
  { name: 'Food', emoji: '🍽️', color: 'bg-orange-500', lightColor: 'bg-orange-50', textColor: 'text-orange-700' },
  { name: 'Transportation', emoji: '🚗', color: 'bg-blue-500', lightColor: 'bg-blue-50', textColor: 'text-blue-700' },
  { name: 'Shopping', emoji: '🛍️', color: 'bg-pink-500', lightColor: 'bg-pink-50', textColor: 'text-pink-700' },
  { name: 'Entertainment', emoji: '🎬', color: 'bg-purple-500', lightColor: 'bg-purple-50', textColor: 'text-purple-700' },
  { name: 'Health', emoji: '🏥', color: 'bg-red-500', lightColor: 'bg-red-50', textColor: 'text-red-700' },
  { name: 'Utilities', emoji: '💡', color: 'bg-yellow-500', lightColor: 'bg-yellow-50', textColor: 'text-yellow-700' },
  { name: 'Education', emoji: '📚', color: 'bg-green-500', lightColor: 'bg-green-50', textColor: 'text-green-700' },
  { name: 'Travel', emoji: '✈️', color: 'bg-indigo-500', lightColor: 'bg-indigo-50', textColor: 'text-indigo-700' },
  { name: 'Housing', emoji: '🏠', color: 'bg-gray-500', lightColor: 'bg-gray-50', textColor: 'text-gray-700' },
  { name: 'Other', emoji: '📊', color: 'bg-slate-500', lightColor: 'bg-slate-50', textColor: 'text-slate-700' }
];

// Toast notification system
function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';
  
  return (
    <div className={`fixed top-4 right-4 ${bgColor} text-white px-4 py-3 rounded-lg shadow-2xl transform transition-all duration-500 z-50 max-w-sm`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg">{type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
          <span className="font-medium">{message}</span>
        </div>
        <button onClick={onClose} className="ml-3 text-white hover:text-gray-200 text-xl leading-none">×</button>
      </div>
    </div>
  );
}

// Professional Loading Component
function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
      <div className="text-center">
        <div className="relative mb-8">
          <div className="w-20 h-20 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto"></div>
          <div className="absolute inset-0 w-16 h-16 border-4 border-purple-200 border-r-purple-600 rounded-full animate-spin animation-delay-75 mx-auto mt-2 ml-2"></div>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Loading Expense Tracker</h2>
        <p className="text-gray-600 animate-pulse">Preparing your financial dashboard...</p>
      </div>
    </div>
  );
}

// Stats Card Component
function StatsCard({ title, value, icon, color, subtitle }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
          {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
        </div>
        <div className={`${color} p-4 rounded-2xl text-white text-2xl ml-4`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

// Expense Item Component
function ExpenseItem({ expense, onEdit, onDelete, category }) {
  const [showActions, setShowActions] = useState(false);

  return (
    <div 
      className="bg-white rounded-xl p-4 sm:p-6 border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-200"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="flex items-center gap-4">
        {/* Category Icon */}
        <div className={`${category?.color} w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl flex-shrink-0`}>
          {category?.emoji}
        </div>
        
        {/* Expense Details */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-lg truncate">{expense.name}</h3>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-1">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${category?.lightColor} ${category?.textColor}`}>
              {category?.emoji} {expense.category}
            </span>
            <span className="text-sm text-gray-500">
              {new Date(expense.date).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric',
                year: '2-digit',
                hour: 'numeric',
                minute: '2-digit'
              })}
            </span>
          </div>
        </div>
        
        {/* Amount and Actions */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-xl sm:text-2xl font-bold text-gray-900">
              ${expense.amount.toFixed(2)}
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className={`flex gap-1 transition-all duration-200 ${showActions || window.innerWidth < 640 ? 'opacity-100' : 'opacity-0'}`}>
            <button
              onClick={() => onEdit(expense)}
              className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
              title="Edit expense"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={() => onDelete(expense)}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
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
    // On mobile, scroll to form
    if (window.innerWidth < 1024) {
      document.getElementById('expense-form')?.scrollIntoView({ behavior: 'smooth' });
    }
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
    return <LoadingScreen />;
  }

  const budgetUsed = summary ? (summary.total_spent / (summary.total_spent + summary.remaining_budget)) * 100 : 0;
  const isOverBudget = summary?.remaining_budget < 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Professional Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      </div>

      {/* Toast Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Header */}
      <header className="relative bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-2 sm:p-3 rounded-xl text-white shadow-lg">
                <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
                  Expense Tracker Pro
                </h1>
                <p className="text-sm sm:text-base text-gray-600 hidden sm:block">Professional Financial Dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={() => window.open(`${API_BASE}/export-csv`, '_blank')}
                className="hidden sm:flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-teal-700 transition-all shadow-lg text-sm"
                title="Export expenses to CSV"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export
              </button>
              <div className="text-right">
                <p className="text-xs sm:text-sm text-gray-500">Total Expenses</p>
                <p className="text-lg sm:text-2xl font-bold text-gray-900">{expenses.length}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Dashboard Stats */}
        {summary && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
            <StatsCard
              title="Total Spent"
              value={formatCurrency(summary.total_spent)}
              icon="💸"
              color="bg-red-500"
              subtitle={`From ${expenses.length} expenses`}
            />
            <StatsCard
              title="Remaining Budget"
              value={formatCurrency(Math.abs(summary.remaining_budget))}
              icon={isOverBudget ? "🚨" : "🎯"}
              color={isOverBudget ? "bg-red-500" : "bg-green-500"}
              subtitle={isOverBudget ? "Over budget" : `${(100 - budgetUsed).toFixed(1)}% left`}
            />
            <StatsCard
              title="Daily Budget"
              value={formatCurrency(summary.daily_budget)}
              icon="📅"
              color="bg-blue-500"
              subtitle="Recommended daily"
            />
            <StatsCard
              title="Categories"
              value={Object.keys(summary.amount_by_category || {}).length}
              icon="📊"
              color="bg-purple-500"
              subtitle="Active categories"
            />
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Add/Edit Expense Form */}
          <div className="lg:col-span-1 order-2 lg:order-1" id="expense-form">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
                <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-3">
                  <span className="text-2xl">{editingExpense ? '✏️' : '➕'}</span>
                  {editingExpense ? 'Edit Expense' : 'Add New Expense'}
                </h2>
                <p className="text-indigo-100 mt-1 text-sm sm:text-base">
                  {editingExpense ? 'Update your expense details' : 'Track your spending easily'}
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Expense Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Coffee at Starbucks"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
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
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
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

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all transform hover:scale-105 shadow-lg"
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
                      className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Expense List */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {/* Header with Search and Filters */}
              <div className="p-4 sm:p-6 border-b border-gray-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Recent Expenses</h2>
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium self-start">
                    {filteredExpenses.length} expenses
                  </span>
                </div>
                
                {/* Search and Filter Controls */}
                <div className="flex flex-col lg:flex-row gap-3">
                  <div className="relative flex-1">
                    <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search expenses..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div className="flex gap-3">
                    <select
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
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
                      className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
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
                  <div className="p-8 sm:p-12 text-center">
                    <div className="text-4xl sm:text-6xl mb-4">📊</div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                      {expenses.length === 0 ? 'No expenses yet' : 'No matching expenses'}
                    </h3>
                    <p className="text-gray-500 mb-4">
                      {expenses.length === 0
                        ? 'Add your first expense to get started tracking!'
                        : 'Try adjusting your search or filter criteria.'}
                    </p>
                  </div>
                ) : (
                  <div className="p-4 sm:p-6 space-y-4">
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

        {/* Category Breakdown - Full Width */}
        {summary && summary.amount_by_category && (
          <div className="mt-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 sm:p-6 border-b border-gray-100">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-3">
                  <span className="text-2xl">🎯</span>
                  Spending by Category
                </h2>
                <p className="text-gray-600 mt-1 text-sm sm:text-base">Breakdown of your expenses across different categories</p>
              </div>
              <div className="p-4 sm:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(summary.amount_by_category)
                    .sort(([,a], [,b]) => b - a)
                    .map(([category, amount]) => {
                      const categoryData = getCategoryData(category);
                      const percentage = ((amount / summary.total_spent) * 100).toFixed(1);
                      return (
                        <div key={category} className="bg-gray-50 rounded-xl p-4 hover:shadow-md transition-all">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className={`${categoryData?.color} w-10 h-10 rounded-lg flex items-center justify-center text-white`}>
                                {categoryData?.emoji}
                              </div>
                              <div>
                                <h4 className="font-semibold text-gray-800 text-sm sm:text-base">{category}</h4>
                                <p className="text-xs text-gray-500">{percentage}% of total</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-gray-900 text-sm sm:text-base">{formatCurrency(amount)}</p>
                            </div>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`${categoryData?.color} h-2 rounded-full transition-all duration-1000`}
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
      </main>
    </div>
  );
}

export default App;