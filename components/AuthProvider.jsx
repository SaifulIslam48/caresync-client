"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { api, getToken, setToken } from "@/lib/api";

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!getToken()) { setUser(null); setProfile(null); setLoading(false); return; }
    try {
      const d = await api("/api/auth/me");
      setUser(d.user); setProfile(d.profile || null);
    } catch (e) {
      if (e.status === 401 || e.status === 403) { setToken(null); setUser(null); setProfile(null); }
    } finally { setLoading(false); }
  }, []);

  
  useEffect(() => { refresh(); }, [refresh]);

  const signIn = (token, u) => { setToken(token); setUser(u); setLoading(false); refresh(); };
  const signOut = async () => {
    try { await api("/api/auth/logout", { method: "POST" }); } catch {}
    setToken(null); setUser(null); setProfile(null);
    toast.success("You have been logged out");
  };

  return <Ctx.Provider value={{ user, profile, loading, signIn, signOut, refresh }}>{children}</Ctx.Provider>;
}
