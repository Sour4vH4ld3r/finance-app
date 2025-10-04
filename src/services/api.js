const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    console.error(`API Error [${response.status}]:`, error);
    throw new Error(error.message || `HTTP ${response.status}`);
  }
  return response.json();
};

// Log API URL for debugging
console.log('API URL configured:', API_URL);

// Transaction API
export const transactionAPI = {
  // Get all transactions for a user
  getAll: async (userId) => {
    try {
      const response = await fetch(`${API_URL}/transactions/${userId}`);
      const data = await handleResponse(response);
      return data.data || [];
    } catch (error) {
      console.error('Error fetching transactions:', error);
      throw error;
    }
  },

  // Get single transaction
  getOne: async (userId, transactionId) => {
    try {
      const response = await fetch(`${API_URL}/transactions/${userId}/${transactionId}`);
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error('Error fetching transaction:', error);
      throw error;
    }
  },

  // Create new transaction
  create: async (transactionData) => {
    try {
      const response = await fetch(`${API_URL}/transactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(transactionData),
      });
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error('Error creating transaction:', error);
      throw error;
    }
  },

  // Update transaction
  update: async (userId, transactionId, updates) => {
    try {
      const response = await fetch(`${API_URL}/transactions/${userId}/${transactionId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error('Error updating transaction:', error);
      throw error;
    }
  },

  // Delete transaction
  delete: async (userId, transactionId) => {
    try {
      const response = await fetch(`${API_URL}/transactions/${userId}/${transactionId}`, {
        method: 'DELETE',
      });
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error('Error deleting transaction:', error);
      throw error;
    }
  },

  // Get statistics
  getStats: async (userId) => {
    try {
      const response = await fetch(`${API_URL}/transactions/${userId}/stats`);
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error('Error fetching statistics:', error);
      throw error;
    }
  },
};

// Budget API
export const budgetAPI = {
  // Get budget for user
  get: async (userId) => {
    try {
      const response = await fetch(`${API_URL}/budget/${userId}`);
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error('Error fetching budget:', error);
      throw error;
    }
  },

  // Update budget
  update: async (userId, budgetData) => {
    try {
      const response = await fetch(`${API_URL}/budget/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(budgetData),
      });
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error('Error updating budget:', error);
      throw error;
    }
  },

  // Delete budget
  delete: async (userId) => {
    try {
      const response = await fetch(`${API_URL}/budget/${userId}`, {
        method: 'DELETE',
      });
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error('Error deleting budget:', error);
      throw error;
    }
  },
};

// Migration helper - migrate localStorage data to MongoDB
export const migrationAPI = {
  // Migrate transactions from localStorage
  migrateTransactions: async (userId, transactions) => {
    try {
      const promises = transactions.map(transaction =>
        transactionAPI.create({
          userId,
          type: transaction.type,
          category: transaction.category,
          amount: transaction.amount,
          description: transaction.description,
          date: transaction.date,
        })
      );
      const results = await Promise.allSettled(promises);
      const successful = results.filter(r => r.status === 'fulfilled').length;
      const failed = results.filter(r => r.status === 'rejected').length;
      return { successful, failed, total: transactions.length };
    } catch (error) {
      console.error('Error migrating transactions:', error);
      throw error;
    }
  },

  // Migrate budget from localStorage
  migrateBudget: async (userId, budgetAmount) => {
    try {
      return await budgetAPI.update(userId, {
        amount: budgetAmount,
        period: 'monthly',
      });
    } catch (error) {
      console.error('Error migrating budget:', error);
      throw error;
    }
  },
};

// User API
export const userAPI = {
  // Sync user data from Clerk
  sync: async (clerkUser) => {
    try {
      const response = await fetch(`${API_URL}/users/sync`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(clerkUser),
      });
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error('Error syncing user:', error);
      throw error;
    }
  },

  // Get user by Clerk ID
  get: async (clerkId) => {
    try {
      const response = await fetch(`${API_URL}/users/${clerkId}`);
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error('Error fetching user:', error);
      throw error;
    }
  },

  // Update user profile
  update: async (clerkId, updates) => {
    try {
      const response = await fetch(`${API_URL}/users/${clerkId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  },
};

export default {
  transaction: transactionAPI,
  budget: budgetAPI,
  migration: migrationAPI,
  user: userAPI,
};
