const express = require('express');
const router = express.Router();
const Budget = require('../models/Budget.cjs');

// Get budget for a user
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const budget = await Budget.getOrCreate(userId);
    
    res.json({
      success: true,
      data: budget
    });
  } catch (error) {
    console.error('Error fetching budget:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch budget',
      error: error.message
    });
  }
});

// Update budget for a user
router.put('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { amount, period } = req.body;
    
    if (amount === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide budget amount'
      });
    }
    
    let budget = await Budget.findOne({ userId });
    
    if (!budget) {
      budget = await Budget.create({
        userId,
        amount: parseFloat(amount),
        period: period || 'monthly'
      });
    } else {
      budget.amount = parseFloat(amount);
      if (period) budget.period = period;
      await budget.save();
    }
    
    res.json({
      success: true,
      message: 'Budget updated successfully',
      data: budget
    });
  } catch (error) {
    console.error('Error updating budget:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update budget',
      error: error.message
    });
  }
});

// Delete budget
router.delete('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const budget = await Budget.findOneAndDelete({ userId });
    
    if (!budget) {
      return res.status(404).json({
        success: false,
        message: 'Budget not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Budget deleted successfully',
      data: budget
    });
  } catch (error) {
    console.error('Error deleting budget:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete budget',
      error: error.message
    });
  }
});

module.exports = router;
