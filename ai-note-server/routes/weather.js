import express from "express";

const router = express.Router();

import auth from "../middleware/auth.js";
import {
  getCurrentWeather,
  getForecast,
  getLocation,
} from "../controllers/weatherController.js";

// Protect all weather routes
// router.use(auth);

console.log("weather route reached");

// Current weather
router.get("/", getCurrentWeather);

router.get("/location", getLocation);

// 5-day forecast
router.get("/forecast", getForecast);

export default router;
