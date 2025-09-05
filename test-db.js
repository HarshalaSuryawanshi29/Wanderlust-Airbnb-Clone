require("dotenv").config();
const mongoose = require("mongoose");

const MONGO_URI = process.env.ATLASDB_URL;  // ✅ correct variable name

console.log("Loaded MONGO_URI:", MONGO_URI);

async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Connection failed:", err.message);
    process.exit(1);
  }
}

connectDB();
