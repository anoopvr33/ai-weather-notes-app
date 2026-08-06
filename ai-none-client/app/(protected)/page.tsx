"use client";

import { useEffect, useRef } from "react";
import { useState } from "react";
import api from "@/services/baseUrl";
import DashboardCard from "@/components/card";
import useUser from "@/services/authAPI";
// import { myName } from "@/lib/auth";

export default function Home() {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const gradientRef = useRef<HTMLDivElement | null>(null);

  const { user: myuser, loading } = useUser();

  useEffect(() => {
    const onScroll = () => {
      const value = window.scrollY;
      if (imgRef.current) {
        const scale = 1 + value * 0.0001; // Adjust speed
        imgRef.current.style.transform = `scale(${scale})`;
      }
      if (gradientRef.current) {
        // Starts at 0.3 and fades to 0
        const opacity = Math.max(0, 0.0 + value * 0.003);

        gradientRef.current.style.opacity = opacity.toString();
      }
    };

    window.addEventListener("scroll", onScroll);
    onScroll(); // Set initial state
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [notes, setNotes] = useState<{ title: string; content: string; task: number }[]>([]);
  const [weather, setWeather] = useState({
    main: { temp: 0, humidity: 0 },
    weather: [{ description: "" }],
    name: "",
  });
  const [advise, setAdvise] = useState<string[]>([]);
  const [aiCount, setAiCount] = useState(0);

  const getAllNotes = async () => {
    try {
      await api.get("/notes").then((res) => {
        if (res.data) {
          console.log("notes", res.data);
          setNotes(res.data);
        } else setNotes([]);
      });
    } catch (error) {
      console.error("Error fetching notes:", error);
      setNotes([]);
    }
  };

  async function getWeather() {
    await api.get("/weather?city=Irinjalakuda").then((res) => {
      setWeather(res.data);
      console.log("weather", res.data);
    });
  }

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
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getAllNotes();
    getWeather();
  }, []);

  return (
    <div className="m-auto p-3 md:p-0 bg-black ">
      <div
        ref={gradientRef}
        className=" gradient h-screen w-full bg-gradient-to-b from-[#000000] opacity-0 to-[#000000]  fixed -z-1"
      ></div>

      <div className="min-h-screen bg-zinc-0  mx-auto  max-w-7xl  md:p-6 space-y-8 text-white">
        <div className=" float-right"></div>

        <div className="mb-10 p-10   rounded-2xl  border-zinc-700">
          <h1 className=" text-3xl">Hi, {myuser?.name}</h1>
          <p className="text-gray-400">
            Welcome to your dashboard. Here you can manage your notes and check
            the weather.
          </p>
        </div>
        <div className="max-w-full mx-auto p-0">
          {/* Top Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <DashboardCard
              title="Total Notes"
              description={`You have ${notes.reduce(
                (acc, note) => (note.task === 1 ? acc + 1 : acc),
                0,
              )} completed notes`}
              value={notes.reduce(
                (acc, note) => (note.task === 1 ? acc + 1 : acc),
                0,
              )}
              total={notes.length}
            />
            <DashboardCard
              total={100}
              title="Today's Weather"
              description={`Current temperature in ${weather?.name}`}
              value={weather?.main?.temp || 0}
              color="#3b82f6"
            />
            <DashboardCard
              title="AI Rewrites"
              description="Total AI rewrites performed"
              value={aiCount}
            />
          </div>
        </div>
        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Notes */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-5">Recent Notes</h2>

            <div className="space-y-4">
              {notes.length > 0 ?
                notes?.map((note, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-zinc-800 bg-blend-color p-5 hover:border-green-500 transition"
                  >
                    <h3 className="font-semibold text-lg">{note.title}</h3>

                    {note.task === 0 ? (
                      <p className=" text-amber-400">pending</p>
                    ) : (
                      <p className=" text-green-400">completed</p>
                    )}
                  </div>
                )):"No notes available"}
            </div>
          </div>

          {/* Weather */}
          <div className="rounded-xl border border-[#00326472]  bg-linear-to-b from-[#0032647f] to-zinc-950   p-6 h-fit sticky top-8">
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
                  {advise?.length === 0
                    ? "No advice available"
                    : advise?.map((item, index) => <li key={index}>{item}</li>)}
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
    </div>
  );
}
