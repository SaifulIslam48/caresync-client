"use client";
import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { useApi } from "@/lib/useApi";
import AdminTable from "@/components/AdminTable";
import { Badge, PageHead } from "@/components/ui";
import { fmtDate, fmtTime, taka } from "@/lib/utils";

export default function Appts() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const state = useApi("/api/admin/appointments", { status, page, limit: 10 });
  return (
    <>
      <PageHead title="All appointments" subtitle="Every booking across the platform.">
        <select className="field !w-auto" aria-label="Filter by status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}><option value="">All statuses</option>{["Pending", "Confirmed", "Completed", "Cancelled"].map((s) => <option key={s}>{s}</option>)}</select>
      </PageHead>
      <AdminTable state={state} page={page} setPage={setPage} icon={CalendarDays} empty="No appointments found" columns={[
        { label: "Patient", render: (a) => <span><span className="block font-semibold">{a.patient?.name || "–"}</span><span className="block text-xs text-muted">{a.patient?.email}</span></span> },
        { label: "Doctor", render: (a) => <span>{a.doctorName}<span className="block text-xs text-muted">{a.department}</span></span> },
        { label: "When", render: (a) => <span className="whitespace-nowrap">{fmtDate(a.date, { day: "numeric", month: "short", year: "numeric" })}<span className="block text-xs text-muted">{fmtTime(a.startTime)} · {a.mode}</span></span> },
        { label: "Fee", render: (a) => <span className="font-semibold">{taka(a.fee)}</span> },
        { label: "Status", render: (a) => <Badge value={a.status} /> },
      ]} />
    </>
  );
}
