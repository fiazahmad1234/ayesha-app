import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { menuItems } from "../data/menuData";
import MenuCard from "../components/MenuCard";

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

const HEADER_IMAGE =
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80";

export default function Menu() {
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

  return (
    <div className="w-full min-h-screen bg-[#FAF8F5] text-[#1C1410] text-left">
      <section className="relative w-full min-h-[260px] sm:min-h-[300px] bg-[#1C1410] text-white border-b border-amber-900/40 overflow-hidden flex items-center">
        <img
          src={HEADER_IMAGE}
          alt="The Urban Cafe Dining & Menu Banner"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-60 brightness-95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1C1410]/85 via-[#1C1410]/55 to-[#1C1410]/35"
        />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11 flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="text-left">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
              The Urban Cafe • Good Food. Great Mood.
            </span>
            <h1 className="mt-1.5 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Our Menu
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-stone-100 max-w-2xl leading-relaxed">
              Deals, pizzas, burgers, rolls &amp; wraps, appetizers, pasta, and special items prepared fresh.
            </p>
          </div>

          <div className="bg-[#1C1410]/80 backdrop-blur-xs border border-amber-400/35 rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-stone-100 shrink-0">
            Showing{" "}
            <span className="font-bold text-amber-300">
              {filteredItems.length}
            </span>{" "}
            {filteredItems.length === 1 ? "item" : "items"}
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 text-left">
        <div className="bg-white border border-stone-200/90 rounded-2xl p-4 sm:p-5 mb-8 sm:mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-amber-700" />
              Filter:
            </span>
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