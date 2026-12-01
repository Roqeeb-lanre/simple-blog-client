import { useEffect, useState } from "react";
import { Navigate, NavLink, Outlet } from "react-router";
import {
  FaBookmark,
  FaChartPie,
  FaCog,
  FaFileAlt,
  FaNewspaper,
  FaPenNib,
  FaRegUserCircle,
  FaUsers,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useAuth } from "../../context/useAuth";
import { RoleBadge } from "./shared";

// Each menu item lists which roles can see it
const MENU = [
  { to: "/dashboard", label: "Overview", icon: FaChartPie, roles: ["user", "author", "admin"], end: true },
  { to: "/dashboard/articles", label: "My articles", icon: FaFileAlt, roles: ["author", "admin"] },
  { to: "/dashboard/write", label: "Write article", icon: FaPenNib, roles: ["author", "admin"] },
  { to: "/dashboard/saved", label: "Saved", icon: FaBookmark, roles: ["user", "author", "admin"] },
  { to: "/dashboard/admin/users", label: "Manage users", icon: FaUsers, roles: ["admin"], group: "Admin" },
  { to: "/dashboard/admin/articles", label: "All articles", icon: FaNewspaper, roles: ["admin"], group: "Admin" },
  { to: "/dashboard/settings", label: "Settings", icon: FaCog, roles: ["user", "author", "admin"] },
];

function DashboardLayout() {
  const { user, token, refreshUser } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  // Get the latest role from the server in case an admin changed it
  useEffect(() => {
    if (token) refreshUser().catch(() => {});
  }, [token, refreshUser]);

  if (!user) return <Navigate to="/login" replace />;

  const role = user.role || "user";
  const items = MENU.filter((m) => m.roles.includes(role));

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  const renderItem = (m) => (
    <NavLink key={m.to} to={m.to} end={m.end} className={linkClass} onClick={() => setMenuOpen(false)}>
      <m.icon className="shrink-0" /> {m.label}
    </NavLink>
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:flex-row md:px-6">
        {/* Sidebar */}
        <aside className="md:w-60 md:shrink-0">
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 md:sticky md:top-24">
            <div className="flex items-center gap-3">
              {user.photo ? (
                <img src={user.photo} alt={user.name} className="h-11 w-11 rounded-full object-cover" />
              ) : (
                <FaRegUserCircle className="h-11 w-11 text-slate-300" />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-slate-900">{user.name}</p>
                <RoleBadge role={role} />
              </div>
              <button
                className="text-xl text-slate-600 md:hidden"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle dashboard menu"
              >
                {menuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>

            <nav className={`${menuOpen ? "flex" : "hidden"} mt-4 flex-col gap-1 md:flex`}>
              {items.filter((m) => !m.group).map(renderItem)}
              {items.some((m) => m.group === "Admin") && (
                <>
                  <p className="mt-4 px-3 text-xs font-bold uppercase tracking-wide text-slate-400">
                    Admin
                  </p>
                  {items.filter((m) => m.group === "Admin").map(renderItem)}
                </>
              )}
            </nav>
          </div>
        </aside>

        {/* Page */}
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
