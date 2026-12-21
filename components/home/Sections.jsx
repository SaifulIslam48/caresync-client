"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Baby, Bone, Brain, Droplets, HeartPulse, Stethoscope, ChevronLeft, ChevronRight } from "lucide-react";
import DoctorCard, { DoctorCardSkeleton } from "@/components/DoctorCard";
import { useApi } from "@/lib/useApi";
import { DEPARTMENTS } from "@/lib/utils";
import { ErrorBox } from "@/components/ui";

export const DEPT_ICONS = { Cardiology: HeartPulse, Neurology: Brain, Pediatrics: Baby, Dermatology: Droplets, Orthopedics: Bone, "General Medicine": Stethoscope };

export function DepartmentGrid({ limit }) {
  const { data, loading } = useApi("/api/departments");
  const list = data?.data?.length ? data.data : DEPARTMENTS;
  const shown = limit ? list.slice(0, limit) : list;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {(loading && !data ? DEPARTMENTS : shown).map((d) => {
        const Icon = DEPT_ICONS[d.name] || Stethoscope;
        return (
          <Link key={d.name} href={`/doctors?department=${encodeURIComponent(d.name)}`} className="card group flex h-[132px] flex-col justify-between p-5 no-underline transition-colors hover:border-brand">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-[var(--mint-ink)]"><Icon size={22} /></span>
            <div className="flex items-end justify-between gap-2">
              <div><h3 className="!font-sans text-[17px] font-bold">{d.name}</h3><p className="text-sm text-muted">{d.description}</p></div>
              {typeof d.doctors === "number" && <span className="chip shrink-0">{d.doctors} {d.doctors === 1 ? "doctor" : "doctors"}</span>}
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export function FeaturedDoctors() {
  const { data, loading, error, reload } = useApi("/api/doctors/featured");
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {loading ? Array.from({ length: 3 }).map((_, i) => <DoctorCardSkeleton key={i} />) : data?.data?.map((d) => <DoctorCard key={d._id} doctor={d} />)}
      {!loading && !data?.data?.length && <p className="text-muted">Verified specialists will appear here soon.</p>}
    </div>
  );
}

const STEPS = [
  ["Find a doctor", "Search by specialty, city or fee."],
  ["Pick a slot", "See real, guaranteed time slots."],
  ["Instant payment", "Pay securely by card with Stripe."],
  ["Get consultation", "Visit in person or join by video."],
];
export function HowItWorksBand() {
  return (
    <section className="mt-24 bg-deep py-16 text-[var(--on-deep)]">
      <div className="container-x">
        <h2 className="text-3xl md:text-4xl">How CareSync works</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <span className="text-sm font-bold text-[#a8e6c5]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 !font-sans text-xl font-bold">{t}</h3>
              <p className="mt-1 text-sm text-[#c4d3c8]">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  { q: "I booked a neurologist for my mother in under five minutes. The slot was confirmed right after payment.", n: "Farhana K.", r: "Patient, Dhaka" },
  { q: "The AI assistant sent me to a dermatologist, and I had a video visit the same evening. No waiting rooms.", n: "Tanvir H.", r: "Patient, Chattogram" },
  { q: "My schedule, patient queue and earnings are all in one place. Prescriptions go out before the patient logs off.", n: "Dr. Nusrat Jahan", r: "Pediatrician, Sylhet" },
];
export function TrustSection() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((p) => (p + 1) % TESTIMONIALS.length), 7000);
    return () => clearInterval(t);
  }, []);
  const t = TESTIMONIALS[i];
  return (
    <section className="container-x mt-20 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
      <div className="grid gap-4 sm:grid-cols-3">
        {[["10,000+", "Consultations"], ["98.4%", "Satisfaction"], ["24/7", "AI triage guidance"]].map(([n, l]) => (
          <div key={l} className="card flex min-h-[150px] flex-col justify-between p-5">
            <p className="serif text-4xl font-bold text-brand">{n}</p><p className="text-sm text-muted">{l}</p>
          </div>
        ))}
      </div>
      <figure className="card flex min-h-[200px] flex-col justify-between p-6" aria-live="polite">
        <blockquote className="serif text-lg font-semibold leading-snug">“{t.q}”</blockquote>
        <figcaption className="mt-5 flex items-center justify-between gap-3">
          <span className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-mint text-xs font-bold text-[var(--mint-ink)]">{t.n.replace("Dr. ", "").split(" ").map((x) => x[0]).join("")}</span>
            <span><span className="block text-sm font-semibold">{t.n}</span><span className="block text-xs text-muted">{t.r}</span></span>
          </span>
          <span className="flex gap-1.5">
            <button className="icon-btn !h-8 !w-8" onClick={() => setI((i + TESTIMONIALS.length - 1) % TESTIMONIALS.length)} aria-label="Previous testimonial"><ChevronLeft size={14} /></button>
            <button className="icon-btn !h-8 !w-8" onClick={() => setI((i + 1) % TESTIMONIALS.length)} aria-label="Next testimonial"><ChevronRight size={14} /></button>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="container-x mt-20">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-[24px] bg-deep p-8 text-[var(--on-deep)] md:p-10">
        <div><h2 className="text-3xl">Ready to see a specialist?</h2><p className="mt-2 text-[#c4d3c8]">Book a verified doctor in minutes.</p></div>
        <Link href="/doctors" className="btn btn-light">Find a specialist <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}

export const SectionTitle = ({ title, text, href, link }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
    <div><h2 className="text-3xl md:text-4xl">{title}</h2>{text && <p className="mt-2 text-muted">{text}</p>}</div>
    {href && <Link href={href} className="btn btn-ghost btn-sm">{link} <ArrowRight size={14} /></Link>}
  </div>
);
