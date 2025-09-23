import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for combining Tailwind classes
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Format currency
export function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
}

// Format date
export function formatDate(date, options = {}) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  }).format(new Date(date));
}

// Get category emoji
export function getCategoryEmoji(category) {
  const emojis = {
    'Food': '🍽️',
    'Transportation': '🚗',
    'Shopping': '🛍️',
    'Entertainment': '🎬',
    'Health': '🏥',
    'Utilities': '💡',
    'Education': '📚',
    'Travel': '✈️',
    'Housing': '🏠',
    'Other': '📊'
  };
  return emojis[category] || '📊';
}

// Get category color
export function getCategoryColor(category) {
  const colors = {
    'Food': 'bg-orange-100 text-orange-800',
    'Transportation': 'bg-blue-100 text-blue-800',
    'Shopping': 'bg-pink-100 text-pink-800',
    'Entertainment': 'bg-purple-100 text-purple-800',
    'Health': 'bg-red-100 text-red-800',
    'Utilities': 'bg-yellow-100 text-yellow-800',
    'Education': 'bg-green-100 text-green-800',
    'Travel': 'bg-indigo-100 text-indigo-800',
    'Housing': 'bg-gray-100 text-gray-800',
    'Other': 'bg-slate-100 text-slate-800'
  };
  return colors[category] || 'bg-slate-100 text-slate-800';
}