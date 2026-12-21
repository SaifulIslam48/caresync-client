"use client";
import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useAuth } from "./AuthProvider";


export default function GoogleButton({ onDone }) {
  const ref = useRef(null);
  const { signIn } = useAuth();
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  useEffect(() => {
    if (!clientId || !ref.current) return;
    const init = () => {
      if (!window.google?.accounts?.id || !ref.current) return;
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async ({ credential }) => {
          try {
            const d = await api("/api/auth/google", { method: "POST", body: { credential } });
            signIn(d.token, d.user);
            toast.success(`Welcome, ${d.user.name}`);
            onDone?.(d.user);
          } catch (e) { toast.error(e.message); }
        },
      });
      window.google.accounts.id.renderButton(ref.current, { theme: "outline", size: "large", shape: "pill", width: 320, text: "continue_with" });
    };
    if (window.google?.accounts?.id) return init();
    const s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client"; s.async = true; s.defer = true; s.onload = init;
    document.head.appendChild(s);
  }, [clientId]); 
  if (!clientId) return null;
  return (<><div className="my-5 flex items-center gap-3 text-xs text-muted"><hr className="flex-1 border-line" />or<hr className="flex-1 border-line" /></div><div ref={ref} className="flex justify-center" /></>);
}
