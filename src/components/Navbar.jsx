import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Coffee, Menu as MenuIcon, X } from "lucide-react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FAF8F5]/95 backdrop-blur-md border-b border-stone-200/90">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-extrabold text-[#1C1410] tracking-tight shrink-0"
        >
          <span className="w-9 h-9 rounded-xl bg-amber-700 text-white inline-flex items-center justify-center shadow-xs">
            <Coffee className="w-5 h-5" />
          </span>
          <span>The Urban Cafe</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-semibold transition ${
                  isActive
                    ? "text-amber-700"
                    : "text-stone-700 hover:text-[#1C1410]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <Link
            to="/reservation"
            className="px-5 py-2.5 rounded-xl bg-[#1C1410] text-white text-sm font-semibold hover:bg-amber-800 transition"
          >
            Book a Table
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="md:hidden p-2 rounded-xl border border-stone-300 text-[#1C1410] hover:bg-stone-100 transition cursor-pointer"
        >
          {open ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden w-full bg-[#FAF8F5] border-t border-stone-200">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 space-y-3">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block py-2 text-base font-semibold ${
                    isActive ? "text-amber-700" : "text-stone-800"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2">
              <Link
                to="/reservation"
                onClick={() => setOpen(false)}
                className="block w-full text-center px-5 py-3 rounded-xl bg-[#1C1410] text-white text-sm font-semibold hover:bg-amber-800 transition"
              >
                Book a Table
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}