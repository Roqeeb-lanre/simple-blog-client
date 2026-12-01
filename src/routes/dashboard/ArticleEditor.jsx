import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import toast from "react-hot-toast";
import { FaArrowLeft, FaEye, FaPen } from "react-icons/fa";
import { API_URL } from "../../api.js";
import { useAuth } from "../../context/useAuth";
import { inputClass, FieldError } from "../auth/AuthCard";
import { Loading, ErrorNote, StatusBadge } from "./shared";
import { useApi, capitalize, primaryButton, secondaryButton } from "./dashboardUtils";

const EMPTY = { title: "", category: "", coverImage: "", excerpt: "", content: "" };

// Used for both "Write article" (no slug) and "Edit article" (/dashboard/edit/:slug)
function ArticleEditor() {
  const { slug } = useParams();
  const isEdit = Boolean(slug);
  const { user } = useAuth();
  const api = useApi();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loaded, setLoaded] = useState({ slug: null, article: null, error: "" });
  const [preview, setPreview] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({ defaultValues: EMPTY });

  useEffect(() => {
    fetch(`${API_URL}/categories`)
      .then((res) => res.json())
      .then((json) => setCategories(Array.isArray(json.data) ? json.data : []))
      .catch(() => setCategories([]));
  }, []);

  // When editing, load the article and fill the form
  useEffect(() => {
    if (!isEdit) {
      reset(EMPTY);
      return;
    }
    let ignore = false;
    api(`/articles/${encodeURIComponent(slug)}`)
      .then((json) => {
        if (ignore) return;
        const a = json.data?.article ?? json.data;
        setLoaded({ slug, article: a, error: "" });
        reset({
          title: a.title || "",
          category: a.category || "",
          coverImage: a.coverImage || "",
          excerpt: a.excerpt || "",
          content: a.content || "",
        });
      })
      .catch((err) => !ignore && setLoaded({ slug, article: null, error: err.message }));
    return () => {
      ignore = true;
    };
  }, [isEdit, slug, api, reset]);

  // Warn before leaving the tab with unsaved changes
  useEffect(() => {
    if (!isDirty) return;
    const warn = (e) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [isDirty]);

  if (user.role !== "author" && user.role !== "admin") return <Navigate to="/dashboard" replace />;

  const values = watch();
  const words = values.content.trim() ? values.content.trim().split(/\s+/).length : 0;
  const minutes = Math.max(1, Math.ceil(words / 200));
  const existing = isEdit && loaded.slug === slug ? loaded.article : null;
  // Older articles have no status; they count as published
  const isPublished = Boolean(existing) && existing.status !== "draft";

  if (isEdit && loaded.slug !== slug) return <Loading />;
  if (isEdit && loaded.error) return <ErrorNote message={loaded.error} />;

  const save = (status) =>
    handleSubmit(async (form) => {
      try {
        const body = { ...form, status };
        const json = isEdit
          ? await api(`/articles/${encodeURIComponent(slug)}`, { method: "PATCH", body })
          : await api("/articles", { method: "POST", body });

        reset(form); // the form is no longer "dirty"
        const saved = json.data;
        if (status === "draft") {
          toast.success("Draft saved");
          navigate(`/dashboard/edit/${saved.slug}`, { replace: true });
        } else {
          toast.success(isEdit ? "Article updated" : "Article published!");
          navigate(`/articles/${saved.slug}`);
        }
      } catch (err) {
        toast.error(err.message);
      }
    });

  return (
    <>
      <Link to="/dashboard/articles" className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:underline">
        <FaArrowLeft /> My articles
      </Link>

      <div className="mt-3 mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-extrabold text-slate-900">{isEdit ? "Edit article" : "Write an article"}</h1>
          {existing && <StatusBadge status={existing.status} />}
        </div>
        <div className="flex rounded-full bg-slate-100 p-1 text-sm font-semibold">
          <button
            type="button"
            onClick={() => setPreview(false)}
            className={`flex items-center gap-2 rounded-full px-4 py-1.5 ${!preview ? "bg-white shadow-sm" : "text-slate-500"}`}
          >
            <FaPen /> Write
          </button>
          <button
            type="button"
            onClick={() => setPreview(true)}
            className={`flex items-center gap-2 rounded-full px-4 py-1.5 ${preview ? "bg-white shadow-sm" : "text-slate-500"}`}
          >
            <FaEye /> Preview
          </button>
        </div>
      </div>

      <form onSubmit={(e) => e.preventDefault()} noValidate>
        {/* Preview: roughly how the article page will look */}
        {preview && (
          <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
            {values.coverImage ? (
              <img src={values.coverImage} alt="" className="h-64 w-full object-cover" />
            ) : (
              <div className="h-40 bg-gradient-to-br from-indigo-200 to-pink-200" />
            )}
            <div className="p-8">
              {values.category && (
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase text-indigo-600">
                  {values.category}
                </span>
              )}
              <h2 className="mt-4 text-3xl font-extrabold text-slate-900">{values.title || "Untitled"}</h2>
              <p className="mt-2 text-sm text-slate-500">{minutes} min read</p>
              {values.excerpt && (
                <blockquote className="mt-6 border-l-4 border-indigo-200 pl-4 italic text-slate-600">
                  {values.excerpt}
                </blockquote>
              )}
              <div className="mt-6 whitespace-pre-line leading-8 text-slate-700">
                {values.content || <span className="text-slate-400">Nothing written yet.</span>}
              </div>
            </div>
          </article>
        )}

        <div className={`${preview ? "hidden" : "grid"} gap-6 lg:grid-cols-3`}>
          {/* Main column */}
          <div className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 lg:col-span-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Title</label>
              <input
                className={`${inputClass} text-lg font-semibold`}
                placeholder="A clear, catchy title"
                {...register("title", {
                  required: "Title is required",
                  maxLength: { value: 150, message: "Title must be 150 characters or less" },
                })}
              />
              <FieldError error={errors.title} />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-sm">
                <label className="font-medium text-slate-700">Content</label>
                <span className="text-slate-400">
                  {words} words · {minutes} min read
                </span>
              </div>
              <textarea
                rows={18}
                className={`${inputClass} leading-7`}
                placeholder="Write your article here..."
                {...register("content", { required: "Content is required" })}
              />
              <FieldError error={errors.content} />
            </div>
          </div>

          {/* Side column */}
          <div className="space-y-5">
            <div className="space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Category</label>
                <select className={inputClass} {...register("category", { required: "Pick a category" })}>
                  <option value="" disabled>
                    Choose a category
                  </option>
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {capitalize(c)}
                    </option>
                  ))}
                </select>
                <FieldError error={errors.category} />
              </div>

              <div>
                <div className="mb-1 flex justify-between text-sm">
                  <label className="font-medium text-slate-700">Short summary</label>
                  <span className={values.excerpt.length > 300 ? "text-red-500" : "text-slate-400"}>
                    {values.excerpt.length}/300
                  </span>
                </div>
                <textarea
                  rows={3}
                  className={inputClass}
                  placeholder="Shown on the article card"
                  {...register("excerpt", {
                    maxLength: { value: 300, message: "Summary must be 300 characters or less" },
                  })}
                />
                <FieldError error={errors.excerpt} />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Cover image URL</label>
                <input className={inputClass} placeholder="https://..." {...register("coverImage")} />
                {values.coverImage && (
                  <img
                    src={values.coverImage}
                    alt="Cover preview"
                    className="mt-3 aspect-video w-full rounded-lg object-cover"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                    onLoad={(e) => (e.currentTarget.style.display = "")}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          {isDirty && <span className="mr-auto text-sm text-amber-600">Unsaved changes</span>}
          <button type="button" disabled={isSubmitting} onClick={save("draft")} className={secondaryButton}>
            {isPublished ? "Unpublish (save as draft)" : "Save draft"}
          </button>
          <button type="button" disabled={isSubmitting} onClick={save("published")} className={primaryButton}>
            {isSubmitting ? "Saving..." : isPublished ? "Update article" : "Publish"}
          </button>
        </div>
      </form>
    </>
  );
}

export default ArticleEditor;
