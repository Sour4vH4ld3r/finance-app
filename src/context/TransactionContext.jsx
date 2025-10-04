import React, { createContext, useContext, useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';
import { transactionAPI, migrationAPI, userAPI } from '../services/api';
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
  const { user, isSignedIn } = useUser();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [migrated, setMigrated] = useState(false);

  // Load transactions from API when user signs in
  useEffect(() => {
    const loadTransactions = async () => {
      if (!isSignedIn || !user) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // Sync user data to MongoDB first
        await userAPI.sync(user);
        
        // Fetch from MongoDB
        const apiTransactions = await transactionAPI.getAll(user.id);
        
        // Check if we need to migrate from localStorage
        if (apiTransactions.length === 0 && !migrated) {
          const localData = localStorage.getItem('transactions');
          if (localData) {
            const localTransactions = JSON.parse(localData);
            if (localTransactions.length > 0) {
              console.log('Migrating transactions to MongoDB...');
              const result = await migrationAPI.migrateTransactions(user.id, localTransactions);
              console.log(`Migration complete: ${result.successful}/${result.total} successful`);
              
              // Reload transactions after migration
              const migratedTransactions = await transactionAPI.getAll(user.id);
              setTransactions(migratedTransactions);
              setMigrated(true);
            }
          }
        } else {
          setTransactions(apiTransactions);
        }
      } catch (err) {
        console.error('Error loading transactions:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadTransactions();
  }, [isSignedIn, user, migrated]);

  // Add a new transaction
  const addTransaction = async (transaction) => {
    if (!user) throw new Error('User not authenticated');
    
    setLoading(true);
    setError(null);
    
    try {
      const newTransaction = await transactionAPI.create({
        userId: user.id,
        ...transaction
      });
      setTransactions([newTransaction, ...transactions]);
      return newTransaction;
    } catch (err) {
      console.error('Error adding transaction:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Delete a transaction
  const deleteTransaction = async (id) => {
    if (!user) throw new Error('User not authenticated');
    
    setLoading(true);
    setError(null);
    
    try {
      await transactionAPI.delete(user.id, id);
      setTransactions(transactions.filter(t => t._id !== id && t.id !== id));
    } catch (err) {
      console.error('Error deleting transaction:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Update a transaction
  const updateTransaction = async (id, updates) => {
    if (!user) throw new Error('User not authenticated');
    
    setLoading(true);
    setError(null);
    
    try {
      const updated = await transactionAPI.update(user.id, id, updates);
      setTransactions(
        transactions.map(t => 
          (t._id === id || t.id === id) ? updated : t
        )
      );
      return updated;
    } catch (err) {
      console.error('Error updating transaction:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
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
    error,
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
