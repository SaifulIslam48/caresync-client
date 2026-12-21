"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CircleCheck, CircleX, Download, Undo2 } from "lucide-react";
import { toast } from "sonner";
import RequireRole from "./RequireRole";
import { api, downloadReceipt } from "@/lib/api";
import { fmtDate, fmtTime, taka } from "@/lib/utils";
import { Spinner } from "./ui";

const REASONS = {
  not_found: "We couldn’t find that payment.",
  invalid: "The payment could not be verified with the gateway. You have not been charged for this booking.",
  not_pending: "This appointment is no longer waiting for payment.",
  slot_taken: "Another patient confirmed this slot first. Your payment will be refunded; please choose another time.",
  failed: "The payment did not go through. Your slot has been released.",
  error: "Something went wrong while confirming your payment. If money was deducted, contact support with your transaction ID.",
};

function Shell({ tone, icon: Icon, title, text, children }) {
  const color = tone === "ok" ? "bg-mint text-[var(--mint-ink)]" : "bg-[var(--danger-bg)] text-[var(--danger)]";
  return (
    <div className="container-x grid min-h-[60vh] items-center py-14">
      <div className="card mx-auto w-full max-w-lg p-8 text-center">
        <span className={`mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full ${color}`}><Icon size={32} /></span>
        <h1 className="mt-5 text-3xl">{title}</h1>
        <p className="mt-3 text-muted">{text}</p>
        {children}
      </div>
    </div>
  );
}

function SuccessInner() {
  const tranId = useSearchParams().get("tranId");
  const [pay, setPay] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api("/api/payments/mine").then((d) => setPay(d.data.find((p) => p.tranId === tranId) || null)).catch((e) => toast.error(e.message)).finally(() => setLoading(false));
  }, [tranId]);
  const a = pay?.appointment;
  return (
    <Shell tone="ok" icon={CircleCheck} title="Payment confirmed" text="Your appointment is booked. A confirmation is now in your dashboard.">
      {loading ? <div className="mt-6 flex justify-center"><Spinner /></div> : pay && (
        <dl className="mt-6 space-y-2 rounded-xl bg-surface2 p-4 text-left text-sm">
          {a && <><Row k="Doctor" v={a.doctorName} /><Row k="Department" v={a.department} /><Row k="When" v={`${fmtDate(a.date)} · ${fmtTime(a.startTime)}`} /><Row k="Mode" v={a.mode} /></>}
          <Row k="Amount paid" v={taka(pay.amount)} /><Row k="Transaction ID" v={pay.tranId} />
        </dl>
      )}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/dashboard/patient" className="btn btn-primary">View my appointments</Link>
        {pay && <button className="btn btn-ghost" onClick={() => downloadReceipt(pay._id, pay.tranId).catch((e) => toast.error(e.message))}><Download size={16} /> Receipt (PDF)</button>}
      </div>
    </Shell>
  );
}
const Row = ({ k, v }) => <div className="flex justify-between gap-4"><dt className="text-muted">{k}</dt><dd className="break-all text-right font-semibold">{v}</dd></div>;

export function PaymentSuccess() { return <RequireRole roles={["user"]}><SuccessInner /></RequireRole>; }

export function PaymentFail() {
  const reason = useSearchParams().get("reason");
  return (
    <Shell tone="bad" icon={CircleX} title="Payment unsuccessful" text={REASONS[reason] || REASONS.failed}>
      <div className="mt-6 flex flex-wrap justify-center gap-3"><Link href="/doctors" className="btn btn-primary">Choose another slot</Link><Link href="/dashboard/patient" className="btn btn-ghost">My appointments</Link></div>
    </Shell>
  );
}
export function PaymentCancel() {
  return (
    <Shell tone="bad" icon={Undo2} title="Payment cancelled" text="You cancelled the payment, so nothing was charged. Your appointment stays pending until you pay or cancel it.">
      <div className="mt-6 flex flex-wrap justify-center gap-3"><Link href="/dashboard/patient" className="btn btn-primary">Go to my appointments</Link><Link href="/doctors" className="btn btn-ghost">Find specialists</Link></div>
    </Shell>
  );
}
