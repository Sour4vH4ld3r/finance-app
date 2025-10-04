import React, { createContext, useContext, useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';
import { budgetAPI, migrationAPI } from '../services/api';

const BudgetContext = createContext();

export const useBudget = () => {
  const context = useContext(BudgetContext);
  if (!context) {
    throw new Error('useBudget must be used within a BudgetProvider');
  }
  return context;
};

export const BudgetProvider = ({ children }) => {
  const { user, isSignedIn } = useUser();
  const [budget, setBudget] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [migrated, setMigrated] = useState(false);

  // Load budget from API when user signs in
  useEffect(() => {
    const loadBudget = async () => {
      if (!isSignedIn || !user) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // Fetch from MongoDB
        const apiBudget = await budgetAPI.get(user.id);
        
        // Check if we need to migrate from localStorage
        if (apiBudget.amount === 0 && !migrated) {
          const localBudget = localStorage.getItem('monthlyBudget');
          if (localBudget && parseFloat(localBudget) > 0) {
            console.log('Migrating budget to MongoDB...');
            await migrationAPI.migrateBudget(user.id, parseFloat(localBudget));
            const migratedBudget = await budgetAPI.get(user.id);
            setBudget(migratedBudget.amount);
            setMigrated(true);
          } else {
            setBudget(apiBudget.amount);
          }
        } else {
          setBudget(apiBudget.amount);
        }
      } catch (err) {
        console.error('Error loading budget:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadBudget();
  }, [isSignedIn, user, migrated]);

  const updateBudget = async (amount) => {
    if (!user) throw new Error('User not authenticated');
    
    setLoading(true);
    setError(null);
    
    try {
      const updatedBudget = await budgetAPI.update(user.id, {
        amount: parseFloat(amount) || 0,
        period: 'monthly'
      });
      setBudget(updatedBudget.amount);
      return updatedBudget;
    } catch (err) {
      console.error('Error updating budget:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const clearBudget = async () => {
    if (!user) throw new Error('User not authenticated');
    
    try {
      await budgetAPI.update(user.id, { amount: 0, period: 'monthly' });
      setBudget(0);
    } catch (err) {
      console.error('Error clearing budget:', err);
      throw err;
    }
  };

  const value = {
    budget,
    loading,
    error,
    updateBudget,
    clearBudget
  };

  return (
    <BudgetContext.Provider value={value}>
      {children}
    </BudgetContext.Provider>
  );
};
