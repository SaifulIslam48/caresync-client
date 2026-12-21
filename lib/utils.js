export const taka = (n) => `৳${Number(n || 0).toLocaleString("en-US")}`;

export const fmtTime = (t) => {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};
export const fmtDate = (d, opts = { weekday: "short", day: "numeric", month: "short", year: "numeric" }) => {
  if (!d) return "";
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-GB", opts);
};
export const fmtDateTime = (iso) => (iso ? new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "-");
export const monthLabel = (ym) => {
  if (!ym) return "";
  const [y, m] = ym.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-GB", { month: "short", year: "2-digit" });
};
export const todayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
export const initials = (name = "") => name.replace(/^Dr\.?\s+/i, "").split(" ").filter(Boolean).slice(0, 2).map((s) => s[0]?.toUpperCase()).join("") || "CS";
export const passwordError = (p) => (/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/.test(p || "") ? "" : "Use 6+ characters with an uppercase and a lowercase letter");
export const roleLabel = { admin: "Admin", operator: "Doctor", user: "Patient" };
export const dashboardPath = (role) => (role === "admin" ? "/dashboard/admin" : role === "operator" ? "/dashboard/operator" : "/dashboard/patient");
export const statusClass = (s) => ({ Pending: "b-pending", Confirmed: "b-confirmed", Completed: "b-completed", Cancelled: "b-cancelled", Paid: "b-confirmed", Unpaid: "b-pending", Failed: "b-cancelled", "In-Progress": "b-confirmed", approved: "b-confirmed", pending: "b-pending", rejected: "b-cancelled", Open: "b-pending", Closed: "b-completed", "In-Progress ": "b-confirmed" }[s] || "b-pending");
export const DEPARTMENTS = [
  { name: "Cardiology", description: "Heart and blood pressure" },
  { name: "Neurology", description: "Brain, nerves and migraine" },
  { name: "Pediatrics", description: "Child health and vaccines" },
  { name: "Dermatology", description: "Skin, hair and allergy" },
  { name: "Orthopedics", description: "Bones, joints and spine" },
  { name: "General Medicine", description: "Fever, infection and check-ups" },
];
