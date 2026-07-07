"use client";

import {
  Cloud,
  CloudRain,
  Droplets,
  Search,
  Sun,
  Wind,
  Eye,
  Gauge,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import api from "../../services/baseUrl";
import Image from "next/image";
import Navbar from "@/components/navbar/page";
import { useDebouce } from "@/components/debouce";
// import { useDebouce } from "@/components/debouce";
// import api from "../../services/baseUrl";

const hourly = [
  { time: "09 AM", temp: 28, icon: Sun },
  { time: "12 PM", temp: 30, icon: Sun },
  { time: "03 PM", temp: 29, icon: Cloud },
  { time: "06 PM", temp: 27, icon: CloudRain },
  { time: "09 PM", temp: 25, icon: Cloud },
];

const weekly = [
  { day: "Mon", high: 30, low: 24 },
  { day: "Tue", high: 29, low: 23 },
  { day: "Wed", high: 31, low: 24 },
  { day: "Thu", high: 30, low: 25 },
  { day: "Fri", high: 28, low: 23 },
];

export default function WeatherPage() {
  const [weather, setWeather] = useState({});
  const [weatherForecast, setWeatherForecast] = useState({});
  const [advise, setAdvise] = useState([]);
  const [search, setSearch] = useState("");
  const [desearch, setDeSearch] = useState("Irinjalakuda");
  const [selectedCity, setSelectedCity] = useState("");

  const getCityName = async () => {
    const res = await fetch("https://ipapi.co/json/");
    const data = await res.json();

    const city = data.city;
    setSelectedCity(city);
    console.log("recent city", city); // Kochi
  };

  const onChange = (e) => {
    setSearch(e.target.value);
    setDeSearch(e.target.value);
  };

  const cities = useDebouce(search, 500);

  const getWeather = async () => {
    await api.get(`/weather?city=${selectedCity}`).then((res) => {
      setWeather(res.data);
      console.log("weather", res.data);
    });
  };

  const getWeatherForcast = async () => {
    await api.get(`/weather/forecast?city=${selectedCity}`).then((res) => {
      setWeatherForecast(res.data);
      console.log("weather forecast", res.data);
    });
  };

  const weekData = useMemo(() => {
    const list = weatherForecast?.list || [];

    return Object.values(
      list.reduce((acc, item) => {
        const date = item.dt_txt.split(" ")[0];

        if (!acc[date]) {
          acc[date] = {
            ...item,
            date,
            day: new Date(item.dt_txt).toLocaleDateString("en-US", {
              weekday: "long",
            }),
          };
        }

        return acc;
      }, {}),
    );
  }, [weatherForecast?.list]);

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
        const items = res?.data?.result
          .split("*")
          .map((item) => item.trim())
          .filter(Boolean);

        setAdvise(items);
        const aiCount = Number(localStorage.getItem("aiCount") || 0);
        localStorage.setItem("aiCount", String(aiCount + 1));
      })
      .catch((err) => {
        console.error("ai error", err);
        setAdvise(["Unable to fetch AI advice. Please try again later."]);
      });
  };

  useEffect(() => {
    if (!selectedCity || selectedCity === null) return;

    getWeather();
    getWeatherForcast();
  }, [selectedCity]);

  useEffect(() => {
    if (!weather?.weather || weather?.weather?.length === 0) return;

    getWeatherAdvise();
  }, [weather?.weather]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getCityName();
  }, []);

  return (
    <main className="min-h-screen border bg-zinc-950 text-white">
      <div className="mx-auto max-w-7xl p-6 space-y-8">
        <Navbar />
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold">Weather</h1>
          <p className="text-slate-400 mt-1">Current weather and forecast</p>
        </div>

        {/* Search */}
        <div className="flex-col w-full gap-3">
          <div className="flex w-full gap-3">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                onChange={onChange}
                value={desearch}
                placeholder="Search city..."
                className="w-full rounded-xl border border-slate-800 bg-zinc-900 py-3 pl-11 pr-4 outline-none focus:border-emerald-500"
              />
            </div>

            <button className="rounded-xl bg-emerald-500 px-6 font-medium hover:bg-emerald-600">
              Search
            </button>
          </div>
          {cities?.length > 0 && (
            <ul className="mt-2 list-decimal text-slate-400 p-5 bg-gray-800">
              {cities.map((i, index) => {
                return (
                  <li
                    key={index}
                    onClick={() => {
                      setSelectedCity(i.name);
                      setSearch("");
                    }}
                    className="mr-2"
                  >
                    {i?.name}, {i?.state}, {i?.country}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Current Weather */}
        <section className="rounded-3xl border border-slate-800 bg-zinc-900 p-8">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div>
              <p className="text-slate-400">{weather?.name}</p>

              <h2 className="mt-2 text-7xl font-bold">
                {weather?.main?.temp}°
              </h2>

              <p className="mt-2 text-lg text-slate-300">
                {weather?.weather?.[0]?.description}
              </p>

              <p className="text-slate-500">
                Feels like {weather?.main?.feels_like}°
              </p>
            </div>
            {/* <Image
              src={`https://openweathermap.org/img/wn/${weather?.weather?.[0]?.icon}@2x.png`}
              alt={weather?.weather?.[0]?.description}
              width={250}
              height={250}
            /> */}
            <Sun size={140} className="text-yellow-400" />
          </div>
        </section>

        {/* Weather Stats */}
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Humidity"
            value={`${weather?.main?.humidity}%`}
            icon={<Droplets />}
          />

          <StatCard
            title="Wind"
            value={`${weather?.wind?.speed} km/h`}
            icon={<Wind />}
          />

          <StatCard
            title="Pressure"
            value={`${weather?.main?.pressure} hPa`}
            icon={<Gauge />}
          />

          <StatCard
            title="Visibility"
            value={`${weather?.visibility} km`}
            icon={<Eye />}
          />
        </section>

        {/* Hourly */}
        <section className="rounded-3xl border border-slate-800 bg-zinc-900 p-6">
          <h3 className="mb-5 text-xl font-semibold">Hourly Forecast</h3>

          <div className="flex gap-4 overflow-x-auto">
            {weatherForecast?.list?.slice(0, 6).map((item, index) => (
              <div
                key={index}
                className="min-w-[120px] rounded-2xl bg-slate-800 p-5 text-center"
              >
                {/* <item.icon className="mx-auto mb-3 text-yellow-400" size={34} /> */}
                <Image
                  src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                  alt={item.weather[0].description}
                  width={60}
                  height={60}
                />

                <p className="text-slate-400">
                  {new Date(item.dt_txt.replace(" ", "T")).toLocaleTimeString(
                    "en-IN",
                    {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    },
                  )}
                </p>
                <p className="mt-2 text-2xl font-bold">{item?.main?.temp}°</p>
              </div>
            ))}
          </div>
        </section>

        {/* Weekly + AI */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Weekly */}

          <section className="rounded-3xl border border-slate-800 bg-zinc-900 p-6 lg:col-span-2">
            <h3 className="mb-5 text-xl font-semibold">5-Day Forecast</h3>

            <div className="space-y-4">
              {weekData?.length > 0 &&
                weekData.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between rounded-xl bg-slate-800 p-4"
                  >
                    <div className="flex items-center gap-4">
                      <Cloud className="text-sky-400" />

                      <span className="font-medium">{item.day}</span>
                    </div>

                    <span>
                      {item.weather.slice(0, 1).map((i) => i.description)}
                    </span>

                    <span className="text-slate-300">
                      {item?.main?.temp_max}° / {item?.main?.temp_min}°
                    </span>
                  </div>
                ))}
            </div>
          </section>

          {/* AI */}

          <section className="rounded-3xl border border-emerald-500/30 bg-gradient-to-b from-emerald-500/10 bg-zinc-900 p-6">
            <h3 className="text-xl font-semibold">🤖 AI Weather Tips</h3>

            <ul className="mt-5 space-y-4 text-slate-300">
              {advise.length === 0
                ? "loading..."
                : advise.map((item, index) => <li key={index}>{item}</li>)}

              {/* {advise.split("*").map((item, index) =>
    item.trim() ? (
      <p key={index}>• {item.trim()}</p>
    ) : null
  )} */}
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-zinc-900 p-6">
      <div className="mb-4 text-emerald-400">{icon}</div>

      <p className="text-slate-400">{title}</p>

      <h4 className="mt-2 text-3xl font-bold">{value}</h4>
    </div>
  );
}
