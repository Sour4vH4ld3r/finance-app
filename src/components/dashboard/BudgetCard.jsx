import React, { useState } from 'react';
import { IndianRupee, AlertTriangle, CheckCircle } from 'lucide-react';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { formatCurrency } from '../../utils/calculations';

const BudgetCard = ({ budget, onUpdateBudget, totalExpenses }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [budgetInput, setBudgetInput] = useState(budget || '');

  const handleSave = () => {
    onUpdateBudget(budgetInput);
    setIsEditing(false);
  };

  const budgetRemaining = budget - totalExpenses;
  const budgetUsedPercent = budget > 0 ? (totalExpenses / budget) * 100 : 0;

  const getStatusColor = () => {
    if (budgetUsedPercent >= 100) return 'bg-red-500';
    if (budgetUsedPercent >= 80) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getStatusIcon = () => {
    if (budgetUsedPercent >= 100) return AlertTriangle;
    if (budgetUsedPercent >= 80) return AlertTriangle;
    return CheckCircle;
  };

  const getStatusMessage = () => {
    if (budgetUsedPercent >= 100) return 'Budget exceeded!';
    if (budgetUsedPercent >= 80) return 'Approaching budget limit';
    return 'On track';
  };

  const StatusIcon = getStatusIcon();

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <IndianRupee className="w-6 h-6 text-indigo-600" />
          Monthly Budget
        </h2>
        {budget > 0 && !isEditing && (
          <StatusIcon className={`w-5 h-5 ${budgetUsedPercent >= 80 ? 'text-yellow-500' : 'text-green-500'} ${budgetUsedPercent >= 100 ? 'text-red-500' : ''}`} />
        )}
      </div>

      {isEditing || budget === 0 ? (
        <div className="space-y-4">
          <Input
            label="Set Your Monthly Budget"
            type="number"
            step="0.01"
            value={budgetInput}
            onChange={(e) => setBudgetInput(e.target.value)}
            placeholder="Enter amount"
          />
          <div className="flex gap-2">
            <Button onClick={handleSave} variant="primary" fullWidth>
              Save Budget
            </Button>
            {budget > 0 && (
              <Button onClick={() => setIsEditing(false)} variant="ghost">
                Cancel
              </Button>
            )}
          </div>
        </div>
      ) : (
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-2xl font-bold text-gray-800">
              {formatCurrency(budget)}
            </span>
            <button
              onClick={() => {
                setIsEditing(true);
                setBudgetInput(budget);
              }}
              className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
            >
              Edit
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Spent: {formatCurrency(totalExpenses)}</span>
              <span>Remaining: {formatCurrency(Math.max(0, budgetRemaining))}</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className={`h-4 rounded-full transition-all ${getStatusColor()}`}
                style={{ width: `${Math.min(budgetUsedPercent, 100)}%` }}
              />
            </div>

            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-500">
                {budgetUsedPercent.toFixed(1)}% used
              </p>
              <p className={`text-sm font-medium ${
                budgetUsedPercent >= 100 ? 'text-red-600' : 
                budgetUsedPercent >= 80 ? 'text-yellow-600' : 
                'text-green-600'
              }`}>
                {getStatusMessage()}
              </p>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

export default BudgetCard;
