"use client";
import { useState } from "react";
import { initials } from "@/lib/utils";

export default function Avatar({ name, src, size = 40, rounded = "full" }) {
  const [bad, setBad] = useState(false);
  const style = { width: size, height: size, fontSize: Math.max(11, size * 0.36), borderRadius: rounded === "full" ? 999 : 14 };
  if (src && !bad) {
    
    return <img src={src} alt={name || "Profile photo"} style={style} className="shrink-0 bg-mint object-cover" onError={() => setBad(true)} />;
  }
  return <span style={style} className="inline-flex shrink-0 items-center justify-center bg-mint font-bold text-[var(--mint-ink)]" aria-label={name}>{initials(name)}</span>;
}
