"use client";
import { useState } from "react";
import { Users as UsersIcon } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { useAuth } from "@/components/AuthProvider";
import AdminTable from "@/components/AdminTable";
import Avatar from "@/components/Avatar";
import { Badge, PageHead } from "@/components/ui";
import { fmtDateTime } from "@/lib/utils";

export default function Users() {
  const { user: me } = useAuth();
  const [role, setRole] = useState("");
  const [page, setPage] = useState(1);
  const state = useApi("/api/admin/users", { role, page, limit: 10 });
  const change = async (u, next) => {
    try { await api(`/api/admin/users/${u._id}/role`, { method: "PATCH", body: { role: next } }); toast.success(`${u.name} is now ${next === "user" ? "a patient" : next === "operator" ? "a doctor" : "an admin"}`); state.reload(); }
    catch (e) { toast.error(e.message); }
  };
  return (
    <>
      <PageHead title="Users & roles" subtitle="Manage who can access patient, doctor and admin tools.">
        <select className="field !w-auto" aria-label="Filter by role" value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }}><option value="">All roles</option><option value="user">Patients</option><option value="operator">Doctors</option><option value="admin">Admins</option></select>
      </PageHead>
      <AdminTable state={state} page={page} setPage={setPage} icon={UsersIcon} empty="No users found" columns={[
        { label: "User", render: (u) => <span className="flex items-center gap-3"><Avatar name={u.name} src={u.image} size={36} /><span><span className="block font-semibold">{u.name}</span><span className="block text-xs text-muted">{u.email}</span></span></span> },
        { label: "Joined", render: (u) => <span className="whitespace-nowrap">{fmtDateTime(u.createdAt)}</span> },
        { label: "Status", render: (u) => u.suspended ? <Badge value="Cancelled" label="Suspended" /> : <Badge value="Confirmed" label="Active" /> },
        { label: "Role", render: (u) => <select className="field !w-auto !py-1.5" aria-label={`Role for ${u.name}`} value={u.role} disabled={u._id === me._id} onChange={(e) => change(u, e.target.value)}><option value="user">Patient</option><option value="operator">Doctor</option><option value="admin">Admin</option></select> },
      ]} />
    </>
  );
}
