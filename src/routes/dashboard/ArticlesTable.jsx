import { useState } from "react";
import { Link } from "react-router";
import toast from "react-hot-toast";
import { FaEdit, FaExternalLinkAlt, FaPenNib, FaSearch, FaTrashAlt } from "react-icons/fa";
import { PageHeader, Loading, ErrorNote, StatusBadge } from "./shared";
import { useApi, useApiData, formatDate, capitalize, primaryButton } from "./dashboardUtils";

// mode "mine" = the author's own articles, "all" = every article (admin)
function ArticlesTable({ mode }) {
  const isAdminView = mode === "all";
  const { data, error, loading, setData } = useApiData(isAdminView ? "/articles?all=true" : "/articles/mine");
  const api = useApi();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const handleDelete = async (article) => {
    if (!window.confirm(`Delete "${article.title}"? This cannot be undone.`)) return;
    try {
      await api(`/articles/${article.slug}`, { method: "DELETE" });
      setData((list) => list.filter((a) => a._id !== article._id));
      toast.success("Article deleted");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const articles = (data || []).filter((a) => {
    const q = search.toLowerCase();
    const matchesSearch =
      (a.title || "").toLowerCase().includes(q) ||
      (isAdminView && (a.author?.name || "").toLowerCase().includes(q));
    const aStatus = a.status === "draft" ? "draft" : "published";
    return matchesSearch && (status === "all" || aStatus === status);
  });

  return (
    <>
      <PageHeader
        title={isAdminView ? "All articles" : "My articles"}
        subtitle={
          isAdminView
            ? "Every article on Bloggify, including drafts. You can edit or delete any of them."
            : "Everything you've written, with how readers are responding."
        }
        action={
          <Link to="/dashboard/write" className={primaryButton}>
            <FaPenNib /> Write article
          </Link>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isAdminView ? "Search by title or author..." : "Search by title..."}
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-4 outline-none focus:border-indigo-500"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2 outline-none focus:border-indigo-500"
        >
          <option value="all">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Drafts</option>
        </select>
      </div>

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorNote message={error} />
      ) : articles.length === 0 ? (
        <div className="rounded-2xl bg-white p-10 text-center text-slate-500 shadow-sm ring-1 ring-slate-100">
          {(data || []).length === 0 ? "No articles yet." : "No articles match your search."}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Title</th>
                {isAdminView && <th className="px-5 py-3">Author</th>}
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3 text-right">Views</th>
                {!isAdminView && <th className="px-5 py-3 text-right">Saves</th>}
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {articles.map((a) => (
                <tr key={a._id} className="hover:bg-slate-50">
                  <td className="max-w-xs truncate px-5 py-3 font-medium text-slate-900">{a.title}</td>
                  {isAdminView && <td className="px-5 py-3 text-slate-600">{a.author?.name || "—"}</td>}
                  <td className="px-5 py-3">
                    <StatusBadge status={a.status} />
                  </td>
                  <td className="px-5 py-3 text-slate-600">{capitalize(a.category)}</td>
                  <td className="px-5 py-3 text-right text-slate-600">{a.views || 0}</td>
                  {!isAdminView && <td className="px-5 py-3 text-right text-slate-600">{a.saves || 0}</td>}
                  <td className="whitespace-nowrap px-5 py-3 text-slate-500">{formatDate(a.createdAt)}</td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-3 text-slate-400">
                      <Link to={`/articles/${a.slug}`} className="hover:text-indigo-600" title="View">
                        <FaExternalLinkAlt />
                      </Link>
                      <Link to={`/dashboard/edit/${a.slug}`} className="hover:text-indigo-600" title="Edit">
                        <FaEdit />
                      </Link>
                      <button onClick={() => handleDelete(a)} className="hover:text-red-500" title="Delete">
                        <FaTrashAlt />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default ArticlesTable;
