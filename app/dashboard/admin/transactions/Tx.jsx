"use client";
import { useState } from "react";
import { Wallet } from "lucide-react";
import { toast } from "sonner";
import { downloadReceipt } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import AdminTable from "@/components/AdminTable";
import { Badge, PageHead } from "@/components/ui";
import { fmtDateTime, taka } from "@/lib/utils";

export default function Tx() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const state = useApi("/api/admin/transactions", { status, page, limit: 10 });
  return (
    <>
      <PageHead title="Transaction audit" subtitle="All Stripe payment records and their outcomes.">
        <select className="field !w-auto" aria-label="Filter by status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}><option value="">All statuses</option>{["Paid", "Unpaid", "Failed", "Cancelled"].map((s) => <option key={s}>{s}</option>)}</select>
      </PageHead>
      <AdminTable state={state} page={page} setPage={setPage} icon={Wallet} empty="No transactions found" columns={[
        { label: "Date", render: (p) => <span className="whitespace-nowrap">{fmtDateTime(p.paidAt || p.createdAt)}</span> },
        { label: "Patient", render: (p) => <span>{p.patient?.name || "–"}<span className="block text-xs text-muted">{p.patient?.email}</span></span> },
        { label: "Transaction ID", render: (p) => <span className="font-mono text-xs">{p.tranId}</span> },
        { label: "Gateway", render: (p) => p.gateway },
        { label: "Amount", render: (p) => <span className="font-semibold">{taka(p.amount)}</span> },
        { label: "Status", render: (p) => <span><Badge value={p.status} />{p.note && <span className="mt-1 block max-w-[220px] text-xs text-muted">{p.note}</span>}</span> },
        { label: "Receipt", render: (p) => p.status === "Paid" ? <button className="btn btn-ghost btn-sm" onClick={() => downloadReceipt(p._id, p.tranId).catch((e) => toast.error(e.message))}>PDF</button> : null },
      ]} />
    </>
  );
}
