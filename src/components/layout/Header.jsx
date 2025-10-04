import React from 'react';
import { UserButton, useUser, SignInButton } from '@clerk/clerk-react';
import { Wallet } from 'lucide-react';
import Card from '../ui/Card';
import { formatCurrency } from '../../utils/calculations';

const Header = ({ balance = 0 }) => {
  const { user, isSignedIn } = useUser();
  const isPositive = balance >= 0;
  
  return (
    <Card className="mb-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Wallet className="w-8 h-8 text-indigo-600" />
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Daily Finance Manager</h1>
            {isSignedIn && user && (
              <p className="text-sm text-gray-500 mt-1">
                Welcome back, {user.fullName || user.firstName || user.username || user.emailAddresses?.[0]?.emailAddress?.split('@')[0] || 'User'}!
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="text-right flex-1 md:flex-initial">
            <p className="text-sm text-gray-500">Current Balance</p>
            <p className={`text-xl md:text-2xl font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(balance)}
            </p>
          </div>
          {isSignedIn ? (
            <div className="flex items-center">
              <UserButton 
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    avatarBox: "w-10 h-10",
                    userButtonPopoverCard: "shadow-lg"
                  }
                }}
              />
            </div>
          ) : (
            <SignInButton mode="modal">
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                Sign In
              </button>
            </SignInButton>
          )}
        </div>
      </div>
    </Card>
  );
};

export default Header;
