import React, { useState, useMemo } from 'react';
import { Calendar, TrendingUp, TrendingDown, DollarSign, Search } from 'lucide-react';
import Card from '../ui/Card';
import EmptyState from '../ui/EmptyState';
import TransactionCard from './TransactionCard';
import Button from '../ui/Button';
import { formatCurrency } from '../../utils/calculations';

const TransactionList = ({ transactions, onDelete, onAddClick }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Filter transactions by date range
  const filteredTransactions = useMemo(() => {
    if (!startDate && !endDate) return transactions;

    return transactions.filter(transaction => {
      const transactionDate = new Date(transaction.date);
      const start = startDate ? new Date(startDate) : null;
      const end = endDate ? new Date(endDate) : null;

      if (start && end) {
        return transactionDate >= start && transactionDate <= end;
      } else if (start) {
        return transactionDate >= start;
      } else if (end) {
        return transactionDate <= end;
      }
      return true;
    });
  }, [transactions, startDate, endDate]);

  // Calculate totals for filtered transactions
  const summary = useMemo(() => {
    const income = filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const expenses = filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const balance = income - expenses;

    return { income, expenses, balance };
  }, [filteredTransactions]);

  // Clear filters
  const clearFilters = () => {
    setStartDate('');
    setEndDate('');
  };

  const hasFilters = startDate || endDate;

  return (
    <Card>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Transaction History</h2>
        
        {/* Date Range Filter */}
        <div className="bg-gray-50 p-4 rounded-lg space-y-4">
          <div className="flex items-center gap-2 text-gray-700 font-medium mb-3">
            <Search className="w-5 h-5" />
            <span>Search by Date Range</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
                From Date
              </label>
              <input
                type="date"
                id="startDate"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
                To Date
              </label>
              <input
                type="date"
                id="endDate"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {hasFilters && (
            <div className="flex justify-end">
              <button
                onClick={clearFilters}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>

        {/* Summary Cards - Only show when there are filtered transactions */}
        {filteredTransactions.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-600 font-medium mb-1">Total Income</p>
                  <p className="text-2xl font-bold text-green-700">{formatCurrency(summary.income)}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </div>

            <div className="bg-red-50 p-4 rounded-lg border border-red-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-red-600 font-medium mb-1">Total Expenses</p>
                  <p className="text-2xl font-bold text-red-700">{formatCurrency(summary.expenses)}</p>
                </div>
                <TrendingDown className="w-8 h-8 text-red-600" />
              </div>
            </div>

            <div className={`p-4 rounded-lg border ${
              summary.balance >= 0 
                ? 'bg-blue-50 border-blue-200' 
                : 'bg-orange-50 border-orange-200'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-medium mb-1 ${
                    summary.balance >= 0 ? 'text-blue-600' : 'text-orange-600'
                  }`}>
                    Net Balance
                  </p>
                  <p className={`text-2xl font-bold ${
                    summary.balance >= 0 ? 'text-blue-700' : 'text-orange-700'
                  }`}>
                    {formatCurrency(summary.balance)}
                  </p>
                </div>
                <DollarSign className={`w-8 h-8 ${
                  summary.balance >= 0 ? 'text-blue-600' : 'text-orange-600'
                }`} />
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Results Info */}
      {hasFilters && (
        <div className="mb-4 text-sm text-gray-600">
          Showing <span className="font-semibold text-gray-800">{filteredTransactions.length}</span> of {transactions.length} transactions
        </div>
      )}

      {/* Transaction List */}
      {filteredTransactions.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title={hasFilters ? "No transactions found" : "No transactions yet"}
          message={
            hasFilters 
              ? "Try adjusting your date range to see more results." 
              : "Start tracking your finances by adding your first transaction!"
          }
          action={
            hasFilters ? (
              <Button variant="secondary" onClick={clearFilters}>
                Clear Filters
              </Button>
            ) : (
              <Button variant="primary" onClick={onAddClick}>
                Add Transaction
              </Button>
            )
          }
        />
      ) : (
        <div className="space-y-3">
          {filteredTransactions.map((transaction) => (
            <TransactionCard
              key={transaction.id || transaction._id}
              transaction={transaction}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </Card>
  );
};

export default TransactionList;
