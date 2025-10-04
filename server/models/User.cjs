const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  clerkId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  firstName: {
    type: String,
    default: ''
  },
  lastName: {
    type: String,
    default: ''
  },
  fullName: {
    type: String,
    default: ''
  },
  imageUrl: {
    type: String,
    default: ''
  },
  username: {
    type: String,
    default: ''
  },
  authProvider: {
    type: String,
    enum: ['email', 'google', 'github', 'facebook', 'other'],
    default: 'email'
  },
  lastLoginAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Virtual for full name if not set
userSchema.virtual('displayName').get(function() {
  if (this.fullName) return this.fullName;
  if (this.firstName && this.lastName) return `${this.firstName} ${this.lastName}`;
  if (this.firstName) return this.firstName;
  if (this.username) return this.username;
  return this.email.split('@')[0]; // Fallback to email username
});

// Static method to create or update user from Clerk data
userSchema.statics.createOrUpdateFromClerk = async function(clerkUser) {
  const userData = {
    clerkId: clerkUser.id,
    email: clerkUser.emailAddresses?.[0]?.emailAddress || clerkUser.primaryEmailAddress?.emailAddress || '',
    firstName: clerkUser.firstName || '',
    lastName: clerkUser.lastName || '',
    fullName: clerkUser.fullName || `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim(),
    imageUrl: clerkUser.imageUrl || clerkUser.profileImageUrl || '',
    username: clerkUser.username || '',
    lastLoginAt: new Date()
  };

  // Detect auth provider from email or external accounts
  if (clerkUser.externalAccounts && clerkUser.externalAccounts.length > 0) {
    const provider = clerkUser.externalAccounts[0].provider;
    userData.authProvider = provider || 'other';
  }

  // If no name provided, use email username
  if (!userData.fullName || userData.fullName.trim() === '') {
    userData.fullName = userData.email.split('@')[0];
  }

  const user = await this.findOneAndUpdate(
    { clerkId: clerkUser.id },
    userData,
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  return user;
};

// Ensure virtuals are included in JSON
userSchema.set('toJSON', { virtuals: true });
userSchema.set('toObject', { virtuals: true });

const User = mongoose.model('User', userSchema);

module.exports = User;
