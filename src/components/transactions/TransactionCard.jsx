import React from 'react';
import { Trash2 } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/calculations';

const TransactionCard = ({ transaction, onDelete }) => {
  const { type, category, amount, date, description } = transaction;
  const isIncome = type === 'income';

  return (
    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-1">
          <span className={`font-semibold text-lg ${isIncome ? 'text-green-600' : 'text-red-600'}`}>
            {isIncome ? '+' : '-'}{formatCurrency(amount)}
          </span>
          <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium text-gray-700 capitalize">
            {category}
          </span>
        </div>
        {description && (
          <p className="text-sm text-gray-600 mb-1">{description}</p>
        )}
        <p className="text-xs text-gray-400">{formatDate(date)}</p>
      </div>
      <button
        onClick={() => onDelete(transaction.id)}
        className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded transition"
        title="Delete transaction"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  );
};

export default TransactionCard;
