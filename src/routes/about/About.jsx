import { Link } from "react-router";
import { FiFeather, FiHeart, FiZap, FiUsers, FiChevronRight } from "react-icons/fi";
import { FaArrowRight } from "react-icons/fa";

const stats = [
  { value: "50+", label: "Articles Published" },
  { value: "10k+", label: "Monthly Readers" },
  { value: "5", label: "Contributors" },
];

const values = [
  {
    icon: FiFeather,
    title: "Authenticity",
    text: "We write from real experience. Every story is honest, personal, and grounded in truth.",
    box: "bg-indigo-100 text-indigo-600",
  },
  {
    icon: FiHeart,
    title: "Thoughtfulness",
    text: "We take time to think before we publish. Quality always beats quantity.",
    box: "bg-pink-100 text-pink-600",
  },
  {
    icon: FiZap,
    title: "Simplicity",
    text: "No fluff, no clickbait. Just clear ideas delivered in a way that respects your time.",
    box: "bg-yellow-100 text-yellow-600",
  },
  {
    icon: FiUsers,
    title: "Community",
    text: "We grow together. Our readers and contributors shape the direction of Bloggify.",
    box: "bg-green-100 text-green-600",
  },
];

function About() {
  return (
    <>
      {/* Banner */}
      <section
        className="relative bg-cover bg-center py-20 text-center"
        style={{ backgroundImage: "url('/about-banner.jpg')" }}
      >
        <div className="absolute inset-0 bg-slate-100/85" />
        <div className="relative">
          <h1 className="text-5xl font-extrabold text-slate-900">About Us</h1>
          <p className="mt-4 text-lg text-slate-700">
            Stories that inspire, inform, and make life a little brighter.
          </p>
          <div className="mt-5 flex items-center justify-center gap-2 text-sm font-medium text-indigo-600">
            <Link to="/" className="hover:underline">Home</Link>
            <FiChevronRight className="text-slate-400" />
            <span>About</span>
          </div>
        </div>
      </section>

      {/* Our story */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2">
        <img
          src="/about-story.jpg"
          alt="Our team working together"
          className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl"
        />

        <div>
          <h2 className="text-3xl font-extrabold text-slate-900">Our Story</h2>
          <p className="mt-5 leading-relaxed text-slate-600">
            Bloggify started as a simple side project, a place to share thoughts about
            productivity, travel, lifestyle, and technology. What began as a personal
            journal quickly grew into a community of curious readers.
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            Today, we publish weekly stories that are honest, practical, and human. No
            fluff, no clickbait, just real perspectives from writers who care about the
            craft.
          </p>

          <div className="mt-8 flex flex-wrap gap-10">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-4xl font-extrabold text-indigo-600">{s.value}</p>
                <p className="mt-1 text-sm text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we stand for */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl font-extrabold text-slate-900">
            What We Stand For
          </h2>
          <p className="mt-2 text-center text-slate-600">
            These four principles guide everything we publish.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-white p-7 shadow-sm">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-xl text-2xl ${v.box}`}
                >
                  <v.icon />
                </div>
                <h3 className="mt-6 text-xl font-bold text-slate-900">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-indigo-600 py-16 text-center text-white">
        <h2 className="text-4xl font-extrabold">Ready to dive into our stories?</h2>
        <p className="mt-3 text-lg text-indigo-100">
          Explore the latest posts and discover something new today.
        </p>
        <Link
          to="/articles"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-semibold text-indigo-600 hover:bg-indigo-50"
        >
          Explore Posts <FaArrowRight />
        </Link>
      </section>
    </>
  );
}

export default About;