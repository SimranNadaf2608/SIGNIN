require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const protectedRoutes = require("./routes/protectedRoutes");

const app = express();

/* ===== CORS MUST BE FIRST ===== */
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

/* ===== Routes ===== */
app.use("/api/auth", authRoutes);
app.use("/api/protected", protectedRoutes);

/* ===== Test route ===== */
app.get("/", (req, res) => {
  res.send("Backend running");
});

/* ===== MongoDB ===== */
(async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully ✅");
  } catch (err) {
    console.error(err.message);
  }
})();

/* ===== Server ===== */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
