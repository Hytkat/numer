const mongoose = require('mongoose');
const fs = require('fs');

// Read .env file manually
function loadEnv() {
  const envFile = fs.readFileSync('.env', 'utf8');
  const env = {};
  envFile.split('\n').forEach(line => {
    const [key, value] = line.split('=');
    if (key && value) {
      env[key.trim()] = value.trim();
    }
  });
  return env;
}

const env = loadEnv();

async function testConnection() {
  try {
    console.log('Testing MongoDB connection...');
    console.log('URI:', env.MONGODB_URI ? 'Found' : 'Missing');
    
    if (!env.MONGODB_URI) {
      console.error('❌ MONGODB_URI not found in .env file');
      return;
    }
    
    await mongoose.connect(env.MONGODB_URI);
    console.log('✅ MongoDB connected successfully!');
    
    // Test creating a collection
    const testCollection = mongoose.connection.collection('test');
    await testCollection.insertOne({ test: 'connection', timestamp: new Date() });
    console.log('✅ Database write test successful!');
    
    // Clean up
    await testCollection.deleteOne({ test: 'connection' });
    console.log('✅ Database cleanup successful!');
    
    await mongoose.disconnect();
    console.log('✅ Connection closed successfully!');
    
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    console.log('\n🔧 Troubleshooting tips:');
    console.log('1. Check your MONGODB_URI in .env file');
    console.log('2. Make sure your IP is whitelisted in Atlas');
    console.log('3. Verify username/password in connection string');
    console.log('4. Check if your Atlas cluster is running');
  }
}

testConnection(); 