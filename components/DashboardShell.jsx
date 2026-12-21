"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, CalendarClock, CalendarDays, CreditCard, Heart, LayoutDashboard, Layers, Settings, Stethoscope, Ticket, UserCheck, Users, Wallet } from "lucide-react";
import RequireRole from "./RequireRole";
import { useAuth } from "./AuthProvider";

const NAV = {
  user: [["/dashboard/patient", "My Appointments", CalendarDays], ["/dashboard/patient/payments", "Payment History", CreditCard], ["/dashboard/patient/saved", "Saved Specialists", Heart], ["/profile", "Profile Settings", Settings]],
  operator: [["/dashboard/operator", "Analytics & Earnings", Activity], ["/dashboard/operator/slots", "Manage Schedule", CalendarClock], ["/dashboard/operator/patients", "My Patients Queue", UserCheck], ["/profile", "Profile Settings", Settings]],
  admin: [["/dashboard/admin", "Overview", LayoutDashboard], ["/dashboard/admin/doctors", "Doctor Verification", Stethoscope], ["/dashboard/admin/users", "Users & Roles", Users], ["/dashboard/admin/appointments", "Appointments", CalendarDays], ["/dashboard/admin/transactions", "Transaction Audit", Wallet], ["/dashboard/admin/departments", "Departments", Layers], ["/dashboard/admin/tickets", "Support Tickets", Ticket]],
};

function Inner({ children }) {
  const { user } = useAuth();
  const pathname = usePathname();
  const items = NAV[user.role];
  return (
    <div className="container-x grid gap-8 py-10 lg:grid-cols-[240px_1fr]">
      <nav aria-label="Dashboard" className="flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-24 lg:h-fit lg:flex-col lg:overflow-visible lg:pb-0">
        {items.map(([href, label, Icon]) => {
          const on = pathname === href;
          return (
            <Link key={href} href={href} aria-current={on ? "page" : undefined} className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold no-underline ${on ? "bg-brand text-[var(--on-brand)]" : "hover:bg-surface2"}`}>
              <Icon size={17} />{label}
            </Link>
          );
        })}
      </nav>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export default function DashboardShell({ role, children }) {
  return <RequireRole roles={[role]}><Inner>{children}</Inner></RequireRole>;
}
