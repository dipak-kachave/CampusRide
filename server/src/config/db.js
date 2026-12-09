const mongoose = require("mongoose");
const seedDefaults = require("./seedDefaults");

const connectDB = async () => {
  const uri =
    process.env.MONGODB_URI ||
    process.env.MONGO_URI ||
    "mongodb://127.0.0.1:27017/campusride";
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
    await seedDefaults();
  } catch (error) {
    console.error(`[Database] MongoDB Connection Error: ${error.message}`);
    console.log("[Database] Please check your MONGODB_URI in server/.env file.");
  }
};

module.exports = connectDB;
