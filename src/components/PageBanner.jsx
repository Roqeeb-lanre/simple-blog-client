import { Link } from "react-router";
import { FiChevronRight } from "react-icons/fi";

function PageBanner({ title, subtitle, current }) {
  return (
    <section
      className="relative bg-cover bg-center py-20 text-center"
      style={{ backgroundImage: "url('/about-banner.jpg')" }}
    >
      <div className="absolute inset-0 bg-slate-100/85" />
      <div className="relative">
        <h1 className="text-5xl font-extrabold text-slate-900">{title}</h1>
        <p className="mt-4 text-lg text-slate-700">{subtitle}</p>
        <div className="mt-5 flex items-center justify-center gap-2 text-sm font-medium">
          <Link to="/" className="text-slate-600 hover:underline">Home</Link>
          <FiChevronRight className="text-slate-400" />
          <span className="text-indigo-600">{current}</span>
        </div>
      </div>
    </section>
  );
}

export default PageBanner;