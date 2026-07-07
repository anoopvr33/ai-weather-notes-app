import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import noteRoutes from "./routes/notes.js";
import weatherRoutes from "./routes/weather.js";
import aiRoutes from "./routes/ai.js";
import db from "./config/db.js";


// const authRoutes = require("./routes/auth");

const app = express();

app.use(cors());
app.use(express.json());

async function connectDB() {
  try {
    await db.query("SELECT 1");

    console.log("✅ Database connected");
  } catch (err) {
    console.error("❌ Database connection failed", err);

    process.exit(1);
  }
}

connectDB();

// app.use(routes);

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/ai", aiRoutes);




app.use((req, res) => {
  console.log(`❌ Route not found: ${req.method} ${req.originalUrl}`);

  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});
app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT}`);
});
