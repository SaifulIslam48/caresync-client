"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { Field, Spinner } from "@/components/ui";
import { useAuth } from "@/components/AuthProvider";

export default function ContactForm() {
  const { user } = useAuth();
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const val = { name: f.name || user?.name || "", email: f.email || user?.email || "" };

  const submit = async (e) => {
    e.preventDefault();
    const body = { ...f, ...val };
    const er = {};
    if (body.name.trim().length < 2) er.name = "Enter your name";
    if (!/^\S+@\S+\.\S+$/.test(body.email)) er.email = "Enter a valid email address";
    if (!body.subject.trim()) er.subject = "Add a subject";
    if (body.message.trim().length < 10) er.message = "Write at least 10 characters";
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    try {
      await api("/api/contact", { method: "POST", body });
      toast.success("Support ticket submitted. We’ll reply by email soon.");
      setF({ name: "", email: "", subject: "", message: "" });
    } catch (err) { toast.error(err.message); } finally { setBusy(false); }
  };

  return (
    <form onSubmit={submit} className="card space-y-4 p-6" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" error={errors.name}><input className="field" value={val.name} onChange={set("name")} /></Field>
        <Field label="Email" error={errors.email}><input type="email" className="field" value={val.email} onChange={set("email")} /></Field>
      </div>
      <Field label="Subject" error={errors.subject}><input className="field" value={f.subject} onChange={set("subject")} placeholder="e.g. Payment confirmed but slot still pending" /></Field>
      <Field label="Message" error={errors.message}><textarea rows={6} className="field" value={f.message} onChange={set("message")} /></Field>
      <button className="btn btn-primary" disabled={busy}>{busy ? <Spinner size={16} /> : "Submit ticket"}</button>
    </form>
  );
}
