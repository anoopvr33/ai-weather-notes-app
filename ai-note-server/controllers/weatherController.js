import axios from "axios";

const API_KEY = process.env.WEATHER_API_KEY;

// Current Weather
export const getCurrentWeather = async (req, res) => {
  // console.log("location reached twioo");
  try {
    const city = req.query.city;

    if (!city) {
      return res.status(400).json({
        message: "City is required",
      });
    }
    // console.log("city",city)

    const { data } = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: city,
          appid: API_KEY,
          units: "metric",
        },
      },
    );

    // console.log("my weather",data)

    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: "Unable to fetch weather",
    });
  }
};

//get location

export const getLocation = async (req, res) => {
  // console.log("location reached");
  const city = req.query.city;

  const data = await axios.get(
    // `https://nominatim.openstreetmap.org/search?q=${city}&format=jsonv2&limit=5`,
    //  `https://photon.komoot.io/api/?q=${city}&limit=5`
    `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${API_KEY}`,
  );
  // console.log("location", data.data);
  res.json(data.data);
};

// 5-Day Forecast
export const getForecast = async (req, res) => {
  try {
    const city = req.query.city;

    if (!city) {
      return res.status(400).json({
        message: "City is required",
      });
    }

    const { data } = await axios.get(
      "https://api.openweathermap.org/data/2.5/forecast",
      {
        params: {
          q: city,
          appid: API_KEY,
          units: "metric",
        },
      },
    );

    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: "Unable to fetch forecast",
    });
  }
};
