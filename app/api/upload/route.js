import { NextResponse } from "next/server";

export const runtime = "nodejs";

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/+$/, "");

export async function POST(req) {
  const key = process.env.IMGBB_API_KEY;
  if (!key) return NextResponse.json({ message: "Image upload is not configured" }, { status: 500 });

  const authHeader = req.headers.get("authorization") || "";
  const cookie = req.headers.get("cookie") || "";
  if (!authHeader && !cookie) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  try {
    const me = await fetch(`${API_URL}/api/auth/me`, {
      headers: { ...(authHeader ? { Authorization: authHeader } : {}), ...(cookie ? { Cookie: cookie } : {}) },
      cache: "no-store",
    });
    if (!me.ok) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  } catch {
    return NextResponse.json({ message: "Could not verify session" }, { status: 502 });
  }

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ message: "No image file provided" }, { status: 400 });
  if (!file.type.startsWith("image/")) return NextResponse.json({ message: "Only image files are allowed" }, { status: 400 });
  if (file.size > 5 * 1024 * 1024) return NextResponse.json({ message: "Image must be smaller than 5 MB" }, { status: 400 });

  const fd = new FormData();
  fd.append("image", file);
  try {
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body: fd });
    const json = await res.json().catch(() => null);
    if (!res.ok || !json?.success) return NextResponse.json({ message: json?.error?.message || "Image upload failed" }, { status: 502 });
    return NextResponse.json({ url: json.data.url });
  } catch {
    return NextResponse.json({ message: "Could not reach ImgBB. Please try again." }, { status: 502 });
  }
}
