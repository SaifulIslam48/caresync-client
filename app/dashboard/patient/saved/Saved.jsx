"use client";
import Link from "next/link";
import { Heart } from "lucide-react";
import DoctorCard, { DoctorCardSkeleton } from "@/components/DoctorCard";
import { Empty, ErrorBox, PageHead } from "@/components/ui";
import { useApi } from "@/lib/useApi";

export default function Saved() {
  const { data, loading, error, reload, setData } = useApi("/api/wishlist");
  const rows = data?.data || [];
  return (
    <>
      <PageHead title="Saved specialists" subtitle="Bookmark doctors from any card for quick booking later." />
      {error ? <ErrorBox message={error} onRetry={reload} /> : loading ? <div className="grid gap-5 sm:grid-cols-2"><DoctorCardSkeleton /><DoctorCardSkeleton /></div> : !rows.length ? (
        <Empty icon={Heart} title="No saved specialists" text="Tap the heart on a doctor’s card to save them here." action={<Link href="/doctors" className="btn btn-primary">Browse specialists</Link>} />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{rows.map((d) => <DoctorCard key={d._id} doctor={d} saved onToggle={(id, saved) => !saved && setData({ data: rows.filter((x) => x._id !== id) })} />)}</div>
      )}
    </>
  );
}
