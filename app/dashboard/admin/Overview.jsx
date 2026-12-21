"use client";
import { CalendarCheck, Users, Wallet, Receipt } from "lucide-react";
import { ErrorBox, PageHead, Skeleton, StatCard } from "@/components/ui";
import { MonthlyBars, money } from "@/components/Charts";
import { useApi } from "@/lib/useApi";
import { roleLabel } from "@/lib/utils";

export default function Overview() {
  const { data, loading, error, reload } = useApi("/api/analytics/admin");
  return (
    <>
      <PageHead title="Platform overview" subtitle="Revenue, users, active appointments and the busiest specialties." />
      {error ? <ErrorBox message={error} onRetry={reload} /> : loading ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-[116px]" />)}</div> : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total platform revenue" value={money(data.revenue.total)} icon={Wallet} />
            <StatCard label="Paid transactions" value={data.revenue.transactions} icon={Receipt} />
            <StatCard label="Total users" value={data.totalUsers} icon={Users} hint={data.usersByRole.map((u) => `${u.count} ${roleLabel[u.role]?.toLowerCase()}s`).join(" · ")} />
            <StatCard label="Active appointments" value={data.activeAppointments} icon={CalendarCheck} />
          </div>
          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <section className="card p-6"><h2 className="mb-4 text-xl">Monthly revenue</h2><MonthlyBars rows={data.monthlyRevenue} valueKey="revenue" format={money} empty="Revenue will chart here after the first paid booking." /></section>
            <section className="card p-6">
              <h2 className="mb-4 text-xl">Top specialties</h2>
              {data.topSpecialties.length ? (
                <ol className="space-y-3">{data.topSpecialties.map((s, i) => (
                  <li key={s.department} className="flex items-center justify-between gap-3 rounded-xl bg-surface2 px-4 py-3 text-sm"><span className="font-semibold">{i + 1}. {s.department}</span><span className="text-muted">{s.appointments} visits · {money(s.revenue)}</span></li>
                ))}</ol>
              ) : <p className="py-10 text-center text-sm text-muted">No consultations yet.</p>}
            </section>
          </div>
        </>
      )}
    </>
  );
}
