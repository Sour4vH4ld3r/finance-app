import { useState } from 'react';
import { ClerkProvider, SignedIn, SignedOut, RedirectToSignIn, useUser } from '@clerk/clerk-react';
import { TrendingUp, TrendingDown, IndianRupee } from 'lucide-react';
import AppLayout from './components/layout/AppLayout';
import Header from './components/layout/Header';
import NavigationTabs from './components/layout/NavigationTabs';
import BottomNavigation from './components/layout/BottomNavigation';
import StatCard from './components/dashboard/StatCard';
import Card from './components/ui/Card';
import Toast from './components/ui/Toast';
import Modal from './components/ui/Modal';
import TransactionForm from './components/transactions/TransactionForm';
import TransactionList from './components/transactions/TransactionList';
import BudgetCard from './components/dashboard/BudgetCard';
import CategoryChart from './components/dashboard/CategoryChart';
import RecentTransactions from './components/dashboard/RecentTransactions';
import SpendingInsights from './components/dashboard/SpendingInsights';
import { TransactionProvider, useTransactions } from './context/TransactionContext';
import { BudgetProvider, useBudget } from './context/BudgetContext';
import { formatCurrency } from './utils/calculations';

// Import Clerk publishable key from environment
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error('Missing Clerk Publishable Key');
}

function AuthenticatedApp() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toast, setToast] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, transactionId: null });
  
  const {
    transactions,
    addTransaction,
    deleteTransaction,
    totalIncome,
    totalExpenses,
    balance
  } = useTransactions();

  const { budget, updateBudget } = useBudget();

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'add', label: 'Add Transaction' },
    { id: 'history', label: 'History' }
  ];

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleAddTransaction = (transaction) => {
    addTransaction(transaction);
    showToast('Transaction added successfully!');
    setActiveTab('dashboard');
  };

  const handleDeleteClick = (id) => {
    setDeleteModal({ isOpen: true, transactionId: id });
  };

  const handleDeleteConfirm = () => {
    deleteTransaction(deleteModal.transactionId);
    setDeleteModal({ isOpen: false, transactionId: null });
    showToast('Transaction deleted successfully!');
  };

  return (
    <AppLayout>
      <Header balance={balance} />
      
      {/* Desktop Navigation */}
      <NavigationTabs 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        tabs={tabs}
      />
      
      {/* Mobile Bottom Navigation */}
      <BottomNavigation 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        tabs={tabs}
      />

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              title="Total Income"
              value={formatCurrency(totalIncome)}
              icon={TrendingUp}
              iconColor="text-green-600"
            />
            <StatCard
              title="Total Expenses"
              value={formatCurrency(totalExpenses)}
              icon={TrendingDown}
              iconColor="text-red-600"
            />
            <StatCard
              title="Net Balance"
              value={formatCurrency(balance)}
              icon={IndianRupee}
              iconColor={balance >= 0 ? 'text-green-600' : 'text-red-600'}
            />
          </div>

          {/* Budget Management */}
          <BudgetCard
            budget={budget}
            onUpdateBudget={updateBudget}
            totalExpenses={totalExpenses}
          />

          {/* Financial Insights */}
          <SpendingInsights
            transactions={transactions}
            budget={budget}
            totalIncome={totalIncome}
            totalExpenses={totalExpenses}
          />

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Category Breakdown */}
            <CategoryChart transactions={transactions} />

            {/* Recent Transactions */}
            <RecentTransactions
              transactions={transactions}
              onViewAll={() => setActiveTab('history')}
            />
          </div>
        </div>
      )}

      {/* Add Transaction Tab */}
      {activeTab === 'add' && (
        <TransactionForm onSubmit={handleAddTransaction} />
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
        <TransactionList
          transactions={transactions}
          onDelete={handleDeleteClick}
          onAddClick={() => setActiveTab('add')}
        />
      )}

      {/* Toast Notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, transactionId: null })}
        onConfirm={handleDeleteConfirm}
        title="Delete Transaction"
        confirmText="Delete"
        confirmVariant="danger"
      >
        <p className="text-gray-600">
          Are you sure you want to delete this transaction? This action cannot be undone.
        </p>
      </Modal>
    </AppLayout>
  );
}

function AppContent() {
  return (
    <>
      {/* Show content only when user is signed in */}
      <SignedIn>
        <TransactionProvider>
          <BudgetProvider>
            <AuthenticatedApp />
          </BudgetProvider>
        </TransactionProvider>
      </SignedIn>
      
      {/* Redirect to sign-in when user is not authenticated */}
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  );
}

function App() {
  return (
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <AppContent />
    </ClerkProvider>
  );
}

export default App;
