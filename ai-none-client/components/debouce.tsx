import api from "@/services/baseUrl";
import React, { useEffect, useMemo, useState } from "react";

export const useDebouce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState("");
  const [cities, setCities] = useState(null);

  useEffect(() => {
    if (!debouncedValue.trim()) return;
    const fetchData = async () => {
      try {
        await api
          .get(`/weather/location?city=${debouncedValue}`)
          .then((res) => {
            console.log("weather location", res.data);
            setCities(res.data);
          });
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [debouncedValue]);

  useEffect(() => {

    if(value.trim() === "") {
      setCities([]);
      return;
    }

    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  console.log("debouncedValue", cities);

  return cities || [];
};

// export default debouce
