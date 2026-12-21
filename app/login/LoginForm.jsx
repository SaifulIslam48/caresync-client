"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useAuth } from "@/components/AuthProvider";
import GoogleButton from "@/components/GoogleButton";
import { Field, Spinner } from "@/components/ui";
import { dashboardPath } from "@/lib/utils";

export default function LoginForm() {
  const router = useRouter();
  const sp = useSearchParams();
  const next = sp.get("next");
  const googleError = sp.get("error");
  const { user, signIn } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (user) router.replace(next || dashboardPath(user.role)); }, [user, next, router]);
  useEffect(() => { if (googleError) toast.error("Google sign-in failed. Please try again."); }, [googleError]);

  const go = (u) => router.replace(next || dashboardPath(u.role));
  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter a valid email address";
    if (!form.password) er.password = "Enter your password";
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    try {
      const d = await api("/api/auth/login", { method: "POST", body: form });
      signIn(d.token, d.user);
      toast.success(`Welcome back, ${d.user.name}`);
      go(d.user);
    } catch (err) { toast.error(err.message); setBusy(false); }
  };

  return (
    <div className="container-x grid min-h-[70vh] items-center py-12">
      <div className="card mx-auto w-full max-w-md p-7 md:p-9">
        <h1 className="text-3xl">Welcome back</h1>
        <p className="mt-2 text-sm text-muted">Log in to manage your appointments.</p>
        <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
          <Field label="Email" error={errors.email}><input type="email" autoComplete="email" className="field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></Field>
          <Field label="Password" error={errors.password}>
            <div className="relative">
              <input type={show ? "text" : "password"} autoComplete="current-password" className="field !pr-11" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" aria-label={show ? "Hide password" : "Show password"}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
          </Field>
          <button className="btn btn-primary w-full" disabled={busy}>{busy ? <Spinner size={16} /> : "Log in"}</button>
        </form>
        <GoogleButton onDone={go} />
        <p className="mt-6 text-center text-sm text-muted">New to CareSync? <Link href="/register" className="font-semibold text-brand">Create an account</Link></p>
      </div>
    </div>
  );
}
