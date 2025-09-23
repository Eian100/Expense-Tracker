import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { DollarSign, TrendingDown, TrendingUp, Calendar, Target, AlertCircle } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { formatCurrency, getCategoryEmoji } from '../lib/utils';

const COLORS = [
  '#0088FE', '#00C49F', '#FFBB28', '#FF8042', 
  '#8884D8', '#82CA9D', '#FFC658', '#FF7C7C',
  '#8DD1E1', '#D084D0'
];

function StatCard({ icon: Icon, title, value, change, changeType, description, index }) {
  const isPositive = changeType === 'positive';
  const isNegative = changeType === 'negative';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-slate-100">
                <Icon className="h-5 w-5 text-slate-700" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600">{title}</p>
                <p className="text-2xl font-bold text-slate-900">{value}</p>
              </div>
            </div>
            {change && (
              <div className={`flex items-center gap-1 text-sm ${
                isPositive ? 'text-green-600' : isNegative ? 'text-red-600' : 'text-slate-600'
              }`}>
                {isPositive && <TrendingUp className="h-4 w-4" />}
                {isNegative && <TrendingDown className="h-4 w-4" />}
                {change}
              </div>
            )}
          </div>
          {description && (
            <p className="text-xs text-slate-500 mt-2">{description}</p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function Dashboard({ summary, expenses, isLoading }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-slate-200 rounded-lg"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-slate-200 rounded w-20"></div>
                  <div className="h-6 bg-slate-200 rounded w-16"></div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const pieData = summary?.amount_by_category
    ? Object.entries(summary.amount_by_category).map(([category, amount]) => ({
        name: category,
        value: amount,
        emoji: getCategoryEmoji(category)
      }))
    : [];

  const barData = pieData.slice(0, 6); // Show top 6 categories

  const budgetUsed = summary ? (summary.total_spent / (summary.total_spent + summary.remaining_budget)) * 100 : 0;
  const isOverBudget = summary?.remaining_budget < 0;
  
  const stats = [
    {
      icon: DollarSign,
      title: "Total Spent",
      value: formatCurrency(summary?.total_spent || 0),
      description: `From ${expenses?.length || 0} expenses`
    },
    {
      icon: isOverBudget ? AlertCircle : Target,
      title: "Remaining Budget",
      value: formatCurrency(Math.abs(summary?.remaining_budget || 0)),
      change: isOverBudget ? "Over budget" : `${(100 - budgetUsed).toFixed(1)}% left`,
      changeType: isOverBudget ? "negative" : budgetUsed > 80 ? "neutral" : "positive",
      description: isOverBudget ? "Budget exceeded" : "Monthly budget"
    },
    {
      icon: Calendar,
      title: "Daily Budget",
      value: formatCurrency(summary?.daily_budget || 0),
      description: "Recommended daily spending"
    },
    {
      icon: TrendingUp,
      title: "Budget Used",
      value: `${budgetUsed.toFixed(1)}%`,
      changeType: budgetUsed > 100 ? "negative" : budgetUsed > 80 ? "neutral" : "positive",
      description: "Of total monthly budget"
    }
  ];

  return (
    <>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={stat.title} {...stat} index={index} />
        ))}
      </div>

      {/* Charts */}
      {pieData.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Pie Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Spending by Category</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatCurrency(value)} />
                  </PieChart>
                </ResponsiveContainer>
                
                {/* Legend */}
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {pieData.map((entry, index) => (
                    <div key={entry.name} className="flex items-center gap-2 text-sm">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="text-xs">
                        {entry.emoji} {entry.name}
                      </span>
                      <span className="text-xs text-slate-500 ml-auto">
                        {formatCurrency(entry.value)}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Bar Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Top Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="name" 
                      tick={{ fontSize: 12 }}
                      interval={0}
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip formatter={(value) => formatCurrency(value)} />
                    <Bar dataKey="value" fill="#0088FE" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      )}

      {/* Budget Progress */}
      {summary && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className={isOverBudget ? "border-red-200" : ""}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {isOverBudget ? (
                  <AlertCircle className="h-5 w-5 text-red-500" />
                ) : (
                  <Target className="h-5 w-5" />
                )}
                Budget Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span>Spent: {formatCurrency(summary.total_spent)}</span>
                  <span>Budget: {formatCurrency(summary.total_spent + summary.remaining_budget)}</span>
                </div>
                
                <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full transition-all duration-1000 ${
                      isOverBudget 
                        ? "bg-red-500" 
                        : budgetUsed > 80 
                          ? "bg-yellow-500" 
                          : "bg-green-500"
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(budgetUsed, 100)}%` }}
                    transition={{ delay: 0.7, duration: 1 }}
                  />
                </div>
                
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>{budgetUsed.toFixed(1)}% used</span>
                  {isOverBudget ? (
                    <span className="text-red-600 font-medium">
                      {formatCurrency(Math.abs(summary.remaining_budget))} over budget
                    </span>
                  ) : (
                    <span className="text-green-600">
                      {formatCurrency(summary.remaining_budget)} remaining
                    </span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </>
  );
}