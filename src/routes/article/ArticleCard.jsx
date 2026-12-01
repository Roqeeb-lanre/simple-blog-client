import { Link } from "react-router";

const categoryColors = {
  technology: "bg-slate-100 text-slate-700",
  lifestyle: "bg-pink-100 text-pink-600",
  health: "bg-green-100 text-green-600",
  business: "bg-amber-100 text-amber-600",
  sports: "bg-indigo-100 text-indigo-600",
  other: "bg-slate-100 text-slate-600",
};

function ArticleCard({ article }) {
  const date = new Date(article.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const minutes = Math.max(1, Math.ceil((article.content || "").split(" ").length / 200));
  const tagColor = categoryColors[article.category] || categoryColors.other;

  // author is only an object once the server populates it with a user
  const author = typeof article.author === "object" ? article.author : null;

  return (
    <Link
      to={`/articles/${article.slug}`}
      className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      {article.coverImage ? (
        <img
          src={article.coverImage}
          alt={article.title}
          className="aspect-[4/3] w-full object-cover"
        />
      ) : (
        <div className="aspect-[4/3] w-full bg-gradient-to-br from-indigo-200 to-pink-200" />
      )}

      <div className="flex flex-1 flex-col p-5">
        {article.category && (
          <span
            className={`inline-block w-fit rounded-full px-3 py-1 text-xs font-semibold capitalize ${tagColor}`}
          >
            {article.category}
          </span>
        )}
        <h3 className="mt-3 text-xl font-bold leading-snug text-slate-900">
          {article.title}
        </h3>
        <p className="mt-2 line-clamp-4 text-sm text-slate-500">
          {article.excerpt || article.content}
        </p>

        <div className="mt-auto flex items-center gap-3 border-t border-slate-100 pt-4">
          {author?.photo ? (
            <img src={author.photo} alt={author.name} className="h-10 w-10 rounded-full object-cover" />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
              {(author?.name || "B").charAt(0).toUpperCase()}
            </div>
          )}
          <div className="text-xs text-slate-500">
            {author?.name && <p className="font-semibold text-slate-700">By {author.name}</p>}
            <p>
              {date} · {minutes} min read
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ArticleCard;