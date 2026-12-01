import { API_URL } from "../../api.js";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { FiMonitor, FiFeather, FiHeart, FiTrendingUp, FiActivity, FiBookOpen } from "react-icons/fi";
import { FaArrowRight } from "react-icons/fa";
import PageBanner from "../../components/PageBanner";

const API = API_URL;

const details = {
  technology: {
    icon: FiMonitor,
    text: "Latest trends, tools, and ideas shaping the digital world.",
    card: "bg-purple-50",
    title: "text-purple-900",
    box: "bg-purple-100 text-purple-600",
    link: "text-purple-600",
  },
  lifestyle: {
    icon: FiFeather,
    text: "Tips and ideas for a simpler, happier everyday life.",
    card: "bg-green-50",
    title: "text-green-900",
    box: "bg-green-100 text-green-600",
    link: "text-green-600",
  },
  health: {
    icon: FiHeart,
    text: "Simple steps for a healthier mind, body, and life.",
    card: "bg-blue-50",
    title: "text-blue-900",
    box: "bg-blue-100 text-blue-600",
    link: "text-blue-600",
  },
  business: {
    icon: FiTrendingUp,
    text: "Smart ideas on money, work, and growing your career.",
    card: "bg-yellow-50",
    title: "text-yellow-900",
    box: "bg-yellow-100 text-yellow-600",
    link: "text-yellow-600",
  },
  sports: {
    icon: FiActivity,
    text: "Stories from the field, the court, and everything active.",
    card: "bg-red-50",
    title: "text-red-900",
    box: "bg-red-100 text-red-600",
    link: "text-red-500",
  },
  other: {
    icon: FiBookOpen,
    text: "Everything else worth reading, all in one place.",
    card: "bg-indigo-50",
    title: "text-indigo-900",
    box: "bg-indigo-100 text-indigo-600",
    link: "text-indigo-600",
  },
};

// Option A: image links
const images = {
  technology: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600",
  lifestyle: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600",
  business: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=600",
  health: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600",
  sports: "https://images.unsplash.com/photo-1777715330440-025d52e54435?w=600",
  other: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600",
};

function Categories() {
  const [categories, setCategories] = useState([]);
  const [counts, setCounts] = useState({});

  useEffect(() => {
    Promise.all([
      fetch(`${API}/categories`).then((res) => res.json()),
      fetch(`${API}/articles/counts`).then((res) => res.json()),
    ])
      .then(([categoriesJson, countsJson]) => {
  setCategories(categoriesJson.data || []);
  setCounts(Object.fromEntries((countsJson.data || []).map((c) => [c._id, c.count])));
})
      .catch((err) => console.log(err));
  }, []);

const countFor = (c) => counts[c] || 0;

  return (
    <>
      <PageBanner
        title="Categories"
        subtitle="Explore topics that inspire, inform, and make life a little brighter."
        current="Categories"
      />

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-3xl font-extrabold text-slate-900">Browse Categories</h2>
        <p className="mt-2 text-slate-600">
          Find articles by topic and dive into what interests you the most.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {categories.map((c) => {
            const d = details[c] || details.other;
            const count = countFor(c);

            return (
              <div key={c} className={`flex overflow-hidden rounded-2xl ${d.card}`}>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${d.box}`}
                    >
                      <d.icon />
                    </div>
                    <div>
                      <h3 className={`text-xl font-bold capitalize ${d.title}`}>{c}</h3>
                      <p className="text-sm text-slate-500">
                        {count} {count === 1 ? "article" : "articles"}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-slate-600">{d.text}</p>

                  <Link
                    to={`/articles?category=${c}`}
                    className={`mt-auto inline-flex items-center gap-2 pt-6 font-semibold ${d.link}`}
                  >
                    View Articles <FaArrowRight />
                  </Link>
                </div>

                <img
                  src={images[c] || `/category-${c}.jpg`}
                  alt={c}
                  onError={(e) => (e.currentTarget.style.display = "none")}
                  className="hidden w-2/5 object-cover sm:block"
                />
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default Categories;