import { API_URL } from "../../api.js";
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { FaArrowLeft, FaTag, FaCalendarAlt, FaClock, FaBookmark, FaRegBookmark } from "react-icons/fa";
import { useAuth } from "../../context/useAuth";

const API = API_URL;

function ArticleDetail() {
  const { slug } = useParams();
  const { user, token, toggleSave } = useAuth();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  // Remember which slug the result belongs to; while it doesn't match, we're loading
  const [result, setResult] = useState({ slug: null, article: null, error: "" });

  useEffect(() => {
    let ignore = false;

    fetch(`${API}/articles/${encodeURIComponent(slug)}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then((res) => res.json())
      .then((json) => {
        if (ignore) return;
        if (json.status === "success") {
          setResult({ slug, article: json.data?.article ?? json.data, error: "" });
        } else {
          setResult({ slug, article: null, error: json.message || "Article not found" });
        }
      })
      .catch(() => {
        if (!ignore) setResult({ slug, article: null, error: "Could not reach the server" });
      });

    return () => {
      ignore = true;
    };
  }, [slug, token]);

  const isCurrent = result.slug === slug;
  const article = isCurrent ? result.article : null;
  const error = isCurrent ? result.error : "";

  if (error) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <p className="text-lg text-red-600">{error}</p>
        <Link to="/articles" className="mt-4 inline-block text-indigo-600 underline">
          Back to Articles
        </Link>
      </section>
    );
  }

  if (!article) {
    return <p className="py-20 text-center text-slate-500">Loading...</p>;
  }

  const date = new Date(article.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const minutes = Math.max(1, Math.ceil((article.content || "").split(/\s+/).length / 200));

  // author is only an object once the server populates it with a user
  const author = typeof article.author === "object" && article.author ? article.author : null;
  const authorName = author?.name || "Bloggify Team";

  const isSaved = (user?.savedArticles || []).map(String).includes(String(article._id));

  const handleSave = async () => {
    if (!user) {
      toast("Log in to save articles");
      navigate("/login");
      return;
    }
    setSaving(true);
    try {
      const nowSaved = await toggleSave(article._id);
      toast.success(nowSaved ? "Saved to your dashboard" : "Removed from saved");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative h-[28rem] overflow-hidden bg-gradient-to-br from-indigo-300 to-pink-300">
        {article.coverImage && (
          <img
            src={article.coverImage}
            alt={article.title}
            onError={(e) => (e.currentTarget.style.display = "none")}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/60" />

        <Link
          to="/articles"
          className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow hover:bg-slate-50 md:left-16"
        >
          <FaArrowLeft /> Back to Articles
        </Link>
      </section>

      {/* Article card */}
      <article className="relative z-10 mx-auto -mt-24 max-w-3xl rounded-3xl bg-white p-8 shadow-xl md:p-12">
        {article.category && (
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-indigo-600">
            <FaTag /> {article.category}
          </span>
        )}

        <h1 className="mt-5 text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">
          {article.title}
        </h1>

        {/* Author row */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="flex items-center gap-3">
            {author?.photo ? (
              <img
                src={author.photo}
                alt={authorName}
                className="h-12 w-12 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-600">
                {authorName.charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <p className="font-semibold text-slate-900">{authorName}</p>
              <p className="text-sm text-slate-500">Writer at Bloggify</p>
            </div>
          </div>

          <div className="flex items-center gap-5 text-sm text-slate-600">
            <span className="flex items-center gap-2">
              <FaCalendarAlt className="text-indigo-400" /> {date}
            </span>
            <span className="flex items-center gap-2">
              <FaClock className="text-indigo-400" /> {minutes} min read
            </span>
            <button
              onClick={handleSave}
              disabled={saving}
              className={`flex items-center gap-2 rounded-full border px-4 py-1.5 font-semibold transition disabled:opacity-60 ${
                isSaved
                  ? "border-indigo-600 bg-indigo-600 text-white hover:bg-indigo-700"
                  : "border-indigo-200 text-indigo-600 hover:bg-indigo-50"
              }`}
            >
              {isSaved ? <FaBookmark /> : <FaRegBookmark />} {isSaved ? "Saved" : "Save"}
            </button>
          </div>
        </div>

        {/* Excerpt */}
        {article.excerpt && (
          <blockquote className="mt-8 border-l-4 border-indigo-200 pl-5 text-xl italic leading-relaxed text-slate-600">
            {article.excerpt}
          </blockquote>
        )}

        {/* Body */}
        <div className="mt-8 whitespace-pre-line text-lg leading-8 text-slate-700">
          {article.content}
        </div>

        {/* Tags */}
        {article.category && (
          <div className="mt-10 flex items-center gap-3 border-t border-slate-100 pt-6">
            <span className="font-bold text-slate-900">Tags:</span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
              #{article.category}
            </span>
          </div>
        )}
      </article>

      <div className="h-16" />
    </>
  );
}

export default ArticleDetail;