"use client";
import { useState } from "react";
import { BadgeCheck, ExternalLink, Stethoscope } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import Avatar from "@/components/Avatar";
import { Badge, ConfirmModal, Empty, ErrorBox, PageHead, Skeleton } from "@/components/ui";
import { taka } from "@/lib/utils";

const TABS = [["pending", "Pending"], ["approved", "Approved"], ["rejected", "Rejected"], ["", "All"]];

export default function Doctors() {
  const [status, setStatus] = useState("pending");
  const { data, loading, error, reload } = useApi("/api/admin/doctors", { status });
  const [confirm, setConfirm] = useState(null);
  const [busy, setBusy] = useState(false);
  const rows = data?.data || [];

  const run = async (path, body, msg) => {
    setBusy(true);
    try { await api(`/api/admin/doctors/${path}`, { method: "PATCH", body }); toast.success(msg); setConfirm(null); reload(); }
    catch (e) { toast.error(e.message); } finally { setBusy(false); }
  };

  return (
    <>
      <PageHead title="Doctor verification" subtitle="Review applications, inspect credentials and manage specialist accounts." />
      <div className="mb-5 flex flex-wrap gap-2" role="tablist">{TABS.map(([k, l]) => <button key={l} role="tab" aria-selected={status === k} onClick={() => setStatus(k)} className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${status === k ? "border-brand bg-brand text-[var(--on-brand)]" : "border-line bg-surface"}`}>{l}</button>)}</div>
      {error ? <ErrorBox message={error} onRetry={reload} /> : loading ? <Skeleton className="h-64" /> : !rows.length ? (
        <Empty icon={Stethoscope} title="No doctors in this list" text="New applications will show up here for review." />
      ) : (
        <ul className="space-y-4">
          {rows.map((d) => (
            <li key={d._id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Avatar name={d.name} src={d.image} size={52} rounded="lg" />
                  <div><h2 className="flex items-center gap-1.5 !font-sans text-lg font-bold">{d.name}{d.badge && <BadgeCheck size={17} className="text-brand" aria-label="Verified" />}</h2><p className="text-sm text-muted">{d.department} · {d.city}{d.clinic ? ` · ${d.clinic}` : ""}</p><p className="text-xs text-muted">{d.user?.email}</p></div>
                </div>
                <div className="flex gap-2"><Badge value={d.status} />{d.suspended && <Badge value="Cancelled" label="Suspended" />}</div>
              </div>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-4">
                <div><dt className="text-muted">Registration</dt><dd className="font-semibold">{d.registrationNo || "–"}</dd></div>
                <div><dt className="text-muted">Fee</dt><dd className="font-semibold">{taka(d.fee)}</dd></div>
                <div><dt className="text-muted">Experience</dt><dd className="font-semibold">{d.experience ? `${d.experience} yrs` : "–"}</dd></div>
                <div><dt className="text-muted">License</dt><dd>{d.licenseUrl ? <a href={d.licenseUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-brand">View document <ExternalLink size={13} /></a> : <span className="text-muted">Not provided</span>}</dd></div>
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                {d.status !== "approved" && <button className="btn btn-primary btn-sm" onClick={() => run(`${d._id}/review`, { action: "approve" }, `${d.name} approved and verified`)}>Approve</button>}
                {d.status !== "rejected" && <button className="btn btn-danger btn-sm" onClick={() => setConfirm({ d, kind: "reject" })}>Reject</button>}
                {d.status === "approved" && <button className="btn btn-ghost btn-sm" onClick={() => run(`${d._id}/badge`, { badge: !d.badge }, d.badge ? "Verification badge removed" : "Verification badge granted")}>{d.badge ? "Remove badge" : "Grant badge"}</button>}
                <button className="btn btn-ghost btn-sm" onClick={() => d.suspended ? run(`${d._id}/suspend`, { suspended: false }, "Account reactivated") : setConfirm({ d, kind: "suspend" })}>{d.suspended ? "Reactivate" : "Suspend"}</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <ConfirmModal open={!!confirm} danger busy={busy} onClose={() => setConfirm(null)}
        title={confirm?.kind === "reject" ? "Reject this application?" : "Suspend this account?"}
        text={confirm?.kind === "reject" ? `${confirm?.d.name} will be hidden from patients and cannot create slots.` : `${confirm?.d.name} will be unable to log in and removed from search until reactivated.`}
        confirmLabel={confirm?.kind === "reject" ? "Reject" : "Suspend"}
        onConfirm={() => confirm.kind === "reject" ? run(`${confirm.d._id}/review`, { action: "reject" }, "Application rejected") : run(`${confirm.d._id}/suspend`, { suspended: true }, "Account suspended")} />
    </>
  );
}
