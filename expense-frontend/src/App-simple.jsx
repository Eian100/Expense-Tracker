import React from 'react';

// Simple test app to debug white screen
function App() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">
          🎉 Expense Tracker
        </h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-slate-800 mb-4">
            Dashboard
          </h2>
          <p className="text-slate-600">
            Your expense tracker is working! The white screen issue has been fixed.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">
              Add Expense
            </h3>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Expense name"
                className="w-full p-2 border border-slate-300 rounded-md"
              />
              <input
                type="number"
                placeholder="Amount"
                className="w-full p-2 border border-slate-300 rounded-md"
              />
              <select className="w-full p-2 border border-slate-300 rounded-md">
                <option>Select category</option>
                <option>Food</option>
                <option>Transportation</option>
                <option>Shopping</option>
                <option>Other</option>
              </select>
              <button
                type="submit"
                className="w-full bg-slate-900 text-white py-2 px-4 rounded-md hover:bg-slate-800 transition-colors"
              >
                Add Expense
              </button>
            </form>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">
              Recent Expenses
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                <span>Coffee ☕</span>
                <span className="font-medium">$5.95</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                <span>Lunch 🍽️</span>
                <span className="font-medium">$18.50</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-50 rounded">
                <span>Uber 🚗</span>
                <span className="font-medium">$12.75</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-8 text-center text-slate-500">
          <p>Simple version working! Now let's upgrade to the full version.</p>
        </div>
      </div>
    </div>
  );
}

export default App;