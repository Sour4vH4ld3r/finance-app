const mongoose = require('mongoose');
require('dotenv').config();
const Transaction = require('./models/Transaction.cjs');
const Budget = require('./models/Budget.cjs');

// Sample data
const sampleUserId = 'demo_user_123';

const sampleTransactions = [
  // Income transactions
  {
    userId: sampleUserId,
    type: 'income',
    category: 'Salary',
    amount: 75000,
    description: 'Monthly salary - December',
    date: new Date('2025-01-01')
  },
  {
    userId: sampleUserId,
    type: 'income',
    category: 'Freelance',
    amount: 15000,
    description: 'Web development project',
    date: new Date('2025-01-03')
  },
  {
    userId: sampleUserId,
    type: 'income',
    category: 'Investment',
    amount: 5000,
    description: 'Stock dividends',
    date: new Date('2025-01-02')
  },
  
  // Expense transactions
  {
    userId: sampleUserId,
    type: 'expense',
    category: 'Food',
    amount: 2500,
    description: 'Groceries for the week',
    date: new Date('2025-01-04')
  },
  {
    userId: sampleUserId,
    type: 'expense',
    category: 'Transportation',
    amount: 1200,
    description: 'Fuel and maintenance',
    date: new Date('2025-01-03')
  },
  {
    userId: sampleUserId,
    type: 'expense',
    category: 'Utilities',
    amount: 3500,
    description: 'Electricity bill',
    date: new Date('2025-01-02')
  },
  {
    userId: sampleUserId,
    type: 'expense',
    category: 'Entertainment',
    amount: 1800,
    description: 'Movie and dinner',
    date: new Date('2025-01-05')
  },
  {
    userId: sampleUserId,
    type: 'expense',
    category: 'Healthcare',
    amount: 2000,
    description: 'Pharmacy and checkup',
    date: new Date('2025-01-03')
  },
  {
    userId: sampleUserId,
    type: 'expense',
    category: 'Shopping',
    amount: 5000,
    description: 'Clothing and accessories',
    date: new Date('2025-01-06')
  },
  {
    userId: sampleUserId,
    type: 'expense',
    category: 'Food',
    amount: 800,
    description: 'Restaurant lunch',
    date: new Date('2025-01-07')
  },
  {
    userId: sampleUserId,
    type: 'expense',
    category: 'Education',
    amount: 3000,
    description: 'Online course subscription',
    date: new Date('2025-01-05')
  },
  {
    userId: sampleUserId,
    type: 'expense',
    category: 'Other',
    amount: 1500,
    description: 'Miscellaneous expenses',
    date: new Date('2025-01-06')
  }
];

const sampleBudget = {
  userId: sampleUserId,
  amount: 50000,
  period: 'monthly'
};

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

// Seed function
const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...\n');

    // Clear existing data for demo user
    console.log('🗑️  Clearing existing demo data...');
    await Transaction.deleteMany({ userId: sampleUserId });
    await Budget.deleteMany({ userId: sampleUserId });
    console.log('✅ Existing data cleared\n');

    // Insert transactions
    console.log('📊 Inserting sample transactions...');
    const transactions = await Transaction.insertMany(sampleTransactions);
    console.log(`✅ Inserted ${transactions.length} transactions\n`);

    // Insert budget
    console.log('💰 Inserting sample budget...');
    const budget = await Budget.create(sampleBudget);
    console.log(`✅ Budget set to ₹${budget.amount}\n`);

    // Calculate statistics
    const incomeTransactions = transactions.filter(t => t.type === 'income');
    const expenseTransactions = transactions.filter(t => t.type === 'expense');
    const totalIncome = incomeTransactions.reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = expenseTransactions.reduce((sum, t) => sum + t.amount, 0);

    // Display summary
    console.log('📈 Seeding Summary:');
    console.log('─'.repeat(50));
    console.log(`Total Transactions: ${transactions.length}`);
    console.log(`  - Income: ${incomeTransactions.length} transactions (₹${totalIncome.toLocaleString('en-IN')})`);
    console.log(`  - Expenses: ${expenseTransactions.length} transactions (₹${totalExpenses.toLocaleString('en-IN')})`);
    console.log(`Net Balance: ₹${(totalIncome - totalExpenses).toLocaleString('en-IN')}`);
    console.log(`Monthly Budget: ₹${budget.amount.toLocaleString('en-IN')}`);
    console.log(`Budget Used: ${((totalExpenses / budget.amount) * 100).toFixed(1)}%`);
    console.log('─'.repeat(50));
    console.log('\n✅ Database seeding completed successfully!');
    console.log(`\n📝 Demo User ID: ${sampleUserId}`);
    console.log('💡 Use this user ID to test the API endpoints.\n');

  } catch (error) {
    console.error('❌ Seeding Error:', error.message);
    throw error;
  }
};

// Main execution
const main = async () => {
  try {
    await connectDB();
    await seedDatabase();
    process.exit(0);
  } catch (error) {
    console.error('❌ Fatal Error:', error);
    process.exit(1);
  }
};

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { seedDatabase, sampleUserId, sampleTransactions, sampleBudget };
