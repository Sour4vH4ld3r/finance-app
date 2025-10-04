import React, { createContext, useContext, useState, useEffect } from 'react';

const BudgetContext = createContext();

export const useBudget = () => {
  const context = useContext(BudgetContext);
  if (!context) {
    throw new Error('useBudget must be used within a BudgetProvider');
  }
  return context;
};

export const BudgetProvider = ({ children }) => {
  const [budget, setBudget] = useState(0);

  // Load budget from localStorage on mount
  useEffect(() => {
    const savedBudget = localStorage.getItem('monthlyBudget');
    if (savedBudget) {
      setBudget(parseFloat(savedBudget));
    }
  }, []);

  // Save budget to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('monthlyBudget', budget.toString());
  }, [budget]);

  const updateBudget = (amount) => {
    setBudget(parseFloat(amount) || 0);
  };

  const clearBudget = () => {
    setBudget(0);
  };

  const value = {
    budget,
    updateBudget,
    clearBudget
  };

  return (
    <BudgetContext.Provider value={value}>
      {children}
    </BudgetContext.Provider>
  );
};
