import Link from "next/link";
import { ClipboardCheck, HeartHandshake, ShieldCheck } from "lucide-react";
import Avatar from "@/components/Avatar";
export const metadata = { title: "About Us" };

const TEAM = [
  ["Prof. Dr. Shahidul Karim", "Chair, Clinical Advisory Board", "Cardiology"],
  ["Dr. Farzana Ahmed", "Head of Patient Safety", "General Medicine"],
  ["Dr. Mahbub Alam", "Digital Health Advisor", "Neurology"],
  ["Dr. Rumana Sultana", "Pediatric Care Lead", "Pediatrics"],
];
const PARTNERS = ["Square Hospital, Dhaka", "Evercare Hospital, Dhaka", "Chattogram Maa-O-Shishu Hospital", "Popular Diagnostic Centre, Sylhet", "Labaid Specialized Hospital, Dhaka", "Ibn Sina Diagnostic, Rajshahi"];
const STANDARDS = [
  [ShieldCheck, "Credential verification", "Every doctor’s BMDC registration and license are checked by an admin before a profile goes live."],
  [ClipboardCheck, "Guaranteed slots", "Slots are locked on confirmed payment, so a confirmed time is always yours."],
  [HeartHandshake, "Safe AI guidance", "Our assistant gives triage guidance only and always points to professional care and the 999 helpline."],
];
export default function Page() {
  return (
    <div className="container-x py-12">
      <section className="max-w-3xl">
        <h1 className="text-4xl md:text-5xl">Specialist care should be easy to find and easy to book.</h1>
        <p className="mt-5 text-lg text-muted">CareSync connects patients across Bangladesh with verified specialists, private clinics and diagnostic centers, with clear prices, real schedules and secure payments.</p>
      </section>
      <section className="mt-14 grid gap-5 md:grid-cols-2">
        <div className="card min-h-[200px] p-7"><h2 className="text-2xl">Our vision</h2><p className="mt-3 text-muted">A country where anyone can see the right specialist within a day, without phone calls, queues or guesswork about fees.</p></div>
        <div className="card min-h-[200px] p-7"><h2 className="text-2xl">Our mission</h2><p className="mt-3 text-muted">Give patients transparent access to verified doctors, and give doctors the tools to manage schedules, patients and earnings in one place.</p></div>
      </section>
      <h2 className="mb-6 mt-16 text-3xl">Core clinical standards</h2>
      <div className="grid gap-5 md:grid-cols-3">{STANDARDS.map(([Icon, t, d]) => <div key={t} className="card min-h-[190px] p-6"><span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-[var(--mint-ink)]"><Icon size={20} /></span><h3 className="mt-4 !font-sans text-lg font-bold">{t}</h3><p className="mt-2 text-sm text-muted">{d}</p></div>)}</div>
      <h2 className="mb-6 mt-16 text-3xl">Healthcare advisory team</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{TEAM.map(([n, r, s]) => <div key={n} className="card flex min-h-[170px] flex-col items-start gap-3 p-5"><Avatar name={n} size={52} /><div><h3 className="!font-sans text-base font-bold">{n}</h3><p className="text-sm text-muted">{r}</p><p className="text-xs text-muted">{s}</p></div></div>)}</div>
      <h2 className="mb-6 mt-16 text-3xl">Partner medical centers</h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{PARTNERS.map((p) => <li key={p} className="card px-5 py-4 text-sm font-semibold">{p}</li>)}</ul>
      <div className="mt-14"><Link href="/contact" className="btn btn-ghost">Talk to our team</Link></div>
    </div>
  );
}
