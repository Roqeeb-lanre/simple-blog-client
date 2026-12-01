import { API_URL } from "../../api.js";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../../context/useAuth.js";
import ArticleCard from "./ArticleCard";

const CATEGORIES = ["all", "technology", "business", "health", "lifestyle", "sports"];

function ArticleList() {
  const { token } = useAuth();
  // Remember which token the list was fetched for; while it doesn't match, we're loading
  const [result, setResult] = useState({ token: undefined, articles: [] });
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    let ignore = false;
    const url = token
      ? `${API_URL}/articles`
      : `${API_URL}/articles/latest`;

    fetch(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then((res) => res.json())
      .then((json) => Array.isArray(json.data) ? json.data : [])
      .catch((err) => {
        console.log(err);
        return [];
      })
      .then((articles) => {
        if (!ignore) setResult({ token, articles });
      });

    return () => {
      ignore = true;
    };
  }, [token]);

  const loading = result.token !== token;
  const articles = loading ? [] : result.articles;

  const filtered = articles.filter((a) => {
    const matchesSearch = (a.title || "")
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory = category === "all" || a.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-3xl font-extrabold text-slate-900">Articles</h1>

      <input
        type="text"
        placeholder="Search articles..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mt-6 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
      />

      <div className="mt-4 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize ${
              category === c
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {!token && (
        <div className="mt-6 rounded-lg bg-indigo-50 p-4 text-indigo-800">
          You are seeing a few posts.{" "}
          <Link to="/login" className="font-semibold underline">
            Log in
          </Link>{" "}
          to read all articles.
        </div>
      )}

      {loading ? (
        <p className="mt-10 text-slate-500">Loading...</p>
      ) : filtered.length === 0 ? (
        <p className="mt-10 text-slate-500">No articles found.</p>
      ) : (
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((article) => (
            <ArticleCard key={article._id} article={article} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ArticleList;