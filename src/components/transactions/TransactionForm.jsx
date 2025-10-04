import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { TRANSACTION_TYPES, getCategoriesByType } from '../../utils/constants';

const TransactionForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    type: TRANSACTION_TYPES.EXPENSE,
    category: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const transaction = {
      ...formData,
      amount: parseFloat(formData.amount)
    };

    onSubmit(transaction);

    // Reset form
    setFormData({
      type: TRANSACTION_TYPES.EXPENSE,
      category: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      description: ''
    });
    setErrors({});
  };

  const handleTypeChange = (e) => {
    setFormData({
      ...formData,
      type: e.target.value,
      category: '' // Reset category when type changes
    });
  };

  return (
    <Card>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Transaction</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Transaction Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Type <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-4">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                value={TRANSACTION_TYPES.EXPENSE}
                checked={formData.type === TRANSACTION_TYPES.EXPENSE}
                onChange={handleTypeChange}
                className="mr-2 w-4 h-4 text-indigo-600"
              />
              <span className="text-red-600 font-medium">Expense</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                value={TRANSACTION_TYPES.INCOME}
                checked={formData.type === TRANSACTION_TYPES.INCOME}
                onChange={handleTypeChange}
                className="mr-2 w-4 h-4 text-indigo-600"
              />
              <span className="text-green-600 font-medium">Income</span>
            </label>
          </div>
        </div>

        {/* Category */}
        <Select
          label="Category"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          options={getCategoriesByType(formData.type)}
          placeholder="Select a category"
          error={errors.category}
          required
        />

        {/* Amount */}
        <Input
          label="Amount"
          type="number"
          step="0.01"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          placeholder="0.00"
          error={errors.amount}
          required
        />

        {/* Date */}
        <Input
          label="Date"
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          error={errors.date}
          required
        />

        {/* Description */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description (Optional)
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Add a note..."
            rows="3"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          icon={Plus}
          fullWidth
        >
          Add Transaction
        </Button>
      </form>
    </Card>
  );
};

export default TransactionForm;
