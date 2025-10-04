import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('finance_app_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('finance_app_user');
      }
    }
    setLoading(false);
  }, []);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('finance_app_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('finance_app_user');
    }
  }, [user]);

  const signup = (name, email, password) => {
    return new Promise((resolve, reject) => {
      // Check if user already exists
      const existingUsers = JSON.parse(localStorage.getItem('finance_app_users') || '[]');
      const userExists = existingUsers.find(u => u.email === email);
      
      if (userExists) {
        reject(new Error('User with this email already exists'));
        return;
      }

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        name,
        email,
        createdAt: new Date().toISOString()
      };

      // Store password separately (in real app, this would be hashed on backend)
      const userWithPassword = { ...newUser, password };
      existingUsers.push(userWithPassword);
      localStorage.setItem('finance_app_users', JSON.stringify(existingUsers));

      // Set current user (without password)
      setUser(newUser);
      resolve(newUser);
    });
  };

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      const existingUsers = JSON.parse(localStorage.getItem('finance_app_users') || '[]');
      const user = existingUsers.find(u => u.email === email && u.password === password);
      
      if (!user) {
        reject(new Error('Invalid email or password'));
        return;
      }

      // Remove password from user object
      const { password: _, ...userWithoutPassword } = user;
      setUser(userWithoutPassword);
      resolve(userWithoutPassword);
    });
  };

  const logout = () => {
    setUser(null);
    // Optionally clear all app data on logout
    // localStorage.removeItem('finance_app_transactions');
    // localStorage.removeItem('finance_app_budget');
  };

  const value = {
    user,
    loading,
    signup,
    login,
    logout,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
