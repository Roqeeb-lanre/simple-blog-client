import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { useAuth } from "../context/useAuth";
import { FaBars, FaTimes, FaRegUserCircle } from "react-icons/fa";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/articles", label: "Articles" },
  { to: "/categories", label: "Categories" },
];

function NavBar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setOpen(false);
    toast.success("Logged out");
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `pb-1 text-sm font-medium border-b-2 transition-colors ${
      isActive
        ? "border-indigo-600 text-indigo-600"
        : "border-transparent text-slate-700 hover:text-indigo-600"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
     <nav className="flex w-full items-center justify-between px-8 py-4">
        <Link to="/" className="text-2xl font-extrabold text-indigo-600">
          Bloggify
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          {user ? (
            <>
              <Link
                to="/dashboard"
                title="Go to your dashboard"
                className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-indigo-600"
              >
                <FaRegUserCircle className="text-xl" /> {user.name}
              </Link>
              <button
                onClick={handleLogout}
                className="rounded-full border border-indigo-600 px-5 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-indigo-600"
              >
                <FaRegUserCircle className="text-xl" /> Login
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        <button
          className="text-2xl text-slate-700 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-3 border-t px-6 py-4 md:hidden">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setOpen(false)} className="text-sm font-medium">
                Dashboard ({user.name})
              </Link>
              <button onClick={handleLogout} className="text-left text-sm font-medium">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="text-sm font-medium">
                Login
              </Link>
              <Link to="/signup" onClick={() => setOpen(false)} className="text-sm font-medium">
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}

export default NavBar;