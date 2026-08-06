/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { Cloud, Droplets, Search, Sun, Wind, Eye, Gauge } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import api from "../../../services/baseUrl";
import Image from "next/image";
import { useDebouce } from "@/components/debouce";
import useLocation from "@/components/currentLocation";
// import Navbar from "@/components/navbar";
import { toast } from "sonner";
import { CloudOff } from "lucide-react";
import WeatherSkeleton from "@/components/loading";

export default function WeatherPage() {
  type Weather = {
    name?: string;
    main?: {
      temp?: number;
      feels_like?: number;
      humidity?: number;
      pressure?: number;
    };
    weather?: { description: string; icon?: string }[];
    wind?: { speed?: number };
    visibility?: number;
  };

  type WeatherForecastItem = {
    dt_txt: string;
    weather: { description: string; icon: string }[];
    main: {
      temp: number;
      temp_max: number;
      temp_min: number;
    };
  };

  type WeatherForecast = {
    list?: WeatherForecastItem[];
  };

  const location = useLocation();

  const [weather, setWeather] = useState<Weather>({});
  const [weatherForecast, setWeatherForecast] = useState<WeatherForecast>({});
  const [advise, setAdvise] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [loading, setLoading] = useState(false);

  type CitySuggestion = {
    name: string;
    state?: string;
    country?: string;
  };

  const cities = useDebouce(search, 500) as CitySuggestion[];

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setSearch(e.target.value);
    setSelectedCity(e.target.value);
    // setDeSearch(e.target.value);
  };

  const getWeather = async () => {
    setLoading(true);
    if (!location.city && !selectedCity) return;
    await api
      .get(`/weather?city=${selectedCity || location.city}`)
      .then((res) => {
        setWeather(res.data);
        console.log("weather", res.data);
      })
      .catch((err) => {
        console.error("Error fetching weather:", err);
        toast.error("Unable to fetch weather data. Please try again later.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const getWeatherForcast = async () => {
    if (!location.city && !selectedCity) return;

    await api
      .get(`/weather/forecast?city=${selectedCity || location.city}`)
      .then((res) => {
        setWeatherForecast(res.data);
        console.log("weather forecast", res.data);
      })
      .catch((err) => {
        console.error("Error fetching weather forecast:", err);
        toast.error(
          "Unable to fetch weather forecast. Please try again later.",
        );
      });
  };

  type WeekDataItem = {
    day: string;
    weather: { description: string }[];
    main: {
      temp_max: number;
      temp_min: number;
    };
  };

  const weekData = useMemo<WeekDataItem[]>(() => {
    const list = weatherForecast?.list || [];

    return Object.values(
      list.reduce<Record<string, WeekDataItem>>((acc, item) => {
        const date = item.dt_txt.split(" ")[0];

        if (!acc[date]) {
          acc[date] = {
            day: new Date(item.dt_txt).toLocaleDateString("en-US", {
              weekday: "long",
            }),
            weather: item.weather,
            main: {
              temp_max: item.main.temp_max,
              temp_min: item.main.temp_min,
            },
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
        temperature: weather.main.temp,
        humidity: weather.main.humidity,
        condition: weather.weather?.slice(0, 1).map((i) => i.description),
      })
      .then((res) => {
        const items = res?.data?.result
          .split("*")
          .map((item: string) => item.trim())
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
    if (!weather?.weather || weather?.weather?.length === 0) return;

    getWeatherAdvise();
  }, [weather?.weather]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getWeather();
    getWeatherForcast();
    setSelectedCity(location.city);
  }, [location]);

  // if (loading) return <WeatherSkeleton></WeatherSkeleton>;

  return (
    <main className="min-h-screen  bg-black text-white">
      <div className="mx-auto max-w-7xl p-6 space-y-8">
        {/* <Navbar /> */}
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
                value={selectedCity}
                placeholder={!location.city ? "loading..." : "Search city..."}
                className="w-full rounded-xl border border-zinc-800 bg-blend-color py-3 pl-11 pr-4 outline-none focus:border-emerald-500"
              />
            </div>

            <button
              onClick={() => {
                getWeather();
                getWeatherForcast();
              }}
              className="rounded-xl bg-emerald-800 px-6 font-medium hover:bg-emerald-600"
            >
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
        {loading ? (
          <WeatherSkeleton></WeatherSkeleton>
        ) : (
          <section className="rounded-2xl bg-zinc-900 p-8">
            {weather?.name ? (
              <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
                <div>
                  <p className="text-slate-400">{weather.name}</p>

                  <h2 className="mt-2 text-7xl font-bold">
                    {weather?.main?.temp}°
                  </h2>

                  <p className="mt-2 text-lg capitalize text-slate-300">
                    {weather.weather?.[0]?.description}
                  </p>

                  <p className="text-slate-500">
                    Feels like {weather?.main?.feels_like}°
                  </p>
                </div>

                <div className="flex h-56 w-56 items-center justify-center">
                  <Image
                    src={`https://openweathermap.org/img/wn/${weather.weather?.[0]?.icon}@4x.png`}
                    alt={weather.weather?.[0]?.description || "Weather"}
                    width={180}
                    height={180}
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-1 text-center">
                <div className="mb-5 rounded-full bg-red-500/10 p-5">
                  <CloudOff size={70} className="text-red-400" />
                </div>
                <h2 className="text-2xl font-semibold text-white">
                  Unable to fetch weather
                </h2>
                <p className="mt-2 max-w-sm text-zinc-400">
                  Please check your internet connection or try again in a few
                  moments.
                </p>

                <button
                  onClick={getWeather}
                  className="mt-6 rounded-lg bg-green-500 px-5 py-2 font-medium text-black transition hover:bg-green-400"
                >
                  Retry
                </button>
              </div>
            )}
          </section>
        )}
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
        <section className="rounded-3xl border border-zinc-800 bg-blend-color p-6">
          <h3 className="mb-5 text-xl font-semibold">Hourly Forecast</h3>

          <div className="flex gap-4 overflow-x-auto">
            {weatherForecast?.list?.slice(0, 6).map((item, index) => (
              <div
                key={index}
                className="min-w-30 rounded-2xl bg-zinc-900 p-5 text-center"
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

          <section className="rounded-3xl border border-zinc-800 bg-blend-color p-6 lg:col-span-2">
            <h3 className="mb-5 text-xl font-semibold">5-Day Forecast</h3>

            <div className="space-y-4">
              {weekData?.length > 0 &&
                weekData.map((item) => (
                  <div
                    key={item.day}
                    className="flex items-center justify-between rounded-xl bg-zinc-900 p-4"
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

          <section className="rounded-3xl border border-emerald-500/30 bg-linear-to-b from-emerald-500/30 zinc-950  p-6">
            <h3 className="text-xl font-semibold">🤖 AI Weather Tips</h3>

            <ul className="mt-5 space-y-4 text-slate-300">
              {advise.length === 0
                ? "unable to fetch AI advice. Please try again later."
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
    <div className="rounded-2xl bg-blend-darken shadow shadow-zinc-600 p-6">
      <div className="mb-4 text-emerald-400">{icon}</div>

      <p className="text-slate-400">{title}</p>

      <h4 className="mt-2 text-3xl font-bold">{value}</h4>
    </div>
  );
}
