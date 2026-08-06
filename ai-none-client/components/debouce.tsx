import api from "@/services/baseUrl";
import { useEffect, useState } from "react";

export const useDebouce = (value: string, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState<string>("");
  const [cities, setCities] = useState<unknown[]>([]);

  useEffect(() => {
    if (!debouncedValue.trim()) return;
    const fetchData = async () => {
      try {
        await api
          .get(`/weather/location?city=${debouncedValue}`)
          .then((res) => {
            console.log("weather location", res.data);
            setCities(res.data);

            console.log("my search city", res);
          });
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [debouncedValue]);

  useEffect(() => {
    if (value.trim() === "") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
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

  // const cities = citiess?.features?.map(
  //   (feature, ind) => feature.properties.city,
  // );

  console.log("debouncedValue", cities);

  return cities || [];
};

// export default debouce
