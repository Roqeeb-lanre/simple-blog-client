// Small components shared by the dashboard pages
import { ROLE_STYLES } from "./dashboardUtils";

export function RoleBadge({ role }) {
  const r = ROLE_STYLES[role] || ROLE_STYLES.user;
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${r.badge}`}>{r.label}</span>
  );
}

export function StatusBadge({ status }) {
  const draft = status === "draft";
  return (
    <span
      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        draft ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"
      }`}
    >
      {draft ? "Draft" : "Published"}
    </span>
  );
}

export function StatCard({ icon, label, value, hint }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className="rounded-lg bg-indigo-50 p-2 text-indigo-600">{icon}</span>
      </div>
      <p className="mt-3 text-3xl font-extrabold text-slate-900">{value ?? "–"}</p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

export function Panel({ title, action, children }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">{title}</h1>
        {subtitle && <p className="mt-1 text-slate-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Loading() {
  return <p className="py-10 text-center text-slate-500">Loading...</p>;
}

export function ErrorNote({ message }) {
  return <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{message}</p>;
}
