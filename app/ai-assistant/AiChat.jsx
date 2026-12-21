"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bot, Send, TriangleAlert } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import Avatar from "@/components/Avatar";
import { Spinner, Stars } from "@/components/ui";
import { taka } from "@/lib/utils";

const STARTERS = ["I’ve had chest tightness when I climb stairs", "My child has a fever and a rash", "Persistent headaches and dizziness for a week", "Knee pain after running"];
const DISCLAIMER = "AI guidance does not replace professional medical advice.";

export default function AiChat() {
  const [msgs, setMsgs] = useState([{ role: "assistant", content: "Hi, I’m the CareSync assistant. Describe your symptoms or health question and I’ll suggest the right department and available specialists." }]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, busy]);

  const send = async (value) => {
    const content = (value ?? text).trim();
    if (!content || busy) return;
    const next = [...msgs, { role: "user", content }];
    setMsgs(next); setText(""); setBusy(true);
    try {
      const history = next.map((m) => ({ role: m.role, content: m.content }));
      const r = await api("/api/ai/chat", { method: "POST", body: { messages: history } });
      setMsgs([...next, { role: "assistant", content: r.reply, department: r.department, urgent: r.urgent, doctors: r.doctors }]);
    } catch (e) {
      toast.error(e.message);
      setMsgs(next.slice(0, -1)); setText(content);
    } finally { setBusy(false); }
  };

  return (
    <div className="container-x py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="flex items-center gap-3 text-3xl md:text-4xl"><span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-[var(--on-brand)]"><Bot size={22} /></span>AI Health Assistant</h1>
        <p className="mt-3 text-muted">Get initial triage guidance and find the right specialist. This is not a diagnosis.</p>
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-[var(--warn-bg)] p-3 text-sm text-[var(--warn-ink)]"><TriangleAlert size={16} className="mt-0.5 shrink-0" />{DISCLAIMER} In an emergency call 999.</div>

        <div className="card mt-6 flex h-[560px] flex-col">
          <div className="flex-1 space-y-4 overflow-y-auto p-5" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[88%] rounded-2xl px-4 py-3 text-[15px] ${m.role === "user" ? "bg-brand text-[var(--on-brand)]" : "bg-surface2"}`}>
                  {m.urgent && <p className="mb-2 flex items-center gap-2 font-bold text-[var(--danger)]"><TriangleAlert size={16} /> This may be urgent</p>}
                  <p className="whitespace-pre-wrap">{m.content}</p>
                  {m.department && <p className="mt-3"><span className="chip">Suggested department: {m.department}</span></p>}
                  {m.doctors?.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {m.doctors.map((d) => (
                        <Link key={d._id} href={`/doctors/${d._id}`} className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3 no-underline hover:border-brand">
                          <Avatar name={d.name} src={d.image} size={40} />
                          <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">{d.name}</span><span className="block text-xs text-muted">{d.city} · {taka(d.fee)}</span></span>
                          <Stars value={d.rating} />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {busy && <div className="flex items-center gap-2 text-sm text-muted"><Spinner size={14} /> Thinking…</div>}
            <div ref={end} />
          </div>
          {msgs.length === 1 && <div className="flex flex-wrap gap-2 px-5 pb-3">{STARTERS.map((s) => <button key={s} className="chip cursor-pointer" onClick={() => send(s)}>{s}</button>)}</div>}
          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2 border-t border-line p-3">
            <input className="field" value={text} onChange={(e) => setText(e.target.value)} placeholder="Describe your symptoms…" maxLength={1000} aria-label="Your message" />
            <button className="btn btn-primary" disabled={busy || !text.trim()} aria-label="Send message"><Send size={16} /></button>
          </form>
        </div>
        <p className="mt-3 text-center text-xs text-muted">{DISCLAIMER}</p>
      </div>
    </div>
  );
}
