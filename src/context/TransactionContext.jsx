import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  calculateTotalIncome,
  calculateTotalExpenses,
  calculateBalance
} from '../utils/calculations';

const TransactionContext = createContext();

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
};

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load transactions from localStorage on mount
  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions');
    if (savedTransactions) {
      try {
        setTransactions(JSON.parse(savedTransactions));
      } catch (error) {
        console.error('Error loading transactions:', error);
      }
    }
  }, []);

  // Save transactions to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Add a new transaction
  const addTransaction = (transaction) => {
    const newTransaction = {
      id: Date.now(),
      ...transaction,
      createdAt: new Date().toISOString()
    };
    setTransactions([newTransaction, ...transactions]);
    return newTransaction;
  };

  // Delete a transaction
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  // Update a transaction
  const updateTransaction = (id, updates) => {
    setTransactions(
      transactions.map(t => 
        t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
      )
    );
  };

  // Clear all transactions
  const clearAllTransactions = () => {
    setTransactions([]);
  };

  // Calculated values
  const totalIncome = calculateTotalIncome(transactions);
  const totalExpenses = calculateTotalExpenses(transactions);
  const balance = calculateBalance(transactions);

  const value = {
    transactions,
    loading,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    clearAllTransactions,
    totalIncome,
    totalExpenses,
    balance
  };

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  );
};
