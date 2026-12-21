"use client";
import { useState } from "react";
import { ClipboardList, FileText, History, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import Avatar from "@/components/Avatar";
import { Badge, Empty, ErrorBox, Field, Modal, PageHead, Skeleton, Spinner } from "@/components/ui";
import { fmtDate, fmtTime } from "@/lib/utils";

const NEXT = { Pending: "Start consultation", "In-Progress": "Mark completed" };

export default function Queue() {
  const [date, setDate] = useState("");
  const [progress, setProgress] = useState("");
  const { data, loading, error, reload } = useApi("/api/appointments/queue", { date, progress });
  const [hist, setHist] = useState(null);
  const [rx, setRx] = useState(null);
  const [busy, setBusy] = useState("");
  const rows = data?.data || [];

  const act = async (a, path, method = "PATCH", body, msg) => {
    setBusy(a._id + path);
    try { await api(`/api/appointments/${a._id}/${path}`, { method, body }); toast.success(msg); reload(); }
    catch (e) { toast.error(e.message); } finally { setBusy(""); }
  };

  return (
    <>
      <PageHead title="My patients queue" subtitle="Confirmed consultations, symptom logs, attendance and prescriptions." />
      <div className="card mb-5 flex flex-wrap items-end gap-4 p-4">
        <Field label="Date"><input type="date" className="field" value={date} onChange={(e) => setDate(e.target.value)} /></Field>
        <Field label="Progress"><select className="field" value={progress} onChange={(e) => setProgress(e.target.value)}><option value="">All</option><option>Pending</option><option>In-Progress</option><option>Completed</option></select></Field>
        {(date || progress) && <button className="btn btn-ghost" onClick={() => { setDate(""); setProgress(""); }}>Clear</button>}
      </div>
      {error ? <ErrorBox message={error} onRetry={reload} /> : loading ? <div className="space-y-4"><Skeleton className="h-40" /><Skeleton className="h-40" /></div> : !rows.length ? (
        <Empty icon={ClipboardList} title="No patients in your queue" text="Confirmed bookings appear here after patients complete payment." />
      ) : (
        <ul className="space-y-4">
          {rows.map((a) => (
            <li key={a._id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Avatar name={a.patient?.name} src={a.patient?.image} size={48} />
                  <div><h2 className="!font-sans text-lg font-bold">{a.patient?.name}</h2><p className="text-sm text-muted">{a.patient?.phone || a.patient?.email}</p></div>
                </div>
                <div className="flex gap-2"><Badge value={a.progress} /><Badge value={a.status} /></div>
              </div>
              <p className="mt-3 text-sm text-muted">{fmtDate(a.date)} · {fmtTime(a.startTime)}–{fmtTime(a.endTime)} · {a.mode}</p>
              <p className="mt-3 rounded-lg bg-surface2 px-3 py-2 text-sm"><span className="font-semibold">Symptoms: </span>{a.symptoms || "No symptoms provided"}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <label className="mr-2 flex items-center gap-2 text-sm font-medium"><input type="checkbox" checked={a.attended} disabled={busy === a._id + "attendance"} onChange={(e) => act(a, "attendance", "PATCH", { attended: e.target.checked }, e.target.checked ? "Marked present" : "Marked absent")} /> Attended</label>
                {NEXT[a.progress] && <button className="btn btn-primary btn-sm" disabled={busy === a._id + "progress"} onClick={() => act(a, "progress", "PATCH", undefined, a.progress === "Pending" ? "Consultation started" : "Consultation completed")}>{busy === a._id + "progress" ? <Spinner size={13} /> : NEXT[a.progress]}</button>}
                <button className="btn btn-ghost btn-sm" onClick={() => setHist(a)}><History size={14} /> Patient history</button>
                <button className="btn btn-ghost btn-sm" onClick={() => setRx(a)}><FileText size={14} /> {a.prescription?.text ? "Edit prescription" : "Write prescription"}</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <HistoryModal appt={hist} onClose={() => setHist(null)} />
      <PrescriptionModal appt={rx} onClose={() => setRx(null)} onSaved={() => { setRx(null); reload(); }} />
    </>
  );
}

function HistoryModal({ appt, onClose }) {
  const { data, loading, error } = useApi(appt ? `/api/appointments/patient/${appt.patient._id}/history` : null, undefined, { skip: !appt });
  return (
    <Modal open={!!appt} onClose={onClose} title={appt ? `${appt.patient.name}’s history` : ""} wide>
      {loading ? <Skeleton className="h-32" /> : error ? <p className="err">{error}</p> : !data?.data?.length ? <p className="text-sm text-muted">No earlier visits with you.</p> : (
        <ul className="space-y-3">{data.data.map((h) => <li key={h._id} className="rounded-xl border border-line p-3 text-sm"><div className="flex justify-between"><span className="font-semibold">{fmtDate(h.date)} · {fmtTime(h.startTime)}</span><Badge value={h.progress} /></div><p className="mt-1 text-muted">{h.symptoms || "No symptoms logged"}</p>{h.prescription?.text && <p className="mt-2"><span className="font-semibold">Prescription: </span>{h.prescription.text}</p>}</li>)}</ul>
      )}
    </Modal>
  );
}

function PrescriptionModal({ appt, onClose, onSaved }) {
  const [text, setText] = useState("");
  const [notesUrl, setNotesUrl] = useState("");
  const [meds, setMeds] = useState([{ name: "", dose: "", days: "" }]);
  const [busy, setBusy] = useState(false);
  const [seen, setSeen] = useState(null);
  if (appt && seen !== appt._id) {
    setSeen(appt._id);
    setText(appt.prescription?.text || ""); setNotesUrl(appt.prescription?.notesUrl || "");
    setMeds(appt.prescription?.medicines?.length ? appt.prescription.medicines.map((m) => ({ ...m, days: String(m.days || "") })) : [{ name: "", dose: "", days: "" }]);
  }
  if (!appt && seen) setSeen(null);
  const upd = (i, k, v) => setMeds(meds.map((m, n) => (n === i ? { ...m, [k]: v } : m)));
  const save = async () => {
    if (!text.trim()) return toast.error("Write the prescription instructions first");
    setBusy(true);
    try {
      await api(`/api/appointments/${appt._id}/prescription`, { method: "PATCH", body: { text, notesUrl, medicines: meds.filter((m) => m.name.trim()).map((m) => ({ ...m, days: Number(m.days) || 0 })) } });
      toast.success("Prescription issued to the patient"); onSaved();
    } catch (e) { toast.error(e.message); } finally { setBusy(false); }
  };
  return (
    <Modal open={!!appt} onClose={onClose} title="Digital prescription" wide>
      <div className="space-y-4">
        <Field label="Diagnosis notes and instructions"><textarea rows={4} className="field" value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. Mild hypertension. Reduce salt intake and monitor blood pressure daily." /></Field>
        <div>
          <p className="lbl">Medicines</p>
          <div className="space-y-2">
            {meds.map((m, i) => (
              <div key={i} className="grid grid-cols-[1fr_1fr_80px_40px] gap-2">
                <input className="field" placeholder="Medicine" aria-label="Medicine name" value={m.name} onChange={(e) => upd(i, "name", e.target.value)} />
                <input className="field" placeholder="Dose (e.g. 5 mg, 1+0+1)" aria-label="Dose" value={m.dose} onChange={(e) => upd(i, "dose", e.target.value)} />
                <input className="field" type="number" min="0" placeholder="Days" aria-label="Days" value={m.days} onChange={(e) => upd(i, "days", e.target.value)} />
                <button className="icon-btn" onClick={() => setMeds(meds.filter((_, n) => n !== i))} aria-label="Remove medicine" disabled={meds.length === 1}><Trash2 size={15} /></button>
              </div>
            ))}
          </div>
          <button className="btn btn-ghost btn-sm mt-2" onClick={() => setMeds([...meds, { name: "", dose: "", days: "" }])}><Plus size={14} /> Add medicine</button>
        </div>
        <Field label="Consultation notes link (optional)" hint="A downloadable PDF or document link for the patient"><input className="field" value={notesUrl} onChange={(e) => setNotesUrl(e.target.value)} placeholder="https://…" /></Field>
        <div className="flex justify-end gap-2"><button className="btn btn-ghost" onClick={onClose}>Cancel</button><button className="btn btn-primary" onClick={save} disabled={busy}>{busy ? <Spinner size={14} /> : "Issue prescription"}</button></div>
      </div>
    </Modal>
  );
}
