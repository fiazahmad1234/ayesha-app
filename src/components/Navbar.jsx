import { Link, NavLink } from "react-router-dom";
import urbanCafeLogo from "../assets/urban-cafe-logo.jpeg";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Admin", to: "/admin" },
];

export default function Navbar() {
  return (
    <header className="w-full bg-[#FAF8F5] border-b border-stone-200/90 sticky top-0 z-40">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-[#1C1410] font-extrabold text-lg sm:text-xl tracking-tight shrink-0"
        >
          <img
            src={urbanCafeLogo}
            alt="The Urban Cafe Logo"
            className="w-10 h-10 rounded-xl object-contain bg-white border border-stone-200/90 p-0.5 shrink-0"
          />
          <span>The Urban Cafe</span>
        </Link>

        <nav className="flex items-center gap-5 sm:gap-7">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `text-xs sm:text-sm font-semibold transition ${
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

        <Link
          to="/reservation"
          className="px-4 py-2 rounded-xl bg-[#1C1410] hover:bg-amber-700 text-white text-xs sm:text-sm font-semibold transition shrink-0"
        >
          Book a Table
        </Link>
      </div>
    </header>
  );
}