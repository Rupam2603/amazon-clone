const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongod = null;

const connectDB = async () => {
  try {
    // Use in-memory MongoDB server (no installation needed)
    mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB In-Memory Server Connected: ${conn.connection.host}`);
    console.log(`Database URI: ${uri}`);
    
    return mongod;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  try {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    if (mongod) await mongod.stop();
  } catch (error) {
    console.error(error);
  }
};

module.exports = { connectDB, disconnectDB };
