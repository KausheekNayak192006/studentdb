const User = require("../models/User");

// CREATE
exports.createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET ALL + FILTER + PAGINATION
exports.getUsers = async (req, res) => {
  try {
    const { name, email, age, page = 1, limit = 5 } = req.query;

    let query = {};

    if (name) query.name = new RegExp(name, "i");
    if (email) query.email = email;
    if (age) query.age = Number(age);

    const users = await User.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    res.json(users);
  } catch (err) {
    res.status(500).json(err);
  }
};

// UPDATE
exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(user);
  } catch (err) {
    res.status(400).json(err);
  }
};

// DELETE
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json(err);
  }
};

// TEXT SEARCH
exports.searchBio = async (req, res) => {
  try {
    const { text } = req.query;
    const users = await User.find({ $text: { $search: text } });
    res.json(users);
  } catch (err) {
    res.status(500).json(err);
  }
};