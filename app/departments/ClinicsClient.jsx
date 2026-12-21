"use client";
import Link from "next/link";
import { Building2, MapPin } from "lucide-react";
import { DepartmentGrid } from "@/components/home/Sections";
import { PageHead, Skeleton } from "@/components/ui";
import { useApi } from "@/lib/useApi";

export default function ClinicsClient() {
  const { data, loading } = useApi("/api/doctors", { limit: 50, sort: "rating" });
  const clinics = new Map();
  (data?.data || []).forEach((d) => {
    if (!d.clinic) return;
    const k = `${d.clinic}|${d.city}`;
    const c = clinics.get(k) || { name: d.clinic, city: d.city, departments: new Set(), doctors: 0 };
    c.departments.add(d.department); c.doctors += 1; clinics.set(k, c);
  });
  return (
    <div className="container-x py-12">
      <PageHead title="Clinics & departments" subtitle="Choose a department to see its verified doctors, or browse the clinics where our specialists practise." />
      <DepartmentGrid />
      <h2 className="mb-6 mt-16 text-3xl">Partner clinics and hospitals</h2>
      {loading ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-32" />)}</div> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...clinics.values()].map((c) => (
            <Link key={c.name + c.city} href={`/doctors?q=${encodeURIComponent(c.name)}`} className="card flex min-h-[132px] flex-col justify-between p-5 no-underline hover:border-brand">
              <div className="flex items-start gap-3"><span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint text-[var(--mint-ink)]"><Building2 size={20} /></span><div><h3 className="!font-sans text-base font-bold">{c.name}</h3><p className="flex items-center gap-1 text-sm text-muted"><MapPin size={13} />{c.city}</p></div></div>
              <p className="text-sm text-muted">{c.doctors} specialist{c.doctors > 1 ? "s" : ""} · {[...c.departments].join(", ")}</p>
            </Link>
          ))}
          {!clinics.size && <p className="text-muted">Clinic listings will appear as specialists join.</p>}
        </div>
      )}
    </div>
  );
}
