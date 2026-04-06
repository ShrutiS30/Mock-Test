const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

// ✅ FIX: correct .env path
require("dotenv").config({ path: __dirname + "/../server/.env" });

const Question = require("../server/models/Question");

// ✅ connect DB
mongoose.connect(process.env.MONGO_URI);

// ✅ FIX: correct file path
const filePath = path.join(__dirname, "../data/questions.json");

const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));

const importData = async () => {
  try {
    await Question.insertMany(data);
    console.log("✅ Data Imported Successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

importData();