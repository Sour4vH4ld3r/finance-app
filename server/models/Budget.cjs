const mongoose = require('mongoose');

const budgetSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  period: {
    type: String,
    enum: ['monthly', 'weekly', 'yearly'],
    default: 'monthly'
  }
}, {
  timestamps: true
});

// Static method to get or create budget for user
budgetSchema.statics.getOrCreate = async function(userId) {
  let budget = await this.findOne({ userId });
  if (!budget) {
    budget = await this.create({ userId, amount: 0 });
  }
  return budget;
};

// Method to update budget amount
budgetSchema.methods.updateAmount = async function(newAmount) {
  this.amount = newAmount;
  return await this.save();
};

const Budget = mongoose.model('Budget', budgetSchema);

module.exports = Budget;
