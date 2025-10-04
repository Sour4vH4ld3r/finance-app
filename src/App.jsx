import { useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import AppLayout from './components/layout/AppLayout';
import Header from './components/layout/Header';
import NavigationTabs from './components/layout/NavigationTabs';
import StatCard from './components/dashboard/StatCard';
import Card from './components/ui/Card';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Sample data
  const balance = 2450.75;
  const totalIncome = 5000;
  const totalExpenses = 2549.25;

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'add', label: 'Add Transaction' },
    { id: 'history', label: 'History' }
  ];

  return (
    <AppLayout>
      <Header balance={balance} />
      
      <NavigationTabs 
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
              value={`$${totalIncome.toFixed(2)}`}
              icon={TrendingUp}
              iconColor="text-green-600"
            />
            <StatCard
              title="Total Expenses"
              value={`$${totalExpenses.toFixed(2)}`}
              icon={TrendingDown}
              iconColor="text-red-600"
            />
            <StatCard
              title="Net Balance"
              value={`$${balance.toFixed(2)}`}
              icon={DollarSign}
              iconColor={balance >= 0 ? 'text-green-600' : 'text-red-600'}
            />
          </div>

          {/* Welcome Message */}
          <Card>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Welcome to Daily Finance Manager! 🎉</h2>
            <p className="text-gray-600 mb-4">
              Your financial management system is ready. Here's what you can do:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600">
              <li>Track your income and expenses</li>
              <li>Set and monitor budgets</li>
              <li>Analyze spending by category</li>
              <li>View transaction history</li>
            </ul>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Next Steps:</strong> Complete your Supabase setup in the .env.local file to enable data persistence and full functionality.
              </p>
            </div>
          </Card>
        </div>
      )}

      {/* Add Transaction Tab */}
      {activeTab === 'add' && (
        <Card>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Transaction</h2>
          <p className="text-gray-600">
            Transaction form will be implemented in Phase 3.
          </p>
        </Card>
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
        <Card>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Transaction History</h2>
          <p className="text-gray-600">
            Transaction history will be implemented in Phase 3.
          </p>
        </Card>
      )}
    </AppLayout>
  );
}

export default App;
