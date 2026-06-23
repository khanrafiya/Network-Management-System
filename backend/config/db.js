const mongoose = require('mongoose');


const connectDB = async () => {
  try {
    let uri = process.env.MONGO_URI;
    
    // If no URI is set, fail fast (in-memory DB can crash on some envs)
    if (!uri) {
      console.log('No MONGO_URI found. In-memory MongoDB disabled for stability.');
      throw new Error('MONGO_URI is required to run backend');
    }


    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return uri;
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
