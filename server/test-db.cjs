const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const testConnection = async () => {
  try {
    console.log('🔌 Connecting to MongoDB...');
    console.log('URI:', process.env.MONGODB_URI ? 'Set ✓' : 'Not Set ✗');
    
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    
    console.log('✅ Connected to MongoDB');
    
    // Get database info
    const db = mongoose.connection.db;
    const dbName = db.databaseName;
    console.log(`📊 Database: ${dbName}`);
    
    // List all collections
    const collections = await db.listCollections().toArray();
    console.log('\n📁 Collections:');
    collections.forEach(col => {
      console.log(`  - ${col.name}`);
    });
    
    // Check transactions collection
    if (collections.find(c => c.name === 'transactions')) {
      const Transaction = mongoose.model('Transaction', new mongoose.Schema({}, { strict: false }));
      const count = await Transaction.countDocuments();
      console.log(`\n💰 Transactions collection: ${count} documents`);
      
      if (count > 0) {
        const sample = await Transaction.find().limit(3).lean();
        console.log('\n📄 Sample transactions:');
        sample.forEach(t => {
          console.log(`  - ${t.description}: $${t.amount} (${t.type})`);
        });
      }
    } else {
      console.log('\n⚠️  Transactions collection does not exist yet');
    }
    
    await mongoose.connection.close();
    console.log('\n🔌 Connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

testConnection();
