require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const Answer = require("./Answer");

const app = express();
app.use(cors());
app.use(express.json());

// connect to db
connectDB();
console.log("MONGO_URL =", process.env.MONGO_URL);

// API to save answer
app.post("/api/answer", async (req, res) => {
  try {
    const { question, selectedOption } = req.body;

    const saved = await Answer.create({
      question,
      selectedOption
    });

    res.json({ success: true, data: saved });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// test route
app.get("/", (req, res) => {
  res.send("Backend running!");
});

app.listen(3001, () => console.log("🚀 Server running on 3001"));
