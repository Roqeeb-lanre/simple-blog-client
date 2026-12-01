import { useState } from "react";
import toast from "react-hot-toast";
import { FaRegUserCircle, FaSearch, FaTrashAlt } from "react-icons/fa";
import { useAuth } from "../../context/useAuth";
import { PageHeader, Loading, ErrorNote } from "./shared";
import { useApi, useApiData, formatDate, ROLE_STYLES } from "./dashboardUtils";

function AdminUsers() {
  const { user: me } = useAuth();
  const api = useApi();
  const { data, error, loading, setData } = useApiData("/users");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [busyId, setBusyId] = useState(null);

  const update = async (u, changes, message) => {
    setBusyId(u._id);
    try {
      const json = await api(`/users/${u._id}`, { method: "PATCH", body: changes });
      setData((list) => list.map((x) => (x._id === u._id ? json.data : x)));
      toast.success(message);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (u) => {
    if (!window.confirm(`Delete ${u.name}'s account? This cannot be undone.`)) return;
    setBusyId(u._id);
    try {
      await api(`/users/${u._id}`, { method: "DELETE" });
      setData((list) => list.filter((x) => x._id !== u._id));
      toast.success("User deleted");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const users = (data || []).filter((u) => {
    const q = search.toLowerCase();
    const matches = (u.name || "").toLowerCase().includes(q) || (u.email || "").toLowerCase().includes(q);
    return matches && (roleFilter === "all" || (u.role || "user") === roleFilter);
  });

  const counts = (data || []).reduce((acc, u) => {
    const r = u.role || "user";
    acc[r] = (acc[r] || 0) + 1;
    return acc;
  }, {});

  return (
    <>
      <PageHeader title="Manage users" subtitle="Change roles, deactivate accounts or remove users." />

      {/* Role filter chips */}
      <div className="mb-4 flex flex-wrap gap-2">
        {["all", "user", "author", "admin"].map((r) => (
          <button
            key={r}
            onClick={() => setRoleFilter(r)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
              roleFilter === r ? "bg-indigo-600 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
            }`}
          >
            {r === "all" ? "All" : ROLE_STYLES[r].label + "s"} ({r === "all" ? (data || []).length : counts[r] || 0})
          </button>
        ))}
      </div>

      <div className="relative mb-4">
        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-4 outline-none focus:border-indigo-500"
        />
      </div>

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorNote message={error} />
      ) : (
        <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">User</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3 text-right">Articles</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Joined</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => {
                const isMe = u._id === me._id;
                const active = u.isActive !== false;
                const busy = busyId === u._id;
                return (
                  <tr key={u._id} className={`hover:bg-slate-50 ${active ? "" : "opacity-60"}`}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        {u.photo ? (
                          <img src={u.photo} alt="" className="h-9 w-9 rounded-full object-cover" />
                        ) : (
                          <FaRegUserCircle className="h-9 w-9 text-slate-300" />
                        )}
                        <div className="min-w-0">
                          <p className="truncate font-medium text-slate-900">
                            {u.name} {isMe && <span className="text-xs text-slate-400">(you)</span>}
                          </p>
                          <p className="truncate text-slate-500">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <select
                        value={u.role || "user"}
                        disabled={isMe || busy}
                        onChange={(e) =>
                          update(u, { role: e.target.value }, `${u.name} is now ${ROLE_STYLES[e.target.value].label.toLowerCase()}`)
                        }
                        className="rounded-lg border border-slate-200 bg-white px-2 py-1 outline-none focus:border-indigo-500 disabled:opacity-60"
                        title={isMe ? "You can't change your own role" : "Change role"}
                      >
                        <option value="user">Reader</option>
                        <option value="author">Author</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td className="px-5 py-3 text-right text-slate-600">{u.articles?.length || 0}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
                        }`}
                      >
                        {active ? "Active" : "Deactivated"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-slate-500">{formatDate(u.createdAt)}</td>
                    <td className="px-5 py-3">
                      {!isMe && (
                        <div className="flex items-center justify-end gap-3">
                          <button
                            disabled={busy}
                            onClick={() =>
                              update(u, { isActive: !active }, active ? `${u.name} deactivated` : `${u.name} reactivated`)
                            }
                            className="text-sm font-semibold text-indigo-600 hover:underline disabled:opacity-50"
                          >
                            {active ? "Deactivate" : "Activate"}
                          </button>
                          <button
                            disabled={busy}
                            onClick={() => remove(u)}
                            className="text-slate-400 hover:text-red-500 disabled:opacity-50"
                            title="Delete user"
                          >
                            <FaTrashAlt />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {users.length === 0 && <p className="p-8 text-center text-slate-500">No users match.</p>}
        </div>
      )}
    </>
  );
}

export default AdminUsers;
