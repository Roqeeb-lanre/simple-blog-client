import { FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="mx-auto max-w-6xl px-6 pb-6 pt-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-indigo-400">Bloggify</h2>
            <p className="mt-2 max-w-sm text-sm text-slate-400">
              Sharing stories that inspire, inform, and make life a little brighter.
            </p>
          </div>

          <div className="flex gap-5 text-xl">
            <FaTwitter className="cursor-pointer hover:text-indigo-400" />
            <FaInstagram className="cursor-pointer hover:text-indigo-400" />
            <FaLinkedin className="cursor-pointer hover:text-indigo-400" />
            <FaYoutube className="cursor-pointer hover:text-indigo-400" />
          </div>
        </div>

        <div className="mt-8 border-t border-slate-700 pt-4 text-right text-xs text-slate-400">
          © {new Date().getFullYear()} Bloggify. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;