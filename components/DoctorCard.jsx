"use client";
import Link from "next/link";
import { useState } from "react";
import { BadgeCheck, Building2, Heart, MapPin, Video } from "lucide-react";
import { toast } from "sonner";
import Avatar from "./Avatar";
import { Stars } from "./ui";
import { useAuth } from "./AuthProvider";
import { api } from "@/lib/api";
import { taka } from "@/lib/utils";

export default function DoctorCard({ doctor: d, saved = false, onToggle }) {
  const { user } = useAuth();
  const [isSaved, setSaved] = useState(saved);
  const [busy, setBusy] = useState(false);

  const toggle = async () => {
    if (!user) return toast.info("Log in as a patient to save specialists");
    if (user.role !== "user") return toast.info("Only patients can save specialists");
    setBusy(true);
    try {
      const r = await api(`/api/wishlist/${d._id}`, { method: "POST" });
      setSaved(r.saved);
      toast.success(r.saved ? "Saved to your specialists" : "Removed from saved specialists");
      onToggle?.(d._id, r.saved);
    } catch (e) { toast.error(e.message); } finally { setBusy(false); }
  };

  return (
    <article className="card flex h-full flex-col p-5">
      <div className="flex items-start gap-4">
        <Avatar name={d.name} src={d.image} size={64} rounded="lg" />
        <div className="min-w-0 flex-1">
          <h3 className="flex items-center gap-1.5 text-lg"><span className="truncate">{d.name}</span>{d.badge && <BadgeCheck size={18} className="shrink-0 text-brand" aria-label="Verified" />}</h3>
          <p className="text-sm text-muted">{d.department}</p>
          <div className="mt-1"><Stars value={d.rating} count={d.ratingCount} /></div>
        </div>
        <button onClick={toggle} disabled={busy} className="icon-btn !h-9 !w-9 shrink-0" aria-label={isSaved ? "Remove from saved specialists" : "Save specialist"} aria-pressed={isSaved}>
          <Heart size={16} className={isSaved ? "fill-[var(--danger)] text-[var(--danger)]" : ""} />
        </button>
      </div>
      <ul className="mt-4 space-y-1.5 text-sm text-muted">
        <li className="flex items-center gap-2"><Building2 size={15} /><span className="truncate">{d.clinic || "Independent practice"}</span></li>
        <li className="flex items-center gap-2"><MapPin size={15} />{d.city}</li>
        <li className="flex items-center gap-2"><Video size={15} />{(d.modes || []).join(" · ") || "In-person"}</li>
      </ul>
      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <p><span className="serif text-xl font-bold">{taka(d.fee)}</span><span className="text-xs text-muted"> / visit</span></p>
        <div className="flex gap-2">
          <Link href={`/doctors/${d._id}`} className="btn btn-ghost btn-sm">Profile</Link>
          <Link href={`/doctors/${d._id}#book`} className="btn btn-primary btn-sm">Book</Link>
        </div>
      </div>
    </article>
  );
}

export const DoctorCardSkeleton = () => (
  <div className="card h-[270px] p-5"><div className="skeleton h-16 w-full" /><div className="skeleton mt-5 h-4 w-3/4" /><div className="skeleton mt-3 h-4 w-1/2" /></div>
);
