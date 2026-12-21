"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import RequireRole from "@/components/RequireRole";
import { useAuth } from "@/components/AuthProvider";
import ImageInput from "@/components/ImageInput";
import { Field, PageHead, Spinner } from "@/components/ui";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { DEPARTMENTS, roleLabel } from "@/lib/utils";

function Form() {
  const { user, profile, refresh } = useAuth();
  const { data: deps } = useApi("/api/departments");
  const deptNames = deps?.data?.length ? deps.data.map((d) => d.name) : DEPARTMENTS.map((d) => d.name);
  const isDoc = user.role === "operator";
  const [f, setF] = useState({ name: "", phone: "", bio: "", image: "", department: "", city: "", clinic: "", registrationNo: "", licenseUrl: "", fee: "", experience: "", modes: ["In-person"] });
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setF({ name: user.name || "", phone: user.phone || "", bio: user.bio || profile?.bio || "", image: user.image || "", department: profile?.department || "", city: profile?.city || "", clinic: profile?.clinic || "", registrationNo: profile?.registrationNo || "", licenseUrl: profile?.licenseUrl || "", fee: profile?.fee ?? "", experience: profile?.experience ?? "", modes: profile?.modes || ["In-person"] });
  }, [user, profile]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    const er = {};
    if ((f.name || "").trim().length < 2) er.name = "Name must be at least 2 characters";
    if (isDoc && f.fee !== "" && Number(f.fee) < 0) er.fee = "Fee cannot be negative";
    if (isDoc && !f.modes?.length) er.modes = "Choose at least one mode";
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    try {
      const body = { name: f.name, phone: f.phone, bio: f.bio, image: f.image };
      if (isDoc) Object.assign(body, { department: f.department, city: f.city, clinic: f.clinic, registrationNo: f.registrationNo, licenseUrl: f.licenseUrl, fee: f.fee === "" ? 0 : Number(f.fee), experience: f.experience === "" ? 0 : Number(f.experience), modes: f.modes });
      await api("/api/auth/me", { method: "PATCH", body });
      await refresh();
      toast.success("Profile updated");
    } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  };
  const toggleMode = (m) => setF({ ...f, modes: f.modes.includes(m) ? f.modes.filter((x) => x !== m) : [...f.modes, m] });

  return (
    <div className="container-x py-12">
      <PageHead title="Profile settings" subtitle={`${roleLabel[user.role]} account · ${user.email}`} />
      <form onSubmit={save} className="card grid max-w-3xl gap-4 p-6 sm:grid-cols-2 md:p-8" noValidate>
        <div className="sm:col-span-2"><Field label="Profile photo"><ImageInput value={f.image || ""} onChange={(url) => setF((p) => ({ ...p, image: url }))} name={f.name} /></Field></div>
        <Field label="Full name" error={errors.name}><input className="field" value={f.name || ""} onChange={set("name")} /></Field>
        <Field label="Phone number"><input className="field" value={f.phone || ""} onChange={set("phone")} placeholder="01XXXXXXXXX" /></Field>
        <div className="sm:col-span-2"><Field label="Bio" hint="Up to 500 characters"><textarea rows={4} maxLength={500} className="field" value={f.bio || ""} onChange={set("bio")} /></Field></div>
        {isDoc && (
          <>
            <h2 className="!font-sans text-lg font-bold sm:col-span-2">Professional details</h2>
            <Field label="Specialty"><select className="field" value={f.department || ""} onChange={set("department")}>{deptNames.map((n) => <option key={n}>{n}</option>)}</select></Field>
            <Field label="City"><input className="field" value={f.city || ""} onChange={set("city")} /></Field>
            <Field label="Clinic or hospital"><input className="field" value={f.clinic || ""} onChange={set("clinic")} /></Field>
            <Field label="BMDC registration no."><input className="field" value={f.registrationNo || ""} onChange={set("registrationNo")} /></Field>
            <Field label="Consultation fee (৳)" error={errors.fee}><input type="number" min="0" className="field" value={f.fee ?? ""} onChange={set("fee")} /></Field>
            <Field label="Years of experience"><input type="number" min="0" className="field" value={f.experience ?? ""} onChange={set("experience")} /></Field>
            <div className="sm:col-span-2"><Field label="License / certificate URL"><input className="field" value={f.licenseUrl || ""} onChange={set("licenseUrl")} /></Field></div>
            <div className="sm:col-span-2"><Field label="Consultation modes" error={errors.modes}><div className="flex gap-4">{["In-person", "Online"].map((m) => <label key={m} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={(f.modes || []).includes(m)} onChange={() => toggleMode(m)} />{m}</label>)}</div></Field></div>
          </>
        )}
        <div className="sm:col-span-2"><button className="btn btn-primary" disabled={busy}>{busy ? <Spinner size={16} /> : "Save changes"}</button></div>
      </form>
    </div>
  );
}
export default function ProfileForm() { return <RequireRole><Form /></RequireRole>; }
