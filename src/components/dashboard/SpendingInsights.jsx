import React from 'react';
import { Lightbulb, TrendingUp, TrendingDown, Target } from 'lucide-react';
import Card from '../ui/Card';
import { formatCurrency } from '../../utils/calculations';

const SpendingInsights = ({ transactions, budget, totalIncome, totalExpenses }) => {
  const getInsights = () => {
    const insights = [];

    // Budget insight
    if (budget > 0) {
      const budgetPercent = (totalExpenses / budget) * 100;
      if (budgetPercent > 100) {
        insights.push({
          icon: TrendingDown,
          color: 'text-red-600',
          bg: 'bg-red-50',
          title: 'Budget Exceeded',
          message: `You've exceeded your budget by ${formatCurrency(totalExpenses - budget)}. Consider reviewing your expenses.`
        });
      } else if (budgetPercent > 80) {
        insights.push({
          icon: Target,
          color: 'text-yellow-600',
          bg: 'bg-yellow-50',
          title: 'Approaching Budget Limit',
          message: `You've used ${budgetPercent.toFixed(0)}% of your monthly budget. ${formatCurrency(budget - totalExpenses)} remaining.`
        });
      } else if (budgetPercent < 50 && totalExpenses > 0) {
        insights.push({
          icon: TrendingUp,
          color: 'text-green-600',
          bg: 'bg-green-50',
          title: 'Great Budget Management',
          message: `You're doing well! You've only used ${budgetPercent.toFixed(0)}% of your budget.`
        });
      }
    }

    // Savings rate insight
    if (totalIncome > 0 && totalExpenses > 0) {
      const savingsRate = ((totalIncome - totalExpenses) / totalIncome) * 100;
      if (savingsRate > 20) {
        insights.push({
          icon: TrendingUp,
          color: 'text-green-600',
          bg: 'bg-green-50',
          title: 'Excellent Savings Rate',
          message: `You're saving ${savingsRate.toFixed(0)}% of your income. Keep up the great work!`
        });
      } else if (savingsRate < 0) {
        insights.push({
          icon: TrendingDown,
          color: 'text-red-600',
          bg: 'bg-red-50',
          title: 'Expenses Exceed Income',
          message: `Your expenses are higher than your income by ${formatCurrency(Math.abs(totalIncome - totalExpenses))}. Consider reducing expenses.`
        });
      }
    }

    // Top category insight
    const expensesByCategory = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {});

    const sortedCategories = Object.entries(expensesByCategory).sort((a, b) => b[1] - a[1]);
    if (sortedCategories.length > 0) {
      const [topCategory, topAmount] = sortedCategories[0];
      const categoryPercent = (topAmount / totalExpenses) * 100;
      if (categoryPercent > 40) {
        insights.push({
          icon: Lightbulb,
          color: 'text-blue-600',
          bg: 'bg-blue-50',
          title: `High Spending on ${topCategory.charAt(0).toUpperCase() + topCategory.slice(1)}`,
          message: `${categoryPercent.toFixed(0)}% of your expenses (${formatCurrency(topAmount)}) are in this category.`
        });
      }
    }

    // Default insight if none
    if (insights.length === 0 && transactions.length > 0) {
      insights.push({
        icon: Lightbulb,
        color: 'text-indigo-600',
        bg: 'bg-indigo-50',
        title: 'Track Your Progress',
        message: 'Keep logging transactions to get personalized financial insights!'
      });
    }

    return insights;
  };

  const insights = getInsights();

  if (insights.length === 0) {
    return null;
  }

  return (
    <Card>
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <Lightbulb className="w-6 h-6 text-indigo-600" />
        Financial Insights
      </h2>
      <div className="space-y-3">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <div key={index} className={`${insight.bg} p-4 rounded-lg border-l-4 border-current ${insight.color}`}>
              <div className="flex items-start gap-3">
                <Icon className={`w-5 h-5 ${insight.color} flex-shrink-0 mt-0.5`} />
                <div>
                  <h3 className={`font-semibold ${insight.color} mb-1`}>
                    {insight.title}
                  </h3>
                  <p className="text-sm text-gray-700">
                    {insight.message}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default SpendingInsights;
