const express = require('express');
const router = express.Router();
const User = require('../models/User.cjs');

// Get or create user from Clerk data
router.post('/sync', async (req, res) => {
  try {
    const clerkUser = req.body;
    
    if (!clerkUser || !clerkUser.id) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user data'
      });
    }

    const user = await User.createOrUpdateFromClerk(clerkUser);
    
    res.json({
      success: true,
      message: 'User synced successfully',
      data: user
    });
  } catch (error) {
    console.error('Error syncing user:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to sync user',
      error: error.message
    });
  }
});

// Get user by Clerk ID
router.get('/:clerkId', async (req, res) => {
  try {
    const { clerkId } = req.params;
    
    const user = await User.findOne({ clerkId });
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user',
      error: error.message
    });
  }
});

// Update user profile
router.put('/:clerkId', async (req, res) => {
  try {
    const { clerkId } = req.params;
    const updates = req.body;
    
    const user = await User.findOneAndUpdate(
      { clerkId },
      updates,
      { new: true, runValidators: true }
    );
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      message: 'User updated successfully',
      data: user
    });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update user',
      error: error.message
    });
  }
});

// Update last login time
router.post('/:clerkId/login', async (req, res) => {
  try {
    const { clerkId } = req.params;
    
    const user = await User.findOneAndUpdate(
      { clerkId },
      { lastLoginAt: new Date() },
      { new: true }
    );
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Error updating login time:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update login time',
      error: error.message
    });
  }
});

module.exports = router;
