import React from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { formatCurrency, formatDate } from '../../utils/calculations';

const RecentTransactions = ({ transactions, onViewAll }) => {
  const recentTransactions = transactions.slice(0, 5);

  if (transactions.length === 0) {
    return (
      <Card>
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Clock className="w-6 h-6 text-indigo-600" />
          Recent Transactions
        </h2>
        <p className="text-gray-500 text-center py-8">
          No transactions yet. Start adding transactions to see them here.
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Clock className="w-6 h-6 text-indigo-600" />
          Recent Transactions
        </h2>
        {transactions.length > 5 && (
          <button
            onClick={onViewAll}
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="space-y-3">
        {recentTransactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className={`font-semibold ${
                  transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                </span>
                <span className="px-2 py-0.5 bg-white rounded text-xs font-medium text-gray-700 capitalize">
                  {transaction.category}
                </span>
              </div>
              {transaction.description && (
                <p className="text-xs text-gray-600 truncate">{transaction.description}</p>
              )}
            </div>
            <span className="text-xs text-gray-400 ml-2">
              {formatDate(transaction.date)}
            </span>
          </div>
        ))}
      </div>

      {transactions.length > 5 && (
        <div className="mt-4">
          <Button variant="ghost" onClick={onViewAll} fullWidth>
            View All Transactions
          </Button>
        </div>
      )}
    </Card>
  );
};

export default RecentTransactions;
