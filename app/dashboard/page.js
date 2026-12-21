"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import RequireRole from "@/components/RequireRole";
import { dashboardPath } from "@/lib/utils";

function Go() {
  const { user } = useAuth(); const router = useRouter();
  useEffect(() => { router.replace(dashboardPath(user.role)); }, [user, router]);
  return null;
}
export default function Page() { return <RequireRole><Go /></RequireRole>; }
