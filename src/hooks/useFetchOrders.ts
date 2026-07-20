import { useState, useEffect } from "react";
import { Order } from "@/types";

export function useFetchOrders(userId?: string) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const url = userId ? `/api/orders?userId=${userId}` : "/api/orders";
    fetch(url)
      .then((r) => r.json())
      .then(setOrders)
      .catch(() => setError("Failed to fetch orders"))
      .finally(() => setLoading(false));
  }, [userId]);

  return { orders, loading, error };
}
