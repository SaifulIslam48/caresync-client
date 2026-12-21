"use client";
import { Ticket } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { Badge, Empty, ErrorBox, PageHead, Skeleton } from "@/components/ui";
import { fmtDateTime } from "@/lib/utils";

export default function Tickets() {
  const { data, loading, error, reload } = useApi("/api/admin/tickets");
  const set = async (t, status) => {
    try { await api(`/api/admin/tickets/${t._id}`, { method: "PATCH", body: { status } }); toast.success(`Ticket marked ${status}`); reload(); }
    catch (e) { toast.error(e.message); }
  };
  const rows = data?.data || [];
  return (
    <>
      <PageHead title="Support tickets" subtitle="Messages submitted from the contact page." />
      {error ? <ErrorBox message={error} onRetry={reload} /> : loading ? <Skeleton className="h-64" /> : !rows.length ? <Empty icon={Ticket} title="No tickets yet" text="Patient and doctor messages will appear here." /> : (
        <ul className="space-y-4">
          {rows.map((t) => (
            <li key={t._id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="!font-sans text-base font-bold">{t.subject}</h2><p className="text-xs text-muted">{t.name} · {t.email} · {fmtDateTime(t.createdAt)}</p></div><div className="flex items-center gap-2"><Badge value={t.status} /><select className="field !w-auto !py-1.5" aria-label="Change status" value={t.status} onChange={(e) => set(t, e.target.value)}><option>Open</option><option>In-Progress</option><option>Closed</option></select></div></div>
              <p className="mt-3 whitespace-pre-wrap text-sm text-muted">{t.message}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
