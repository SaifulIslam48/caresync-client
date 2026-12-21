"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";

const SLIDES = [
  { title: "Care that fits your calendar.", text: "Find verified doctors, see guaranteed slots and book in minutes.", cta: ["Find specialists", "/doctors"], art: "calendar" },
  { title: "Not sure who to see? Ask first.", text: "Describe your symptoms and our AI assistant points you to the right department.", cta: ["Try the AI assistant", "/ai-assistant"], art: "chat" },
  { title: "Pay once. Walk in or log on.", text: "Secure Stripe payment confirms your slot instantly, in person or by video.", cta: ["See how it works", "/how-it-works"], art: "card" },
];

function Art({ type }) {
  const common = { width: "100%", height: "100%", viewBox: "0 0 300 220", role: "img" };
  if (type === "chat") return (
    <svg {...common} aria-label="Chat conversation illustration">
      <rect x="30" y="20" width="170" height="64" rx="16" fill="#f7f3e9" /><rect x="48" y="40" width="110" height="8" rx="4" fill="#a9c9b6" /><rect x="48" y="58" width="76" height="8" rx="4" fill="#cfe5d6" />
      <rect x="100" y="104" width="170" height="64" rx="16" fill="#2f7d5f" /><rect x="118" y="124" width="120" height="8" rx="4" fill="#cfe5d6" /><rect x="118" y="142" width="84" height="8" rx="4" fill="#9fcfb6" />
      <circle cx="250" cy="34" r="22" fill="#a8e6c5" /><path d="M250 24v20M240 34h20" stroke="#1d3a2e" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
  if (type === "card") return (
    <svg {...common} aria-label="Payment confirmed illustration">
      <rect x="40" y="40" width="220" height="130" rx="18" fill="#f7f3e9" /><rect x="40" y="68" width="220" height="26" fill="#a8e6c5" />
      <rect x="60" y="120" width="70" height="10" rx="5" fill="#cfe5d6" /><rect x="60" y="140" width="40" height="10" rx="5" fill="#cfe5d6" />
      <circle cx="232" cy="52" r="26" fill="#1f6b4f" /><path d="M220 52l9 9 16-18" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  return (
    <svg {...common} aria-label="Calendar with confirmed slot illustration">
      <rect x="30" y="34" width="240" height="160" rx="16" fill="#f7f3e9" /><rect x="30" y="34" width="240" height="40" rx="16" fill="#a8e6c5" /><rect x="30" y="60" width="240" height="14" fill="#a8e6c5" />
      {[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => (
        <circle key={`${r}${c}`} cx={64 + c * 43} cy={98 + r * 32} r="9" fill={r === 1 && c === 2 ? "#1f6b4f" : "#d6e3d8"} />
      )))}
      <path d="M143 129l5 5 9-11" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="262" cy="34" r="22" fill="#1f6b4f" /><path d="M262 24v20M252 34h20" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export default function Hero() {
  const [i, setI] = useState(0);
  const [q, setQ] = useState("");
  const router = useRouter();
  const go = (n) => setI((n + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((p) => (p + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, []);

  const submit = (e) => { e.preventDefault(); router.push(q.trim() ? `/doctors?q=${encodeURIComponent(q.trim())}` : "/doctors"); };
  const s = SLIDES[i];

  return (
    <section className="container-x pt-6">
      <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(120deg,#142a1d_0%,#1d5a43_100%)] text-[#f3efe2]">
        <div className="grid min-h-[380px] items-center gap-6 px-6 pb-24 pt-10 md:grid-cols-[1.15fr_1fr] md:px-14">
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <p className="eyebrow text-[#a8e6c5]">Specialist care, scheduled</p>
              <h1 className="mt-4 max-w-lg text-4xl md:text-5xl">{s.title}</h1>
              <p className="mt-4 max-w-md text-[17px] text-[#dbe7de]">{s.text}</p>
              <Link href={s.cta[1]} className="btn btn-light mt-7">{s.cta[0]}</Link>
            </motion.div>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div key={`a${i}`} className="mx-auto hidden h-[240px] w-full max-w-[340px] md:block" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <Art type={s.art} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="absolute bottom-7 left-6 flex gap-2 md:left-14" role="tablist" aria-label="Hero slides">
          {SLIDES.map((_, n) => (
            <button key={n} role="tab" aria-selected={n === i} aria-label={`Slide ${n + 1}`} onClick={() => setI(n)} className={`h-1.5 rounded-full transition-all ${n === i ? "w-8 bg-white" : "w-5 bg-white/40"}`} />
          ))}
        </div>
        <div className="absolute bottom-5 right-5 flex gap-2">
          <button className="icon-btn !border-0 !bg-white !text-[#14261c]" onClick={() => go(i - 1)} aria-label="Previous slide"><ChevronLeft size={18} /></button>
          <button className="icon-btn !border-0 !bg-white !text-[#14261c]" onClick={() => go(i + 1)} aria-label="Next slide"><ChevronRight size={18} /></button>
        </div>
      </div>

      <form onSubmit={submit} className="relative z-10 mx-auto -mt-8 flex max-w-2xl items-center gap-2 rounded-full border border-line bg-surface p-2 pl-5 shadow-lg" role="search">
        <Search size={18} className="shrink-0 text-muted" aria-hidden="true" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Specialty, condition or city" aria-label="Search specialists by specialty, condition or city" className="min-w-0 flex-1 bg-transparent py-2 text-[15px] outline-none placeholder:text-muted" />
        <button className="btn btn-primary">Search</button>
      </form>
      <p className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-muted">
        Popular:
        {["Cardiology", "Dermatology", "Pediatrics"].map((d) => <Link key={d} href={`/doctors?department=${d}`} className="chip no-underline">{d}</Link>)}
      </p>
    </section>
  );
}
