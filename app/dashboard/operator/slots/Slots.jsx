"use client";
import { useState } from "react";
import { CalendarClock, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { useAuth } from "@/components/AuthProvider";
import { Badge, ConfirmModal, Empty, ErrorBox, Field, Modal, PageHead, Skeleton, Spinner } from "@/components/ui";
import { fmtDate, fmtTime, taka, todayStr } from "@/lib/utils";

const blank = (fee) => ({ date: todayStr(), startTime: "10:00", endTime: "10:30", fee: fee || "", mode: "In-person" });

function SlotForm({ initial, onSaved, onCancel, id }) {
  const [f, setF] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!f.date) er.date = "Choose a date";
    if (!f.startTime || !f.endTime) er.startTime = "Set start and end time";
    else if (f.startTime >= f.endTime) er.endTime = "End time must be after start time";
    if (f.fee === "" || Number(f.fee) < 0) er.fee = "Enter a fee of 0 or more";
    setErr(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    try {
      const body = { ...f, fee: Number(f.fee) };
      await api(id ? `/api/slots/${id}` : "/api/slots", { method: id ? "PATCH" : "POST", body });
      toast.success(id ? "Slot updated" : "Slot created");
      onSaved();
    } catch (e2) { toast.error(e2.message); } finally { setBusy(false); }
  };
  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" noValidate>
      <Field label="Date" error={err.date}><input type="date" min={todayStr()} className="field" value={f.date} onChange={set("date")} /></Field>
      <Field label="Mode"><select className="field" value={f.mode} onChange={set("mode")}><option>In-person</option><option>Online</option></select></Field>
      <Field label="Start time" error={err.startTime}><input type="time" className="field" value={f.startTime} onChange={set("startTime")} /></Field>
      <Field label="End time" error={err.endTime}><input type="time" className="field" value={f.endTime} onChange={set("endTime")} /></Field>
      <div className="sm:col-span-2"><Field label="Consultation fee (৳)" error={err.fee} hint="Your name, clinic and ID are added automatically from your account"><input type="number" min="0" className="field" value={f.fee} onChange={set("fee")} /></Field></div>
      <div className="flex justify-end gap-2 sm:col-span-2">{onCancel && <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>}<button className="btn btn-primary" disabled={busy}>{busy ? <Spinner size={14} /> : id ? "Save slot" : "Create slot"}</button></div>
    </form>
  );
}

export default function Slots() {
  const { profile } = useAuth();
  const { data, loading, error, reload } = useApi("/api/slots/mine");
  const [creating, setCreating] = useState(false);
  const [edit, setEdit] = useState(null);
  const [del, setDel] = useState(null);
  const [busy, setBusy] = useState(false);
  const rows = data?.data || [];
  const byDate = Object.entries(rows.reduce((m, s) => ({ ...m, [s.date]: [...(m[s.date] || []), s] }), {}));

  const remove = async () => {
    setBusy(true);
    try { await api(`/api/slots/${del._id}`, { method: "DELETE" }); toast.success("Slot removed"); setDel(null); reload(); }
    catch (e) { toast.error(e.message); } finally { setBusy(false); }
  };

  return (
    <>
      <PageHead title="Manage schedule" subtitle="Create, edit and remove consultation slots. Overlapping times are blocked automatically.">
        <button className="btn btn-primary" onClick={() => setCreating(true)}><Plus size={16} /> New slot</button>
      </PageHead>
      {error ? <ErrorBox message={error} onRetry={reload} /> : loading ? <Skeleton className="h-64" /> : !byDate.length ? (
        <Empty icon={CalendarClock} title="No slots yet" text="Create your first consultation slot so patients can book you." action={<button className="btn btn-primary" onClick={() => setCreating(true)}>Create a slot</button>} />
      ) : (
        <div className="space-y-6">
          {byDate.map(([date, list]) => (
            <section key={date}>
              <h2 className="mb-3 !font-sans text-base font-bold">{fmtDate(date)}</h2>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {list.map((s) => (
                  <div key={s._id} className="card flex min-h-[116px] flex-col justify-between p-4">
                    <div className="flex items-start justify-between"><p className="font-bold">{fmtTime(s.startTime)} – {fmtTime(s.endTime)}</p><Badge value={s.isBooked ? "Confirmed" : "Pending"} label={s.isBooked ? "Booked" : "Open"} /></div>
                    <p className="text-sm text-muted">{s.mode} · {taka(s.fee)}</p>
                    <div className="mt-2 flex gap-2">
                      <button className="btn btn-ghost btn-sm" disabled={s.isBooked} onClick={() => setEdit(s)}><Pencil size={13} /> Edit</button>
                      <button className="btn btn-danger btn-sm" disabled={s.isBooked} onClick={() => setDel(s)}><Trash2 size={13} /> Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
      <Modal open={creating} onClose={() => setCreating(false)} title="New consultation slot"><SlotForm initial={blank(profile?.fee)} onCancel={() => setCreating(false)} onSaved={() => { setCreating(false); reload(); }} /></Modal>
      <Modal open={!!edit} onClose={() => setEdit(null)} title="Edit slot">{edit && <SlotForm id={edit._id} initial={{ date: edit.date, startTime: edit.startTime, endTime: edit.endTime, fee: edit.fee, mode: edit.mode }} onCancel={() => setEdit(null)} onSaved={() => { setEdit(null); reload(); }} />}</Modal>
      <ConfirmModal open={!!del} title="Remove this slot?" text={del ? `${fmtDate(del.date)}, ${fmtTime(del.startTime)}–${fmtTime(del.endTime)} will no longer be bookable.` : ""} confirmLabel="Remove slot" danger busy={busy} onConfirm={remove} onClose={() => setDel(null)} />
    </>
  );
}
