require("dotenv").config();   // load .env

const app = require("./app");
const connectDB = require("./config/db");  // import db

connectDB();   // connect to MongoDB

app.listen(5000, () => {
  console.log("Server running on port 5000");
});