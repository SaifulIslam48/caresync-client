"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "./api";


export function useApi(path, query, { skip = false } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(!skip);
  const [error, setError] = useState("");
  const key = JSON.stringify([path, query]);
  const alive = useRef(0);

  const load = useCallback(async () => {
    if (skip || !path) return;
    const id = ++alive.current;
    setLoading(true); setError("");
    try {
      const d = await api(path, { query });
      if (id === alive.current) setData(d);
    } catch (e) {
      if (id === alive.current) setError(e.message);
    } finally { if (id === alive.current) setLoading(false); }
    
  }, [key, skip]);

  useEffect(() => { load(); }, [load]);
  return { data, loading, error, reload: load, setData };
}
