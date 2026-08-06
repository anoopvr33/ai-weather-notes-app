"use client";

import { useEffect, useState } from "react";
import api from "@/services/baseUrl";
import { toast } from "sonner";

type User = {
  id: string;
  name: string;
  email: string;
};

export default function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/auth/me")
      .then((res) => setUser(res.data))
      .catch(() => toast.error("Failed to fetch user data"))
      .finally(() => setLoading(false));
  }, []);

  return { user, loading };
}
