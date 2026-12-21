"use client";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useAuth } from "./AuthProvider";

export default function GoogleButton({ onDone }) {
  const ref = useRef(null);
  const { signIn } = useAuth();
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!clientId || !ref.current) return;
    let timer;
    const init = () => {
      if (!window.google?.accounts?.id || !ref.current) { setFailed(true); return; }
      clearTimeout(timer);
      try {
        window.google.accounts.id.initialize({
          client_id: clientId,
          ux_mode: "redirect",
          login_uri: `${window.location.origin}/auth/google-callback`,
          callback: async ({ credential }) => {
            try {
              const d = await api("/api/auth/google", { method: "POST", body: { credential } });
              signIn(d.token, d.user);
              toast.success(`Welcome, ${d.user.name}`);
              onDone?.(d.user);
            } catch (e) { toast.error(e.message); }
          },
        });
        window.google.accounts.id.renderButton(ref.current, { theme: "outline", size: "medium", shape: "pill", width: 320, text: "continue_with" });
      } catch { setFailed(true); }
    };
    timer = setTimeout(() => { if (!window.google?.accounts?.id) setFailed(true); }, 8000);
    if (window.google?.accounts?.id) { init(); return () => clearTimeout(timer); }
    const s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client"; s.async = true; s.defer = true;
    s.onload = init; s.onerror = () => setFailed(true);
    document.head.appendChild(s);
    return () => clearTimeout(timer);
  }, [clientId]);

  return (
    <div className="mt-6">
      <div className="flex items-center gap-3 text-xs text-muted"><hr className="flex-1 border-line" /><span>or continue with Google</span><hr className="flex-1 border-line" /></div>
      {clientId && !failed ? (
        <div ref={ref} className="mt-4 flex justify-center" />
      ) : (
        <button
          type="button"
          className="btn btn-ghost mt-4 w-full"
          onClick={() => toast.error(clientId ? "Google sign-in could not be loaded. Check your connection or third-party cookies, then retry." : "Google sign-in is not configured (missing NEXT_PUBLIC_GOOGLE_CLIENT_ID)")}
        >
          Continue with Google
        </button>
      )}
    </div>
  );
}
