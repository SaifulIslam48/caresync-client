"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useAuth } from "@/components/AuthProvider";
import GoogleButton from "@/components/GoogleButton";
import ImageInput from "@/components/ImageInput";
import { Field, Spinner } from "@/components/ui";
import { useApi } from "@/lib/useApi";
import { DEPARTMENTS, dashboardPath, passwordError } from "@/lib/utils";

const init = { name: "", email: "", password: "", role: "patient", image: "", phone: "", department: "", city: "", clinic: "", registrationNo: "", licenseUrl: "", fee: "", experience: "", bio: "", modes: ["In-person"] };

export default function RegisterForm() {
  const router = useRouter();
  const { user, signIn } = useAuth();
  const [f, setF] = useState(init);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const { data: deps } = useApi("/api/departments");
  const deptNames = deps?.data?.length ? deps.data.map((d) => d.name) : DEPARTMENTS.map((d) => d.name);
  const doctor = f.role === "doctor";
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  useEffect(() => { if (user) router.replace(dashboardPath(user.role)); }, [user, router]);

  const validate = () => {
    const er = {};
    if (f.name.trim().length < 2) er.name = "Enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = "Enter a valid email address";
    const pe = passwordError(f.password); if (pe) er.password = pe;
    if (f.image && !/^https?:\/\//i.test(f.image)) er.image = "Enter a full image URL starting with https://";
    if (doctor) {
      if (!f.department) er.department = "Choose your specialty";
      if (!f.city.trim()) er.city = "Enter your city";
      if (!f.registrationNo.trim()) er.registrationNo = "Enter your BMDC registration number";
      if (f.fee !== "" && Number(f.fee) < 0) er.fee = "Fee cannot be negative";
      if (!f.modes.length) er.modes = "Choose at least one mode";
    }
    setErrors(er);
    return !Object.keys(er).length;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return toast.error("Please fix the highlighted fields");
    setBusy(true);
    try {
      const body = { name: f.name.trim(), email: f.email, password: f.password, role: f.role, image: f.image || undefined, phone: f.phone || undefined };
      if (doctor) Object.assign(body, { department: f.department, city: f.city.trim(), clinic: f.clinic || undefined, registrationNo: f.registrationNo.trim(), licenseUrl: f.licenseUrl || undefined, fee: f.fee === "" ? 0 : Number(f.fee), experience: f.experience === "" ? undefined : Number(f.experience), bio: f.bio || undefined, modes: f.modes });
      const d = await api("/api/auth/register", { method: "POST", body });
      signIn(d.token, d.user);
      toast.success(doctor ? "Account created. An admin will verify your profile before it goes live." : "Account created. Welcome to CareSync!");
      router.replace(dashboardPath(d.user.role));
    } catch (err) { toast.error(err.message); setBusy(false); }
  };

  const toggleMode = (m) => setF({ ...f, modes: f.modes.includes(m) ? f.modes.filter((x) => x !== m) : [...f.modes, m] });

  return (
    <div className="container-x py-12">
      <div className="card mx-auto w-full max-w-2xl p-7 md:p-9">
        <h1 className="text-3xl">Create your account</h1>
        <p className="mt-2 text-sm text-muted">Join as a patient to book care, or as a specialist to manage your schedule.</p>
        <div className="mt-6 grid grid-cols-2 gap-2 rounded-full bg-surface2 p-1" role="radiogroup" aria-label="Account type">
          {[["patient", "I’m a patient"], ["doctor", "I’m a doctor"]].map(([v, l]) => (
            <button key={v} type="button" role="radio" aria-checked={f.role === v} onClick={() => setF({ ...f, role: v })} className={`rounded-full py-2 text-sm font-semibold ${f.role === v ? "bg-brand text-[var(--on-brand)]" : ""}`}>{l}</button>
          ))}
        </div>
        <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2" noValidate>
          <Field label="Full name" error={errors.name}><input className="field" value={f.name} onChange={set("name")} autoComplete="name" /></Field>
          <Field label="Email" error={errors.email}><input type="email" className="field" value={f.email} onChange={set("email")} autoComplete="email" /></Field>
          <Field label="Password" error={errors.password} hint="6+ characters with an uppercase and a lowercase letter"><input type="password" className="field" value={f.password} onChange={set("password")} autoComplete="new-password" /></Field>
          <Field label="Phone (optional)"><input className="field" value={f.phone} onChange={set("phone")} placeholder="01XXXXXXXXX" /></Field>
          <div className="sm:col-span-2"><Field label="Profile image URL (optional)" error={errors.image}><ImageInput value={f.image} onChange={(url) => setF((p) => ({ ...p, image: url }))} name={f.name} /></Field></div>

          {doctor && (
            <>
              <h2 className="!font-sans text-lg font-bold sm:col-span-2">Professional details</h2>
              <Field label="Specialty" error={errors.department}><select className="field" value={f.department} onChange={set("department")}><option value="">Select a department</option>{deptNames.map((n) => <option key={n}>{n}</option>)}</select></Field>
              <Field label="City" error={errors.city}><input className="field" value={f.city} onChange={set("city")} placeholder="Dhaka" /></Field>
              <Field label="Clinic or hospital"><input className="field" value={f.clinic} onChange={set("clinic")} placeholder="Square Hospital" /></Field>
              <Field label="BMDC registration no." error={errors.registrationNo}><input className="field" value={f.registrationNo} onChange={set("registrationNo")} placeholder="BMDC-12345" /></Field>
              <Field label="Consultation fee (৳)" error={errors.fee}><input type="number" min="0" className="field" value={f.fee} onChange={set("fee")} /></Field>
              <Field label="Years of experience"><input type="number" min="0" className="field" value={f.experience} onChange={set("experience")} /></Field>
              <div className="sm:col-span-2"><Field label="Medical license or certificate URL" hint="An admin reviews this before your profile is listed"><input className="field" value={f.licenseUrl} onChange={set("licenseUrl")} placeholder="https://…" /></Field></div>
              <div className="sm:col-span-2"><Field label="Consultation modes" error={errors.modes}>
                <div className="flex gap-4">{["In-person", "Online"].map((m) => <label key={m} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.modes.includes(m)} onChange={() => toggleMode(m)} />{m}</label>)}</div>
              </Field></div>
              <div className="sm:col-span-2"><Field label="Short bio"><textarea rows={3} className="field" value={f.bio} onChange={set("bio")} /></Field></div>
            </>
          )}
          <button className="btn btn-primary sm:col-span-2" disabled={busy}>{busy ? <Spinner size={16} /> : "Create account"}</button>
        </form>
        {!doctor && <GoogleButton onDone={(u) => router.replace(dashboardPath(u.role))} />}
        <p className="mt-6 text-center text-sm text-muted">Already have an account? <Link href="/login" className="font-semibold text-brand">Log in</Link></p>
      </div>
    </div>
  );
}
