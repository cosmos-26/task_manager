const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Connecting to DB...");
    await mongoose.connect("mongodb+srv://ipsa14pandey_db_user:nNJJ0TFPzaCeGBVZ@cluster0.zm8x9rm.mongodb.net/taskmanager?retryWrites=true&w=majority");
    console.log("MongoDB Connected");
  } catch (err) {
    console.error("DB ERROR:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;