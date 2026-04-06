const mongoose = require("mongoose");

const testSchema = new mongoose.Schema({
  title: String,
  subject: String,
  duration: Number, // minutes

  questions: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Question"
    }
  ]
});

module.exports = mongoose.model("Test", testSchema);