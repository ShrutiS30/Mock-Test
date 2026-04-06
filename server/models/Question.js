const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  subject: String,     // History, Geo, etc
  topic: String,       // optional (like Polity, Climate)
  year: Number,        // 2022, 2023
  exam: String,        // CUET / Mock

  question: String,
  options: [String],
  answer: String,

  explanation: String  // optional (VERY useful later)
});

module.exports = mongoose.model("Question", questionSchema);