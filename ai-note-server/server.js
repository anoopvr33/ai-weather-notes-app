import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import noteRoutes from "./routes/notes.js";
import weatherRoutes from "./routes/weather.js";
import aiRoutes from "./routes/ai.js";
import db from "./config/db.js";
import cookieParser from "cookie-parser";

// const authRoutes = require("./routes/auth");

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

app.use(cookieParser());

async function connectDB(retries = 10) {
  while (retries > 0) {
    try {
      await db.query("SELECT 1");
      console.log("✅ Database connected");
      return;
    } catch (err) {
      retries--;

      console.log(`⏳ Waiting for MySQL... (${10 - retries}/10)`);

      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }

  console.error("❌ Could not connect to MySQL");
  process.exit(1);
}

await connectDB();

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
