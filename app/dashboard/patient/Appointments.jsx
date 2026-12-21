"use client";
import Link from "next/link";
import { useState } from "react";
import { CalendarDays, Clock, Download, FileText, Star, Video } from "lucide-react";
import { toast } from "sonner";
import { api, downloadReceipt } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { Badge, ConfirmModal, Empty, ErrorBox, Modal, PageHead, Skeleton, Spinner } from "@/components/ui";
import { fmtDate, fmtDateTime, fmtTime, taka } from "@/lib/utils";

const TABS = [["upcoming", "Upcoming"], ["completed", "Completed"], ["cancelled", "Cancelled"], ["all", "All"]];

export default function Appointments() {
  const { data, loading, error, reload } = useApi("/api/appointments/mine");
  const [tab, setTab] = useState("upcoming");
  const [cancel, setCancel] = useState(null);
  const [rx, setRx] = useState(null);
  const [review, setReview] = useState(null);
  const [busy, setBusy] = useState("");

  const all = data?.data || [];
  const list = all.filter((a) => tab === "all" || (tab === "upcoming" ? ["Pending", "Confirmed"].includes(a.status) : a.status.toLowerCase() === tab));
  const count = (k) => all.filter((a) => k === "all" || (k === "upcoming" ? ["Pending", "Confirmed"].includes(a.status) : a.status.toLowerCase() === k)).length;

  const pay = async (a) => {
    setBusy(a._id);
    try { const r = await api("/api/payments/init", { method: "POST", body: { appointmentId: a._id } }); window.location.href = r.url; }
    catch (e) { toast.error(e.message); setBusy(""); reload(); }
  };
  const doCancel = async () => {
    setBusy(cancel._id);
    try { await api(`/api/appointments/${cancel._id}/cancel`, { method: "PATCH" }); toast.success("Appointment cancelled"); setCancel(null); reload(); }
    catch (e) { toast.error(e.message); } finally { setBusy(""); }
  };

  return (
    <>
      <PageHead title="My appointments" subtitle="Track upcoming and past consultations, pay pending bookings and download receipts.">
        <Link href="/doctors" className="btn btn-primary">Book a new visit</Link>
      </PageHead>
      <div className="mb-5 flex flex-wrap gap-2" role="tablist">
        {TABS.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${tab === k ? "border-brand bg-brand text-[var(--on-brand)]" : "border-line bg-surface"}`}>{l} <span className="opacity-70">{count(k)}</span></button>)}
      </div>
      {error ? <ErrorBox message={error} onRetry={reload} /> : loading ? <div className="space-y-4"><Skeleton className="h-36" /><Skeleton className="h-36" /></div> : !list.length ? (
        <Empty icon={CalendarDays} title="No appointments here yet" text="Find a verified specialist and pick a slot to get started." action={<Link href="/doctors" className="btn btn-primary">Find specialists</Link>} />
      ) : (
        <ul className="space-y-4">
          {list.map((a) => (
            <li key={a._id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="!font-sans text-lg font-bold">{a.doctorName}</h2>
                  <p className="text-sm text-muted">{a.department}</p>
                </div>
                <div className="flex gap-2"><Badge value={a.status} />{a.payment && <Badge value={a.payment.status} label={`Payment: ${a.payment.status}`} />}</div>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
                <span className="flex items-center gap-1.5"><CalendarDays size={15} />{fmtDate(a.date)}</span>
                <span className="flex items-center gap-1.5"><Clock size={15} />{fmtTime(a.startTime)}–{fmtTime(a.endTime)}</span>
                <span className="flex items-center gap-1.5"><Video size={15} />{a.mode}</span>
                <span className="font-semibold text-[var(--ink)]">{taka(a.fee)}</span>
              </div>
              {a.symptoms && <p className="mt-3 rounded-lg bg-surface2 px-3 py-2 text-sm"><span className="font-semibold">Your note: </span>{a.symptoms}</p>}
              <div className="mt-4 flex flex-wrap gap-2">
                {a.status === "Pending" && <button className="btn btn-primary btn-sm" onClick={() => pay(a)} disabled={busy === a._id}>{busy === a._id ? <Spinner size={14} /> : `Pay ${taka(a.fee)}`}</button>}
                {a.status === "Pending" && <button className="btn btn-danger btn-sm" onClick={() => setCancel(a)}>Cancel</button>}
                {a.payment?.status === "Paid" && <button className="btn btn-ghost btn-sm" onClick={() => downloadReceipt(a.payment.id, a.payment.tranId).catch((e) => toast.error(e.message))}><Download size={14} /> Receipt</button>}
                {a.prescription?.text && <button className="btn btn-ghost btn-sm" onClick={() => setRx(a)}><FileText size={14} /> Prescription</button>}
                {a.status === "Completed" && <button className="btn btn-ghost btn-sm" onClick={() => setReview(a)}><Star size={14} /> Rate visit</button>}
              </div>
            </li>
          ))}
        </ul>
      )}

      <ConfirmModal open={!!cancel} title="Cancel this appointment?" text={cancel ? `Your pending booking with ${cancel.doctorName} on ${fmtDate(cancel.date)} at ${fmtTime(cancel.startTime)} will be cancelled and the slot released.` : ""} confirmLabel="Cancel appointment" danger busy={!!busy && cancel?._id === busy} onConfirm={doCancel} onClose={() => setCancel(null)} />
      <Modal open={!!rx} onClose={() => setRx(null)} title="Prescription" wide>
        {rx?.prescription && (
          <div className="space-y-4 text-sm">
            <p className="text-muted">From {rx.doctorName} · issued {fmtDateTime(rx.prescription.issuedAt)}</p>
            <p className="whitespace-pre-wrap">{rx.prescription.text}</p>
            {rx.prescription.medicines?.length > 0 && (
              <div className="table-wrap card"><table className="tbl"><thead><tr><th>Medicine</th><th>Dose</th><th>Days</th></tr></thead><tbody>{rx.prescription.medicines.map((m, i) => <tr key={i}><td>{m.name}</td><td>{m.dose}</td><td>{m.days}</td></tr>)}</tbody></table></div>
            )}
            {rx.prescription.notesUrl && <a className="btn btn-ghost btn-sm" href={rx.prescription.notesUrl} target="_blank" rel="noreferrer"><Download size={14} /> Consultation notes</a>}
          </div>
        )}
      </Modal>
      <ReviewModal appt={review} onClose={() => setReview(null)} />
    </>
  );
}

function ReviewModal({ appt, onClose }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    setBusy(true);
    try { await api(`/api/appointments/${appt._id}/review`, { method: "POST", body: { rating, comment } }); toast.success("Thanks for your feedback"); setComment(""); onClose(); }
    catch (e) { toast.error(e.message); } finally { setBusy(false); }
  };
  return (
    <Modal open={!!appt} onClose={onClose} title={appt ? `Rate ${appt.doctorName}` : ""}>
      <div className="flex gap-1" role="radiogroup" aria-label="Rating">
        {[1, 2, 3, 4, 5].map((n) => <button key={n} role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => setRating(n)}><Star size={30} className={n <= rating ? "fill-[#e0a82e] text-[#e0a82e]" : "text-muted"} /></button>)}
      </div>
      <label className="lbl mt-5" htmlFor="rc">Comment (optional)</label>
      <textarea id="rc" rows={3} maxLength={500} className="field" value={comment} onChange={(e) => setComment(e.target.value)} />
      <div className="mt-5 flex justify-end gap-2"><button className="btn btn-ghost" onClick={onClose}>Not now</button><button className="btn btn-primary" onClick={submit} disabled={busy}>{busy ? <Spinner size={14} /> : "Submit rating"}</button></div>
    </Modal>
  );
}
