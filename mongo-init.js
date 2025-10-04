// MongoDB Initialization Script for Finance Manager

db = db.getSiblingDB('finance_manager');

print('Initializing finance_manager database...');

// Create application user
db.createUser({
  user: 'financeuser',
  pwd: 'financeuser123',  // Change this in production
  roles: [
    {
      role: 'readWrite',
      db: 'finance_manager'
    }
  ]
});

print('Created application user: financeuser');

// Create collections with validators
db.createCollection('transactions', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['userId', 'type', 'category', 'amount', 'description', 'date'],
      properties: {
        userId: {
          bsonType: 'string',
          description: 'User ID from Clerk - required'
        },
        type: {
          enum: ['income', 'expense'],
          description: 'Transaction type - required'
        },
        category: {
          bsonType: 'string',
          description: 'Transaction category - required'
        },
        amount: {
          bsonType: ['double', 'int'],
          minimum: 0,
          description: 'Transaction amount - required and must be >= 0'
        },
        description: {
          bsonType: 'string',
          description: 'Transaction description - required'
        },
        date: {
          bsonType: 'date',
          description: 'Transaction date - required'
        }
      }
    }
  }
});

print('Created transactions collection with validation');

db.createCollection('budgets', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['userId', 'category', 'limit'],
      properties: {
        userId: {
          bsonType: 'string',
          description: 'User ID from Clerk - required'
        },
        category: {
          bsonType: 'string',
          description: 'Budget category - required'
        },
        limit: {
          bsonType: ['double', 'int'],
          minimum: 0,
          description: 'Budget limit - required and must be >= 0'
        },
        spent: {
          bsonType: ['double', 'int'],
          minimum: 0,
          description: 'Amount spent'
        },
        period: {
          enum: ['monthly', 'weekly', 'yearly'],
          description: 'Budget period'
        }
      }
    }
  }
});

print('Created budgets collection with validation');

db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['clerkId', 'email'],
      properties: {
        clerkId: {
          bsonType: 'string',
          description: 'Clerk user ID - required and unique'
        },
        email: {
          bsonType: 'string',
          pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
          description: 'User email - required'
        },
        firstName: {
          bsonType: 'string',
          description: 'User first name'
        },
        lastName: {
          bsonType: 'string',
          description: 'User last name'
        }
      }
    }
  }
});

print('Created users collection with validation');

// Create indexes for better performance
db.transactions.createIndex({ userId: 1, date: -1 }, { name: 'user_date_idx' });
db.transactions.createIndex({ userId: 1, type: 1 }, { name: 'user_type_idx' });
db.transactions.createIndex({ userId: 1, category: 1 }, { name: 'user_category_idx' });

print('Created transaction indexes');

db.budgets.createIndex({ userId: 1, category: 1 }, { name: 'user_category_idx', unique: true });
db.budgets.createIndex({ userId: 1 }, { name: 'user_idx' });

print('Created budget indexes');

db.users.createIndex({ clerkId: 1 }, { name: 'clerk_id_idx', unique: true });
db.users.createIndex({ email: 1 }, { name: 'email_idx' });

print('Created user indexes');

print('Database initialization completed successfully!');
print('Collections created: transactions, budgets, users');
print('Indexes created for optimal query performance');
