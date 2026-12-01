import { Link } from "react-router";
import {
  FaBookmark,
  FaEye,
  FaFileAlt,
  FaPenNib,
  FaUserPlus,
  FaUsers,
  FaCalendarAlt,
  FaEdit,
} from "react-icons/fa";
import { useAuth } from "../../context/useAuth";
import { StatCard, Panel, PageHeader, Loading, ErrorNote, RoleBadge, StatusBadge } from "./shared";
import { useApiData, formatDate, capitalize, primaryButton } from "./dashboardUtils";

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

// Horizontal bars, e.g. articles per category
function BarList({ rows }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.label}>
          <div className="mb-1 flex justify-between text-sm">
            <span className="font-medium text-slate-700">{r.label}</span>
            <span className="text-slate-500">{r.value}</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100">
            <div
              className="h-2 rounded-full bg-indigo-500"
              style={{ width: `${(r.value / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

function ReaderOverview({ user }) {
  const saved = useApiData("/users/me/saved");
  const list = saved.data || [];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={<FaBookmark />} label="Saved articles" value={saved.loading ? "…" : list.length} />
        <StatCard icon={<FaCalendarAlt />} label="Member since" value={formatDate(user.createdAt) || "–"} />
        <StatCard icon={<FaUsers />} label="Your role" value="Reader" hint="Ask an admin to become an author" />
      </div>

      <div className="mt-6">
        <Panel
          title="Recently saved"
          action={
            <Link to="/dashboard/saved" className="text-sm font-semibold text-indigo-600 hover:underline">
              View all
            </Link>
          }
        >
          {saved.loading ? (
            <Loading />
          ) : list.length === 0 ? (
            <p className="text-slate-500">
              Nothing saved yet.{" "}
              <Link to="/articles" className="font-semibold text-indigo-600 hover:underline">
                Browse articles
              </Link>
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {list.slice(0, 5).map((a) => (
                <li key={a._id} className="py-3">
                  <Link to={`/articles/${a.slug}`} className="font-medium text-slate-900 hover:text-indigo-600">
                    {a.title}
                  </Link>
                  <p className="text-sm text-slate-500">{capitalize(a.category)}</p>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}

function AuthorOverview() {
  const mine = useApiData("/articles/mine");
  const saved = useApiData("/users/me/saved");

  if (mine.loading) return <Loading />;
  if (mine.error) return <ErrorNote message={mine.error} />;

  const articles = mine.data || [];
  const published = articles.filter((a) => a.status !== "draft");
  const drafts = articles.length - published.length;
  const views = articles.reduce((sum, a) => sum + (a.views || 0), 0);
  const saves = articles.reduce((sum, a) => sum + (a.saves || 0), 0);
  const top = [...published].sort((a, b) => b.views - a.views).slice(0, 5);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={<FaFileAlt />} label="Published" value={published.length} hint={`${drafts} draft${drafts === 1 ? "" : "s"}`} />
        <StatCard icon={<FaEye />} label="Total views" value={views} />
        <StatCard icon={<FaBookmark />} label="Times saved" value={saves} hint="By readers" />
        <StatCard
          icon={<FaEye />}
          label="Avg. views / article"
          value={published.length ? Math.round(views / published.length) : 0}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel
          title="Top articles"
          action={
            <Link to="/dashboard/articles" className="text-sm font-semibold text-indigo-600 hover:underline">
              Manage
            </Link>
          }
        >
          {top.length === 0 ? (
            <p className="text-slate-500">
              No published articles yet.{" "}
              <Link to="/dashboard/write" className="font-semibold text-indigo-600 hover:underline">
                Write one
              </Link>
            </p>
          ) : (
            <BarList rows={top.map((a) => ({ label: a.title, value: a.views }))} />
          )}
        </Panel>

        <Panel title="Recent activity">
          {articles.length === 0 ? (
            <p className="text-slate-500">Your articles will show here.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {articles.slice(0, 5).map((a) => (
                <li key={a._id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-900">{a.title}</p>
                    <p className="text-sm text-slate-500">{formatDate(a.createdAt)}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <StatusBadge status={a.status} />
                    <Link to={`/dashboard/edit/${a.slug}`} className="text-slate-400 hover:text-indigo-600" aria-label="Edit">
                      <FaEdit />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      {!saved.loading && (saved.data || []).length > 0 && (
        <p className="mt-6 text-sm text-slate-500">
          You also have {saved.data.length} saved article{saved.data.length === 1 ? "" : "s"}.{" "}
          <Link to="/dashboard/saved" className="font-semibold text-indigo-600 hover:underline">
            Open saved
          </Link>
        </p>
      )}
    </>
  );
}

function AdminOverview() {
  const stats = useApiData("/users/stats");

  if (stats.loading) return <Loading />;
  if (stats.error) return <ErrorNote message={stats.error} />;

  const { users, articles, topArticles, recentUsers } = stats.data;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={<FaUsers />}
          label="Total users"
          value={users.total}
          hint={`${users.roles.author} authors · ${users.roles.admin} admins`}
        />
        <StatCard icon={<FaUserPlus />} label="New this week" value={users.newThisWeek} hint={`${users.inactive} deactivated`} />
        <StatCard icon={<FaFileAlt />} label="Articles" value={articles.total} hint={`${articles.drafts} drafts`} />
        <StatCard icon={<FaEye />} label="Total views" value={articles.views} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Articles by category">
          <BarList rows={articles.byCategory.map((c) => ({ label: capitalize(c.category), value: c.count }))} />
        </Panel>

        <Panel title="Users by role">
          <BarList
            rows={[
              { label: "Readers", value: users.roles.user },
              { label: "Authors", value: users.roles.author },
              { label: "Admins", value: users.roles.admin },
            ]}
          />
        </Panel>

        <Panel
          title="Most viewed articles"
          action={
            <Link to="/dashboard/admin/articles" className="text-sm font-semibold text-indigo-600 hover:underline">
              All articles
            </Link>
          }
        >
          <ul className="divide-y divide-slate-100">
            {topArticles.map((a) => (
              <li key={a._id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <Link to={`/articles/${a.slug}`} className="block truncate font-medium text-slate-900 hover:text-indigo-600">
                    {a.title}
                  </Link>
                  <p className="text-sm text-slate-500">{a.author?.name || "Unknown author"}</p>
                </div>
                <span className="flex shrink-0 items-center gap-1 text-sm text-slate-500">
                  <FaEye /> {a.views || 0}
                </span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel
          title="Newest members"
          action={
            <Link to="/dashboard/admin/users" className="text-sm font-semibold text-indigo-600 hover:underline">
              Manage users
            </Link>
          }
        >
          <ul className="divide-y divide-slate-100">
            {recentUsers.map((u) => (
              <li key={u._id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate font-medium text-slate-900">{u.name}</p>
                  <p className="truncate text-sm text-slate-500">{u.email}</p>
                </div>
                <div className="shrink-0 text-right">
                  <RoleBadge role={u.role} />
                  <p className="mt-1 text-xs text-slate-400">{formatDate(u.createdAt)}</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}

function Overview() {
  const { user } = useAuth();
  const role = user.role || "user";
  const canWrite = role === "author" || role === "admin";

  return (
    <>
      <PageHeader
        title={`${greeting()}, ${user.name.split(" ")[0]} 👋`}
        subtitle={
          role === "admin"
            ? "Here's what's happening across Bloggify."
            : role === "author"
              ? "Here's how your writing is doing."
              : "Your reading space on Bloggify."
        }
        action={
          canWrite && (
            <Link to="/dashboard/write" className={primaryButton}>
              <FaPenNib /> Write article
            </Link>
          )
        }
      />
      {role === "admin" ? <AdminOverview /> : role === "author" ? <AuthorOverview /> : <ReaderOverview user={user} />}
    </>
  );
}

export default Overview;
