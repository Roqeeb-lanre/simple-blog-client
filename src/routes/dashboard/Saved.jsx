import { useState } from "react";
import { Link } from "react-router";
import toast from "react-hot-toast";
import { FaBookmark, FaSearch } from "react-icons/fa";
import { useAuth } from "../../context/useAuth";
import { PageHeader, Loading, ErrorNote } from "./shared";
import { useApiData, capitalize } from "./dashboardUtils";

function Saved() {
  const { toggleSave } = useAuth();
  const { data, error, loading, setData } = useApiData("/users/me/saved");
  const [search, setSearch] = useState("");

  const handleUnsave = async (id) => {
    try {
      await toggleSave(id);
      setData((list) => list.filter((a) => a._id !== id));
      toast.success("Removed from saved");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const list = (data || []).filter((a) => (a.title || "").toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <PageHeader title="Saved articles" subtitle="Articles you bookmarked to read later." />

      <div className="relative mb-4">
        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search saved articles..."
          className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-4 outline-none focus:border-indigo-500"
        />
      </div>

      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorNote message={error} />
      ) : list.length === 0 ? (
        <div className="rounded-2xl bg-white p-10 text-center text-slate-500 shadow-sm ring-1 ring-slate-100">
          {(data || []).length === 0 ? (
            <>
              Nothing saved yet. Open any article and click <strong>Save</strong>.{" "}
              <Link to="/articles" className="font-semibold text-indigo-600 hover:underline">
                Browse articles
              </Link>
            </>
          ) : (
            "No saved articles match your search."
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((a) => (
            <div key={a._id} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
              <Link to={`/articles/${a.slug}`}>
                {a.coverImage ? (
                  <img src={a.coverImage} alt={a.title} className="aspect-video w-full object-cover" />
                ) : (
                  <div className="aspect-video w-full bg-gradient-to-br from-indigo-200 to-pink-200" />
                )}
              </Link>
              <div className="flex flex-1 flex-col p-4">
                <span className="text-xs font-bold uppercase text-indigo-600">{capitalize(a.category)}</span>
                <Link to={`/articles/${a.slug}`} className="mt-1 font-semibold text-slate-900 hover:text-indigo-600">
                  {a.title}
                </Link>
                <div className="mt-auto flex items-center justify-between pt-4 text-sm text-slate-500">
                  <span>{a.author?.name || "Bloggify Team"}</span>
                  <button
                    onClick={() => handleUnsave(a._id)}
                    className="text-indigo-600 hover:text-slate-400"
                    title="Remove from saved"
                    aria-label={`Unsave ${a.title}`}
                  >
                    <FaBookmark />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default Saved;
