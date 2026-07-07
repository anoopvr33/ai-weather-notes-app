import express from "express";
import auth from "../middleware/auth.js";
import {
  summarize,
  improve,
  generateTitle,
  weatherAdvice,
} from "../controllers/aiController.js";

const router = express.Router();

router.use(auth);

// Note AI
router.post("/summarize", summarize);

router.post("/improve", improve);

router.post("/title", generateTitle);

// Weather AI
router.post("/weather-advice", weatherAdvice);

export default router;
