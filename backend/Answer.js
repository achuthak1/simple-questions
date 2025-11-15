const mongoose = require("mongoose");

const AnswerSchema = new mongoose.Schema({
  question: String,
  selectedOption: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Answer", AnswerSchema);
