"use client";
import { CalendarCheck, Star, Users, Wallet } from "lucide-react";
import { ErrorBox, PageHead, Skeleton, StatCard } from "@/components/ui";
import { MonthlyBars, money } from "@/components/Charts";
import { useApi } from "@/lib/useApi";
import { useAuth } from "@/components/AuthProvider";
import { Badge } from "@/components/ui";

export default function Analytics() {
  const { data, loading, error, reload } = useApi("/api/analytics/operator");
  const { profile } = useAuth();
  return (
    <>
      <PageHead title="Analytics & earnings" subtitle="Live figures from your confirmed and completed consultations." />
      {profile && profile.status !== "approved" && (
        <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl bg-[var(--warn-bg)] p-4 text-sm text-[var(--warn-ink)]">
          <Badge value={profile.status} /> Your profile is {profile.status === "pending" ? "awaiting admin verification" : "not approved"}. You can create slots and appear in search once it is approved.
        </div>
      )}
      {error ? <ErrorBox message={error} onRetry={reload} /> : loading ? <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-[116px]" />)}</div> : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total appointments" value={data.totals.appointments} icon={CalendarCheck} />
            <StatCard label="Revenue generated" value={money(data.totals.revenue)} icon={Wallet} />
            <StatCard label="Unique patients" value={data.totals.uniquePatients} icon={Users} />
            <StatCard label="Average rating" value={data.rating.avgRating ? data.rating.avgRating.toFixed(1) : "–"} icon={Star} hint={`${data.rating.reviews} review${data.rating.reviews === 1 ? "" : "s"}`} />
          </div>
          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <section className="card p-6"><h2 className="mb-4 text-xl">Monthly appointments</h2><MonthlyBars rows={data.monthly} valueKey="appointments" empty="Appointments will chart here once patients book." /></section>
            <section className="card p-6"><h2 className="mb-4 text-xl">Monthly revenue</h2><MonthlyBars rows={data.monthly} valueKey="revenue" format={money} empty="Revenue will chart here once you complete visits." /></section>
          </div>
        </>
      )}
    </>
  );
}
