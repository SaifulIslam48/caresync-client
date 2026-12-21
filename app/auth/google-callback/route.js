import { NextResponse } from "next/server";
import { dashboardPath } from "@/lib/utils";

export const runtime = "nodejs";

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/+$/, "");

export async function POST(req) {
  const origin = req.nextUrl.origin;
  const fail = () => NextResponse.redirect(`${origin}/login?error=google`);
  let credential = null;
  let csrfField = null;
  try {
    const form = await req.formData();
    credential = form?.get("credential");
    csrfField = form?.get("g_csrf_token");
  } catch {
    try {
      const params = new URLSearchParams(await req.text());
      credential = params.get("credential");
      csrfField = params.get("g_csrf_token");
    } catch {}
  }
  const csrfCookie = /(?:^|;\s*)g_csrf_token=([^;]*)/.exec(req.headers.get("cookie") || "")?.[1];
  if (csrfField && csrfCookie && csrfField !== decodeURIComponent(csrfCookie)) return fail();
  if (!credential) return fail();
  try {
    const res = await fetch(`${API_URL}/api/auth/google`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ credential }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.token) return fail();
    const redirect = NextResponse.redirect(`${origin}${dashboardPath(data.user.role)}`);
    const cookies = res.headers.getSetCookie ? res.headers.getSetCookie() : (res.headers.get("set-cookie") ? [res.headers.get("set-cookie")] : []);
    for (const c of cookies) redirect.headers.append("set-cookie", c);
    return redirect;
  } catch {
    return fail();
  }
}
