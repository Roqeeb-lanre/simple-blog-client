import { API_URL } from "../../api.js";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa";
import ArticleCard from "../article/ArticleCard";

function Landing() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/articles/latest`)
      .then((res) => res.json())
      .then((json) => setArticles((json.data || []).slice(0, 4)))
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      {/* Hero */}
      <section
  className="relative bg-cover bg-center py-32 text-center"
  style={{ backgroundImage: "url('/Hero.jpg')" }}
>
         <div className="absolute inset-0 bg-white/30" />
        <div className="relative">
          <h1 className="text-4xl font-extrabold text-slate-900">
            Ideas. Stories. Perspectives.
          </h1>
          <p className="mt-3 text-xl text-slate-800">A small blog with big thoughts.</p>
          <Link
            to="/articles"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Explore Posts <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* Latest posts */}
      <section className="mx-auto max-w-7xl px-6 pb-8 pt-8">
        <h2 className="mb-5 text-2xl font-extrabold text-slate-900">Latest Posts</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((a) => (
            <ArticleCard key={a._id} article={a} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Landing;