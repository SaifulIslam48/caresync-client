"use client";
import { CreditCard, Download } from "lucide-react";
import { toast } from "sonner";
import { downloadReceipt } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { Badge, Empty, ErrorBox, PageHead, Skeleton } from "@/components/ui";
import { fmtDateTime, taka } from "@/lib/utils";

export default function Payments() {
  const { data, loading, error, reload } = useApi("/api/payments/mine");
  const rows = data?.data || [];
  return (
    <>
      <PageHead title="Payment history" subtitle="Every transaction for your bookings, with downloadable PDF receipts." />
      {error ? <ErrorBox message={error} onRetry={reload} /> : loading ? <Skeleton className="h-64" /> : !rows.length ? (
        <Empty icon={CreditCard} title="No payments yet" text="Your transactions will appear here after you book a consultation." />
      ) : (
        <div className="card table-wrap">
          <table className="tbl">
            <thead><tr><th>Date</th><th>Consultation</th><th>Transaction ID</th><th>Amount</th><th>Status</th><th><span className="sr-only">Receipt</span></th></tr></thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p._id}>
                  <td className="whitespace-nowrap">{fmtDateTime(p.paidAt || p.createdAt)}</td>
                  <td>{p.appointment?.doctorName || "-"}<span className="block text-xs text-muted">{p.appointment?.department}</span></td>
                  <td className="font-mono text-xs">{p.tranId}</td>
                  <td className="font-semibold">{taka(p.amount)}</td>
                  <td><Badge value={p.status} /></td>
                  <td>{p.status === "Paid" && <button className="btn btn-ghost btn-sm" onClick={() => downloadReceipt(p._id, p.tranId).catch((e) => toast.error(e.message))}><Download size={14} /> PDF</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
