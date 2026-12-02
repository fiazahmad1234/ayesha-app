import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import urbanCafeLogo from "../assets/urban-cafe-logo.jpeg";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Admin", to: "/admin" },
    { label: "Order", to: "/self-order" },

];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="w-full bg-[#FAF8F5] border-b border-stone-200/90 sticky top-0 z-40">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={closeMenu}
          className="inline-flex items-center gap-2.5 text-[#1C1410] font-extrabold text-lg sm:text-xl tracking-tight shrink-0"
        >
          <img
            src={urbanCafeLogo}
            alt="The Urban Cafe Logo"
            className="w-10 h-10 rounded-xl object-contain bg-white border border-stone-200/90 p-0.5 shrink-0"
          />
          <span>The Urban Cafe</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-7">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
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

        {/* Desktop CTA + Mobile Responsive Toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#1C1410] hover:bg-amber-700 text-white text-xs sm:text-sm font-semibold transition shrink-0"
          >
            Book a Table
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 rounded-xl bg-[#F6F1EA] hover:bg-amber-100 text-[#1C1410] transition cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF8F5] border-t border-stone-200/90 px-4 py-4 space-y-2">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${
                    isActive
                      ? "bg-amber-100 text-amber-800"
                      : "text-stone-700 hover:bg-[#F6F1EA] hover:text-[#1C1410]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-2 border-t border-stone-200/80">
            <Link
              to="/contact"
              onClick={closeMenu}
              className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#1C1410] hover:bg-amber-700 text-white text-sm font-semibold transition"
            >
              Book a Table
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}