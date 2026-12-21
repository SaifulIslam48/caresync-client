"use client";
import { useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, X } from "lucide-react";
import { statusClass } from "@/lib/utils";

export const Spinner = ({ size = 18 }) => (
  <span style={{ width: size, height: size }} className="inline-block animate-spin rounded-full border-2 border-current border-t-transparent" role="status" aria-label="Loading" />
);

export const Skeleton = ({ className = "" }) => <div className={`skeleton ${className}`} />;

export const Badge = ({ value, label }) => <span className={`badge ${statusClass(value)}`}>{label || value}</span>;

export function Stars({ value = 0, count }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm font-semibold">
      <Star size={14} className="fill-[#e0a82e] text-[#e0a82e]" aria-hidden="true" />
      {value ? Number(value).toFixed(1) : "New"}
      {count ? <span className="font-normal text-muted">({count})</span> : null}
    </span>
  );
}

export function PageHead({ title, subtitle, children }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl md:text-4xl">{title}</h1>
        {subtitle && <p className="mt-2 max-w-xl text-muted">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

export function Empty({ icon: Icon, title, text, action }) {
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      {Icon && <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-[var(--mint-ink)]"><Icon size={22} /></span>}
      <h3 className="text-xl">{title}</h3>
      {text && <p className="mt-2 max-w-sm text-sm text-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorBox({ message, onRetry }) {
  return (
    <div className="card flex flex-col items-start gap-3 border-[var(--danger)] p-5">
      <p className="font-semibold text-[var(--danger)]">{message || "Something went wrong."}</p>
      {onRetry && <button className="btn btn-ghost btn-sm" onClick={onRetry}>Try again</button>}
    </div>
  );
}

export function Pagination({ page, pages, onChange }) {
  if (!pages || pages <= 1) return null;
  const nums = [];
  for (let i = 1; i <= pages; i++) if (i === 1 || i === pages || Math.abs(i - page) <= 1) nums.push(i);
  const out = [];
  nums.forEach((n, i) => { if (i && n - nums[i - 1] > 1) out.push("gap" + n); out.push(n); });
  return (
    <nav className="mt-8 flex items-center justify-center gap-1.5" aria-label="Pagination">
      <button className="icon-btn !h-9 !w-9" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page"><ChevronLeft size={16} /></button>
      {out.map((n) => typeof n === "string" ? <span key={n} className="px-1 text-muted">…</span> : (
        <button key={n} onClick={() => onChange(n)} aria-current={n === page ? "page" : undefined}
          className={`h-9 min-w-9 rounded-full px-3 text-sm font-semibold ${n === page ? "bg-brand text-[var(--on-brand)]" : "border border-line bg-surface hover:bg-surface2"}`}>{n}</button>
      ))}
      <button className="icon-btn !h-9 !w-9" disabled={page >= pages} onClick={() => onChange(page + 1)} aria-label="Next page"><ChevronRight size={16} /></button>
    </nav>
  );
}

export function Modal({ open, onClose, title, children, wide }) {
  useEffect(() => {
    if (!open) return;
    const h = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", h); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title} className={`card max-h-[92vh] w-full overflow-y-auto rounded-b-none p-6 sm:rounded-b-2xl ${wide ? "max-w-2xl" : "max-w-md"}`}>
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="text-2xl">{title}</h2>
          <button className="icon-btn !h-9 !w-9" onClick={onClose} aria-label="Close"><X size={16} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}


export function ConfirmModal({ open, title, text, confirmLabel = "Confirm", danger, busy, onConfirm, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-sm text-muted">{text}</p>
      <div className="mt-6 flex justify-end gap-2">
        <button className="btn btn-ghost" onClick={onClose} disabled={busy}>Keep it</button>
        <button className={`btn ${danger ? "btn-danger" : "btn-primary"}`} onClick={onConfirm} disabled={busy}>{busy ? <Spinner size={14} /> : confirmLabel}</button>
      </div>
    </Modal>
  );
}

export const Field = ({ label, error, children, hint }) => (
  <div>
    {label && <label className="lbl">{label}</label>}
    {children}
    {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
    {error && <p className="err" role="alert">{error}</p>}
  </div>
);

export const StatCard = ({ label, value, icon: Icon, hint }) => (
  <div className="card flex min-h-[116px] flex-col justify-between p-5">
    <div className="flex items-center justify-between text-sm text-muted">{label}{Icon && <Icon size={18} />}</div>
    <div><p className="serif text-3xl font-bold">{value}</p>{hint && <p className="text-xs text-muted">{hint}</p>}</div>
  </div>
);
