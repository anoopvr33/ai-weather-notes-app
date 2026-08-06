"use client";

import { useEffect, useState } from "react";

type LocationState = {
  city: string;
  state: string;
  country: string;
  latitude: number | null;
  longitude: number | null;
  loading: boolean;
  error: string;
};

const useLocation = () => {
  const [location, setLocation] = useState<LocationState>({
    city: "",
    state: "",
    country: "",
    latitude: null,
    longitude: null,
    loading: true,
    error: "",
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocation((prev) => ({
        ...prev,
        loading: false,
        error: "Geolocation is not supported.",
      }));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const { latitude, longitude } = coords;

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
          );

          const data = await res.json();

          setLocation({
            city:
              data.address.city ||
              data.address.town ||
              data.address.village ||
              "",
            state: data.address.state || "",
            country: data.address.country || "",
            latitude,
            longitude,
            loading: false,
            error: "",
          });
        } catch {
          setLocation((prev) => ({
            ...prev,
            loading: false,
            error: "Failed to fetch location.",
          }));
        }
      },
      (err) => {
        setLocation((prev) => ({
          ...prev,
          loading: false,
          error: err.message,
        }));
      },
    );
  }, []);

  console.log("location loggg", location);

  return location;
};

export default useLocation;
