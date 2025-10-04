import React from 'react';
import { PieChart } from 'lucide-react';
import Card from '../ui/Card';
import { formatCurrency } from '../../utils/calculations';
import { getExpensesByCategory } from '../../utils/calculations';

const CategoryChart = ({ transactions }) => {
  const expensesByCategory = getExpensesByCategory(transactions);
  const totalExpenses = Object.values(expensesByCategory).reduce((sum, val) => sum + val, 0);
  
  const sortedCategories = Object.entries(expensesByCategory)
    .sort((a, b) => b[1] - a[1]);

  if (sortedCategories.length === 0) {
    return (
      <Card>
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <PieChart className="w-6 h-6 text-indigo-600" />
          Expenses by Category
        </h2>
        <p className="text-gray-500 text-center py-8">
          No expense data yet. Add some expenses to see the breakdown.
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <PieChart className="w-6 h-6 text-indigo-600" />
        Expenses by Category
      </h2>
      <div className="space-y-3">
        {sortedCategories.map(([category, amount]) => {
          const percent = (amount / totalExpenses) * 100;
          return (
            <div key={category}>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-gray-700 capitalize">{category}</span>
                <span className="text-gray-600">
                  {formatCurrency(amount)} ({percent.toFixed(1)}%)
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-indigo-600 h-2 rounded-full transition-all"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">Total</span>
          <span className="text-lg font-bold text-gray-800">
            {formatCurrency(totalExpenses)}
          </span>
        </div>
      </div>
    </Card>
  );
};

export default CategoryChart;
