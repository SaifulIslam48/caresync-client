"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { BadgeCheck, Building2, CalendarX, Clock, MapPin, ShieldCheck, Video } from "lucide-react";
import { toast } from "sonner";
import Avatar from "@/components/Avatar";
import { ErrorBox, Skeleton, Spinner, Stars } from "@/components/ui";
import { useAuth } from "@/components/AuthProvider";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { fmtDate, fmtTime, taka } from "@/lib/utils";

export default function DoctorDetail({ id }) {
  const { user } = useAuth();
  const router = useRouter();
  const { data, loading, error, reload } = useApi(`/api/doctors/${id}`);
  const [slotId, setSlotId] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [busy, setBusy] = useState(false);

  const byDate = useMemo(() => {
    const m = new Map();
    (data?.slots || []).forEach((s) => m.set(s.date, [...(m.get(s.date) || []), s]));
    return [...m.entries()];
  }, [data]);
  const slot = data?.slots?.find((s) => s._id === slotId);

  if (loading) return <div className="container-x space-y-4 py-12"><Skeleton className="h-48" /><Skeleton className="h-72" /></div>;
  if (error) return <div className="container-x py-12"><ErrorBox message={error === "Doctor not found" ? "This specialist is not available for booking." : error} onRetry={reload} /></div>;
  const d = data.doctor;

  const book = async () => {
    if (!user) { toast.info("Log in to book a consultation"); return router.push(`/login?next=/doctors/${id}`); }
    if (user.role !== "user") return toast.error("Only patient accounts can book appointments");
    if (!slot) return toast.error("Choose a time slot first");
    setBusy(true);
    try {
      const { appointment } = await api("/api/appointments", { method: "POST", body: { slotId: slot._id, symptoms } });
      const pay = await api("/api/payments/init", { method: "POST", body: { appointmentId: appointment._id } });
      toast.success("Slot held. Redirecting to secure payment…");
      window.location.href = pay.url;
    } catch (e) {
      toast.error(e.message);
      if (e.code === "SLOT_TAKEN") { setSlotId(""); reload(); }
      setBusy(false);
    }
  };

  return (
    <div className="container-x py-12">
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="card p-6 md:p-8">
            <div className="flex flex-wrap items-start gap-5">
              <Avatar name={d.name} src={d.image} size={96} rounded="lg" />
              <div className="min-w-0 flex-1">
                <h1 className="flex flex-wrap items-center gap-2 text-3xl">{d.name}{d.badge && <BadgeCheck className="text-brand" size={26} aria-label="Verified specialist" />}</h1>
                <p className="mt-1 text-lg text-muted">{d.department}{d.experience ? ` · ${d.experience} years experience` : ""}</p>
                <div className="mt-2 flex flex-wrap items-center gap-4"><Stars value={d.rating} count={d.ratingCount} /><span className="chip"><ShieldCheck size={13} /> Reg. {d.registrationNo || "verified"}</span></div>
              </div>
              <p className="text-right"><span className="serif text-3xl font-bold">{taka(d.fee)}</span><span className="block text-xs text-muted">per consultation</span></p>
            </div>
            <ul className="mt-6 grid gap-3 text-sm text-muted sm:grid-cols-3">
              <li className="flex items-center gap-2"><Building2 size={16} />{d.clinic || "Independent practice"}</li>
              <li className="flex items-center gap-2"><MapPin size={16} />{d.city}</li>
              <li className="flex items-center gap-2"><Video size={16} />{(d.modes || []).join(" · ")}</li>
            </ul>
          </section>
          <section className="card p-6 md:p-8">
            <h2 className="text-2xl">About {d.name}</h2>
            <p className="mt-3 max-w-prose text-muted">{d.bio || `${d.name} is a verified ${d.department} specialist practising in ${d.city}. Book an available slot to discuss your symptoms and treatment options.`}</p>
          </section>
        </div>

        <aside id="book" className="card h-fit scroll-mt-24 p-6 lg:sticky lg:top-24">
          <h2 className="text-2xl">Book a slot</h2>
          {byDate.length === 0 ? (
            <div className="mt-4 flex flex-col items-center py-8 text-center text-muted"><CalendarX size={28} /><p className="mt-3 text-sm">No open slots right now. Check back soon or choose another specialist.</p><Link href={`/doctors?department=${encodeURIComponent(d.department)}`} className="btn btn-ghost btn-sm mt-4">See other {d.department} doctors</Link></div>
          ) : (
            <>
              <div className="mt-4 max-h-[320px] space-y-4 overflow-y-auto pr-1">
                {byDate.map(([date, list]) => (
                  <div key={date}>
                    <p className="mb-2 text-sm font-semibold">{fmtDate(date)}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {list.map((s) => (
                        <button key={s._id} onClick={() => setSlotId(s._id)} aria-pressed={slotId === s._id}
                          className={`rounded-xl border px-3 py-2 text-left text-sm transition-colors ${slotId === s._id ? "border-brand bg-brand text-[var(--on-brand)]" : "border-line bg-surface hover:border-brand"}`}>
                          <span className="flex items-center gap-1.5 font-semibold"><Clock size={13} />{fmtTime(s.startTime)}</span>
                          <span className="text-xs opacity-80">{s.mode} · {taka(s.fee)}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5">
                <label className="lbl" htmlFor="sym">Symptoms or reason for visit (optional)</label>
                <textarea id="sym" rows={3} maxLength={1000} className="field" value={symptoms} onChange={(e) => setSymptoms(e.target.value)} placeholder="e.g. Chest tightness when climbing stairs for two weeks" />
              </div>
              {slot && <p className="mt-4 rounded-xl bg-mint p-3 text-sm text-[var(--mint-ink)]">{fmtDate(slot.date)} at {fmtTime(slot.startTime)}–{fmtTime(slot.endTime)} · {slot.mode} · <strong>{taka(slot.fee)}</strong></p>}
              <button className="btn btn-primary mt-4 w-full" onClick={book} disabled={busy}>{busy ? <Spinner size={16} /> : slot ? `Pay ${taka(slot.fee)} and confirm` : "Select a slot to continue"}</button>
              <p className="mt-3 text-center text-xs text-muted">Secure payment via Stripe. Your slot is confirmed once payment succeeds.</p>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
