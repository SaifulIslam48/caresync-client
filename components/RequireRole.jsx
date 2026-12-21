"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";
import { dashboardPath } from "@/lib/utils";
import { Skeleton } from "./ui";


export default function RequireRole({ roles, children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const allowed = user && (!roles || roles.includes(user.role));

  useEffect(() => {
    if (loading) return;
    if (!user) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    else if (!allowed) router.replace(dashboardPath(user.role));
  }, [loading, user, allowed, router, pathname]);

  if (loading || !allowed) {
    return (
      <div className="container-x space-y-4 py-16">
        <Skeleton className="h-10 w-64" /><Skeleton className="h-40 w-full" /><Skeleton className="h-40 w-full" />
      </div>
    );
  }
  return children;
}
