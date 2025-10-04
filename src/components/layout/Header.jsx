import React from 'react';
import { Wallet } from 'lucide-react';
import Card from '../ui/Card';

const Header = ({ balance = 0 }) => {
  const isPositive = balance >= 0;
  
  return (
    <Card className="mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Wallet className="w-8 h-8 text-indigo-600" />
          <h1 className="text-3xl font-bold text-gray-800">Daily Finance Manager</h1>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Current Balance</p>
          <p className={`text-2xl font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            ${Math.abs(balance).toFixed(2)}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default Header;
