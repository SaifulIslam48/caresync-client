"use client";
import { useRef, useState } from "react";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import Avatar from "./Avatar";
import { Spinner } from "./ui";
import { uploadToImgBB } from "@/lib/api";

export default function ImageInput({ value, onChange, name }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const pick = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast.error("Choose an image file");
    setBusy(true);
    try { onChange(await uploadToImgBB(file)); toast.success("Photo uploaded"); }
    catch (err) { toast.error(err.message); } finally { setBusy(false); e.target.value = ""; }
  };
  return (
    <div className="flex items-center gap-3">
      <Avatar name={name} src={value} size={48} />
      <input className="field" value={value} onChange={(e) => onChange(e.target.value)} placeholder="https://example.com/photo.jpg" />
      <input ref={ref} type="file" accept="image/*" hidden onChange={pick} />
      <button type="button" className="btn btn-ghost shrink-0" onClick={() => ref.current?.click()} disabled={busy}>{busy ? <Spinner size={14} /> : <Upload size={16} />} Upload</button>
    </div>
  );
}
