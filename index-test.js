const mongoose = require("mongoose");
const User = require("./models/User");
require("dotenv").config();

async function testIndexes() {
  await mongoose.connect(process.env.MONGO_URI);

  const result = await User.find({ name: "John" }).explain("executionStats");

  console.log("Keys Examined:", result.executionStats.totalKeysExamined);
  console.log("Docs Examined:", result.executionStats.totalDocsExamined);
  console.log("Execution Time:", result.executionStats.executionTimeMillis);

  process.exit();
}

testIndexes();