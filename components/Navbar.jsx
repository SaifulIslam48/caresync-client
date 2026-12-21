"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, ChevronDown, LayoutDashboard, LogOut, Menu, Settings, X } from "lucide-react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import Avatar from "./Avatar";
import { useAuth } from "./AuthProvider";
import { dashboardPath, roleLabel } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/doctors", label: "Find Specialists" },
  { href: "/departments", label: "Clinics & Departments" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/ai-assistant", label: "AI Health Assistant" },
];

export default function Navbar() {
  const { user, loading, signOut } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const ref = useRef(null);

  useEffect(() => { setOpen(false); setMenu(false); }, [pathname]);
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setMenu(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const active = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const dash = user ? dashboardPath(user.role) : "/login";
  const secondLabel = user?.role === "operator" ? "Schedule Queue" : user?.role === "admin" ? "All Appointments" : "My Appointments";
  const secondHref = user?.role === "operator" ? "/dashboard/operator/patients" : user?.role === "admin" ? "/dashboard/admin/appointments" : "/dashboard/patient";

  const logout = async () => { await signOut(); router.push("/"); };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-[var(--bg)]/90 backdrop-blur">
      <div className="container-x flex h-[68px] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-sm font-medium no-underline transition-colors hover:bg-surface2 ${active(l.href) ? "bg-mint text-[var(--mint-ink)]" : ""}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {loading ? <div className="skeleton h-10 w-24" /> : user ? (
            <div className="relative" ref={ref}>
              <button onClick={() => setMenu((m) => !m)} className="flex items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1 pr-3" aria-haspopup="menu" aria-expanded={menu}>
                <Avatar name={user.name} src={user.image} size={32} />
                <span className="hidden text-left leading-tight sm:block">
                  <span className="block max-w-[110px] truncate text-[13px] font-semibold">{user.name}</span>
                  <span className="block text-[11px] text-muted">{roleLabel[user.role]}</span>
                </span>
                <ChevronDown size={14} />
              </button>
              {menu && (
                <div role="menu" className="card absolute right-0 mt-2 w-64 overflow-hidden p-2 shadow-lg">
                  <div className="flex items-center gap-3 px-3 py-2">
                    <Avatar name={user.name} src={user.image} size={40} />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{user.name}</p>
                      <span className="chip !py-0.5">{roleLabel[user.role]}</span>
                    </div>
                  </div>
                  <hr className="my-1 border-line" />
                  <MenuLink href={dash} icon={LayoutDashboard}>Dashboard</MenuLink>
                  <MenuLink href={secondHref} icon={CalendarDays}>{secondLabel}</MenuLink>
                  <MenuLink href="/profile" icon={Settings}>Profile Settings</MenuLink>
                  <button onClick={logout} role="menuitem" className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-[var(--danger)] hover:bg-surface2"><LogOut size={16} /> Logout</button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost hidden sm:inline-flex">Login</Link>
              <Link href="/register" className="btn btn-primary">Register</Link>
            </>
          )}
          <button className="icon-btn nav-hamburger" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="container-x flex flex-col gap-1 border-t border-line pb-4 pt-3 lg:hidden" aria-label="Mobile">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={`rounded-xl px-3 py-2.5 text-[15px] font-medium no-underline ${active(l.href) ? "bg-mint text-[var(--mint-ink)]" : "hover:bg-surface2"}`}>{l.label}</Link>
          ))}
          {!user && !loading && <Link href="/login" className="rounded-xl px-3 py-2.5 text-[15px] font-medium no-underline hover:bg-surface2">Login</Link>}
        </nav>
      )}
    </header>
  );
}

function MenuLink({ href, icon: Icon, children }) {
  return (
    <Link href={href} role="menuitem" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium no-underline hover:bg-surface2">
      <Icon size={16} /> {children}
    </Link>
  );
}
