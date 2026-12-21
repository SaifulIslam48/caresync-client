"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, Stethoscope } from "lucide-react";
import DoctorCard, { DoctorCardSkeleton } from "@/components/DoctorCard";
import { Empty, ErrorBox, PageHead, Pagination } from "@/components/ui";
import { useApi } from "@/lib/useApi";
import { DEPARTMENTS } from "@/lib/utils";
import { useAuth } from "@/components/AuthProvider";

const KEYS = ["q", "department", "city", "mode", "minFee", "maxFee", "sort", "page"];

export default function DoctorsClient() {
  const router = useRouter();
  const sp = useSearchParams();
  const { user } = useAuth();
  const get = (k, d = "") => sp.get(k) || d;
  const [f, setF] = useState({ q: get("q"), city: get("city"), minFee: get("minFee"), maxFee: get("maxFee") });
  useEffect(() => { setF({ q: get("q"), city: get("city"), minFee: get("minFee"), maxFee: get("maxFee") });  }, [sp.toString()]);

  const query = { q: get("q"), department: get("department"), city: get("city"), mode: get("mode"), minFee: get("minFee"), maxFee: get("maxFee"), sort: get("sort", "rating"), page: get("page", "1"), limit: 9 };
  const { data, loading, error, reload } = useApi("/api/doctors", query);
  const wish = useApi("/api/wishlist", undefined, { skip: user?.role !== "user" });
  const savedIds = new Set((wish.data?.data || []).map((d) => d._id));
  const { data: deps } = useApi("/api/departments");
  const deptNames = deps?.data?.length ? deps.data.map((d) => d.name) : DEPARTMENTS.map((d) => d.name);

  const push = (patch) => {
    const next = new URLSearchParams(sp.toString());
    Object.entries({ page: "1", ...patch }).forEach(([k, v]) => (v && v !== "All" && v !== "Any" ? next.set(k, v) : next.delete(k)));
    router.push(`/doctors?${next.toString()}`);
  };
  const submit = (e) => { e.preventDefault(); push(f); };
  const clear = () => router.push("/doctors");
  const active = KEYS.filter((k) => k !== "page" && k !== "sort").some((k) => sp.get(k));

  return (
    <div className="container-x py-12">
      <PageHead title="Find specialists" subtitle="Search verified doctors by name, specialty, city or fee, then book a guaranteed slot." />
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <form onSubmit={submit} className="card h-fit space-y-4 p-5 lg:sticky lg:top-24">
          <h2 className="flex items-center gap-2 !font-sans text-base font-bold"><SlidersHorizontal size={16} /> Filters</h2>
          <div>
            <label className="lbl" htmlFor="q">Name, condition or clinic</label>
            <div className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" /><input id="q" className="field !pl-9" value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} placeholder="e.g. Cardiology" /></div>
          </div>
          <div>
            <label className="lbl" htmlFor="dep">Department</label>
            <select id="dep" className="field" value={get("department", "All")} onChange={(e) => push({ ...f, department: e.target.value })}>
              <option>All</option>{deptNames.map((n) => <option key={n}>{n}</option>)}
            </select>
          </div>
          <div><label className="lbl" htmlFor="city">City</label><input id="city" className="field" value={f.city} onChange={(e) => setF({ ...f, city: e.target.value })} placeholder="Dhaka" /></div>
          <div>
            <label className="lbl" htmlFor="mode">Consultation mode</label>
            <select id="mode" className="field" value={get("mode", "Any")} onChange={(e) => push({ ...f, mode: e.target.value })}>
              <option>Any</option><option>In-person</option><option>Online</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="lbl" htmlFor="min">Min fee (৳)</label><input id="min" type="number" min="0" className="field" value={f.minFee} onChange={(e) => setF({ ...f, minFee: e.target.value })} /></div>
            <div><label className="lbl" htmlFor="max">Max fee (৳)</label><input id="max" type="number" min="0" className="field" value={f.maxFee} onChange={(e) => setF({ ...f, maxFee: e.target.value })} /></div>
          </div>
          <button className="btn btn-primary w-full">Apply filters</button>
          {active && <button type="button" className="btn btn-ghost w-full" onClick={clear}>Clear all</button>}
        </form>

        <section aria-live="polite">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">{loading ? "Searching…" : `${data?.total ?? 0} specialist${data?.total === 1 ? "" : "s"} found`}</p>
            <label className="flex items-center gap-2 text-sm">Sort by
              <select className="field !w-auto !py-1.5" value={get("sort", "rating")} onChange={(e) => push({ ...f, sort: e.target.value })}>
                <option value="rating">Top rated</option><option value="fee_asc">Fee: low to high</option><option value="fee_desc">Fee: high to low</option><option value="newest">Newest</option>
              </select>
            </label>
          </div>
          {error ? <ErrorBox message={error} onRetry={reload} /> : loading ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <DoctorCardSkeleton key={i} />)}</div>
          ) : data?.data?.length ? (
            <>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{data.data.map((d) => <DoctorCard key={d._id + savedIds.has(d._id)} doctor={d} saved={savedIds.has(d._id)} />)}</div>
              <Pagination page={data.page} pages={data.pages} onChange={(p) => { push({ page: String(p) }); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
            </>
          ) : (
            <Empty icon={Stethoscope} title="No specialists match these filters" text="Try a different department, widen the fee range or clear your filters." action={<button className="btn btn-primary" onClick={clear}>Clear filters</button>} />
          )}
        </section>
      </div>
    </div>
  );
}
