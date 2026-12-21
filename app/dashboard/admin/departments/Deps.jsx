"use client";
import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { ConfirmModal, ErrorBox, Field, Modal, PageHead, Skeleton, Spinner } from "@/components/ui";

export default function Deps() {
  const { data, loading, error, reload } = useApi("/api/departments");
  const [edit, setEdit] = useState(null); 
  const [del, setDel] = useState(null);
  const [f, setF] = useState({ name: "", description: "" });
  const [busy, setBusy] = useState(false);

  const open = (d) => { setEdit(d); setF({ name: d.name || "", description: d.description || "" }); };
  const save = async (e) => {
    e.preventDefault();
    if (!f.name.trim()) return toast.error("Enter a department name");
    setBusy(true);
    try {
      await api(edit._id ? `/api/admin/departments/${edit._id}` : "/api/admin/departments", { method: edit._id ? "PATCH" : "POST", body: f });
      toast.success(edit._id ? "Department updated" : "Department added"); setEdit(null); reload();
    } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  };
  const remove = async () => {
    setBusy(true);
    try { await api(`/api/admin/departments/${del._id}`, { method: "DELETE" }); toast.success("Department removed"); setDel(null); reload(); }
    catch (err) { toast.error(err.message); setDel(null); } finally { setBusy(false); }
  };

  return (
    <>
      <PageHead title="Departments" subtitle="Specialties patients can search by and doctors can register under."><button className="btn btn-primary" onClick={() => open({})}><Plus size={16} /> Add department</button></PageHead>
      {error ? <ErrorBox message={error} onRetry={reload} /> : loading ? <Skeleton className="h-64" /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {data.data.map((d) => (
            <div key={d._id} className="card flex min-h-[140px] flex-col justify-between p-5">
              <div><h2 className="!font-sans text-lg font-bold">{d.name}</h2><p className="text-sm text-muted">{d.description || "No description"}</p></div>
              <div className="flex items-center justify-between"><span className="chip">{d.doctors} doctor{d.doctors === 1 ? "" : "s"}</span><span className="flex gap-2"><button className="icon-btn !h-9 !w-9" onClick={() => open(d)} aria-label={`Edit ${d.name}`}><Pencil size={15} /></button><button className="icon-btn !h-9 !w-9" onClick={() => setDel(d)} aria-label={`Delete ${d.name}`}><Trash2 size={15} /></button></span></div>
            </div>
          ))}
        </div>
      )}
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?._id ? "Edit department" : "Add department"}>
        <form onSubmit={save} className="space-y-4">
          <Field label="Name"><input className="field" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
          <Field label="Short description"><input className="field" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></Field>
          <div className="flex justify-end gap-2"><button type="button" className="btn btn-ghost" onClick={() => setEdit(null)}>Cancel</button><button className="btn btn-primary" disabled={busy}>{busy ? <Spinner size={14} /> : "Save"}</button></div>
        </form>
      </Modal>
      <ConfirmModal open={!!del} danger busy={busy} title="Delete this department?" text={del ? `${del.name} will be removed. Departments that still have doctors cannot be deleted.` : ""} confirmLabel="Delete" onConfirm={remove} onClose={() => setDel(null)} />
    </>
  );
}
