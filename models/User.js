const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 3,
    index: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: /^\S+@\S+\.\S+$/,
  },
  age: {
    type: Number,
    min: 0,
    max: 120,
  },
  rollNo: {          // ← moved here, before hobbies
    type: String,
    unique: true,
    sparse: true,
  },
  hobbies: {
    type: [String],
    index: true
  },
  bio: {
    type: String,
  },
  createdAt: {       // ← createdAt is now the LAST field, no missing comma issue
    type: Date,
    default: Date.now,
  }
});

// Compound index
userSchema.index({ email: 1, age: 1 });
userSchema.index({ bio: "text" });

module.exports = mongoose.model("User", userSchema);