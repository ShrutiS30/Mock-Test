const OpenAI = require("openai");
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const express = require("express");
const cors = require("cors");
const Question = require("./models/Question"); // ✅ move here

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("API running");
});

// Test questions route
app.get("/api/questions", (req, res) => {
  res.json([
    {
      question: "What is the unit of force?",
      options: ["Newton", "Joule", "Pascal", "Watt"],
      answer: "Newton"
    }
  ]);
});

// 🎯 Quiz route (random questions)
app.get("/api/quiz", async (req, res) => {
  try {
    const questions = await Question.aggregate([
      { $sample: { size: 10 } }
    ]);

    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch questions" });
  }
});

const Test = require("./models/Test");

app.get("/api/test/:id", async (req, res) => {
  const test = await Test.findById(req.params.id).populate("questions");
  res.json(test);
});

module.exports = app;
