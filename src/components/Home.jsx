import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  Utensils,
  MessageSquare,
  Phone,
  MapPin,
  Search,
} from "lucide-react";
import { menuItems } from "../data/menuData";
import MenuCard from "./MenuCard";

const categories = [
  "All",
  "Deals",
  "Pizza",
  "Burgers",
  "Rolls & Wraps",
  "Appetizers & Chicken",
  "Pasta",
  "Special Items",
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      (item.packageType && item.packageType.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  const spotlightItem = menuItems[0];

  return (
    <div className="w-full bg-[#FAF8F5] text-[#1C1410] text-left">
      <section className="relative w-full bg-[#1C1410] text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1800&q=80"
          alt="The Urban Cafe pizzas, deals, and freshly prepared meals"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center text-left">
            <div className="lg:col-span-7 text-left">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-400/30">
                <Sparkles className="w-3.5 h-3.5" />
                The Urban Cafe • Good Food. Great Mood.
              </span>
              <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white text-left">
                Deals, Fresh Pizzas, Zingers &amp; Cafe Favorites in Rs.
              </h1>
              <p className="mt-4 text-sm sm:text-base lg:text-lg text-stone-200 max-w-xl leading-relaxed text-left">
                Browse the complete menu right here—filter by category, check package details and Rs. pricing, and click Order Now on any item to place your order.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-start gap-3.5">
                <a
                  href="#full-menu-showcase"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-600 text-white font-semibold text-sm hover:bg-amber-500 transition shadow-lg shadow-amber-950/40"
                >
                  <Utensils className="w-4 h-4" />
                  Browse All Items ({menuItems.length})
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/25 font-semibold text-sm backdrop-blur-xs transition"
                >
                  <MessageSquare className="w-4 h-4" />
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 text-left">
              <div className="bg-[#271C16]/90 border border-amber-500/25 rounded-3xl p-6 sm:p-7 backdrop-blur-md shadow-2xl text-left">
                <p className="text-xs uppercase tracking-widest text-amber-400 font-bold">
                  Featured Deal Spotlight
                </p>
                <h2 className="mt-2 text-xl sm:text-2xl font-bold text-white">
                  {spotlightItem?.name} — Rs.{" "}
                  {Number(spotlightItem?.price || 550).toLocaleString()}
                </h2>
                <p className="mt-2.5 text-sm text-stone-300 leading-relaxed">
                  {spotlightItem?.packageType} • {spotlightItem?.description}
                </p>
                <div className="mt-5 pt-4 border-t border-white/10 space-y-2 text-xs sm:text-sm text-stone-300">
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>03074436878 • 03296454008</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Tirath Power Plant Road, Chunian, Kasur</span>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <Link
                    to={`/order/${spotlightItem?.id || 1}`}
                    state={{ product: spotlightItem }}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-400 hover:text-amber-300 transition"
                  >
                    Order Featured Deal <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/menu"
                    className="text-xs font-semibold text-stone-300 hover:text-white transition"
                  >
                    Menu Page →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="full-menu-showcase"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-left"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
              Complete Menu &amp; Packages
            </span>
            <h2 className="mt-1 text-2xl sm:text-4xl font-extrabold text-[#1C1410]">
              All Items ({filteredItems.length})
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-stone-600">
              Free Home Delivery available • All prices in Rs.
            </p>
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 hover:text-amber-800 transition shrink-0"
          >
            Open Dedicated Menu Page <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="bg-white border border-stone-200/90 rounded-2xl p-4 sm:p-5 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[#1C1410] text-amber-300 shadow-xs"
                      : "bg-[#F6F1EA] text-stone-700 hover:bg-amber-100/80 hover:text-[#1C1410]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search deal, pizza, zinger, roll..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-stone-200 text-sm text-[#1C1410] placeholder:text-stone-400 focus:outline-none focus:border-amber-600"
            />
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center">
            <p className="text-base font-semibold text-[#1C1410]">
              No matching items found
            </p>
            <p className="mt-1 text-sm text-stone-500">
              Try another category or clear your search filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}