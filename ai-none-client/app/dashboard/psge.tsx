"use client";

import Navbar from "@/components/navbar/page";

import Cardss from "@/components/card/page";
import { useEffect, useState } from "react";
import api from "@/services/baseUrl";

const DashboardPage = () => {
  const [notes, setNotes] = useState([{ title: "", content: "" }]);
  const [weather, setWeather] = useState({
    main: { temp: 0, humidity: 0 },
    weather: [{ description: "" }],
    name: "",
  });
  const [advise, setAdvise] = useState<string[]>([]);
  const [aiCount, setAiCount] = useState(0);

  const getAllNotes = async () => {
    await api.get("/notes").then((res) => setNotes(res.data));
  };

  const getWeather = async () => {
    await api.get("/weather?city=Irinjalakuda").then((res) => {
      setWeather(res.data);
      console.log("weather", res.data);
    });
  };

  const getWeatherAdvise = async () => {
    if (!weather?.main?.temp) return;

    await api
      .post("/ai/weather-advice", {
        temperature: weather?.main?.temp,
        humidity: weather?.main?.temp,
        condition: weather?.weather
          ?.slice(0, 1)
          .map((i, index) => i.description),
      })
      .then((res) => {
        const resultStr = res.data.result as string;
        const items = resultStr
          .split("*")
          .map((item: string) => item.trim())
          .filter(Boolean);

        setAdvise(items);
      });
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAiCount(Number(localStorage.getItem("aiCount")) || 0);
  }, []);

  useEffect(() => {
    getAllNotes();
    getWeather();
  }, []);

  // useEffect(() => {
  //   getWeatherAdvise();
  // }, [weather?.weather]);

  return (
    <div className="min-h-screen bg-zinc-950  mx-auto max-w-7xl md:p-6 space-y-8 text-white">
      <Navbar />
      <div className="mb-10 p-10 bg-linear-to-br from-zinc-900 via-zinc-800 to-black rounded-xl border border-zinc-700">
        <h1>Hi Anoop V R</h1>
        <p className="text-gray-400">
          Welcome to your dashboard. Here you can manage your notes and check
          the weather.
        </p>
      </div>

      <div className="max-w-full mx-auto p-0">
        {/* Top Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Cardss title="Total Notes">25</Cardss>
          <Cardss title="Today's Weather">27°C</Cardss>
          <Cardss title="AI Rewrites">{aiCount}</Cardss>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Notes */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-semibold mb-5">Recent Notes</h2>

          <div className="space-y-4">
            {notes.map((note, index) => (
              <div
                key={index}
                className="rounded-xl border border-zinc-700 bg-zinc-900 p-5 hover:border-green-500 transition"
              >
                <h3 className="font-semibold text-lg">{note.title}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Weather */}
        <div className="rounded-xl bg-zinc-900 border border-zinc-700 p-6 h-fit sticky top-8">
          <h2 className="text-xl font-semibold mb-5">🌤 Weather Summary</h2>

          <div className="space-y-3">
            <p>
              <span className="text-gray-400">Location</span>
              <br />
              {weather.name}
            </p>

            <p>
              <span className="text-gray-400">Temperature</span>
              <br />
              {weather?.main?.temp}°C
            </p>

            <p>
              <span className="text-gray-400">Humidity</span>
              <br />
              {weather?.main?.humidity}%
            </p>

            <p>
              <span className="text-gray-400">Condition</span>
              <br />
              {weather?.weather?.[0]?.description}
            </p>

            <div>
              <span className="text-gray-400">Advice</span>

              <ul className="list-disc pl-5 mt-2 space-y-2">
                {advise.length === 0
                  ? "No advice available"
                  : advise.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </div>

            <button
              className="mt-5 w-full rounded-lg bg-green-600 py-2 hover:bg-green-500"
              onClick={getWeatherAdvise}
            >
              Get Weather Advice
            </button>
            <button className="mt-0 w-full rounded-lg bg-green-600 py-2 hover:bg-green-500">
              View Full Weather
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
