import React from 'react';
import { Calendar } from 'lucide-react';
import Card from '../ui/Card';
import EmptyState from '../ui/EmptyState';
import TransactionCard from './TransactionCard';
import Button from '../ui/Button';

const TransactionList = ({ transactions, onDelete, onAddClick }) => {
  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Transaction History</h2>
      
      {transactions.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No transactions yet"
          message="Start tracking your finances by adding your first transaction!"
          action={
            <Button variant="primary" onClick={onAddClick}>
              Add Transaction
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {transactions.map((transaction) => (
            <TransactionCard
              key={transaction.id}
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
