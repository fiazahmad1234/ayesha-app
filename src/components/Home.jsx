import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Utensils, Calendar, Clock, MapPin } from "lucide-react";
import { menuItems } from "../data/menuData";
import MenuCard from "./MenuCard";

export default function Home() {
  const featuredItems = menuItems.slice(0, 3);

  return (
    <div className="w-full bg-[#FAF8F5] text-[#1C1410] text-left">
      <section className="relative w-full bg-[#1C1410] text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1800&q=80"
          alt="The Urban Cafe interior and specialty coffee"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center text-left">
            <div className="lg:col-span-7 text-left">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-400/30">
                <Sparkles className="w-3.5 h-3.5" />
                Freshly Roasted Daily • Specialty Coffee &amp; Brunch
              </span>
              <h1 className="mt-5 text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white text-left">
                Craft Coffee &amp; All-Day Brunch in the Heart of the City
              </h1>
              <p className="mt-4 text-sm sm:text-base lg:text-lg text-stone-200 max-w-xl leading-relaxed text-left">
                Start your morning with single-origin espresso, warm sourdough plates, and a relaxed space built for catch-ups, work sessions, and slow afternoons.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-start gap-3.5">
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-600 text-white font-semibold text-sm hover:bg-amber-500 transition shadow-lg shadow-amber-950/40"
                >
                  <Utensils className="w-4 h-4" />
                  Explore Full Menu
                </Link>
                <Link
                  to="/reservation"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/25 font-semibold text-sm backdrop-blur-xs transition"
                >
                  <Calendar className="w-4 h-4" />
                  Book a Table
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 text-left">
              <div className="bg-[#271C16]/90 border border-amber-500/25 rounded-3xl p-6 sm:p-7 backdrop-blur-md shadow-2xl text-left">
                <p className="text-xs uppercase tracking-widest text-amber-400 font-bold">
                  Today&apos;s House Spotlight
                </p>
                <h2 className="mt-2 text-xl sm:text-2xl font-bold text-white">
                  Caramel Espresso Tonic &amp; Avocado Tartine
                </h2>
                <p className="mt-3 text-sm text-stone-300 leading-relaxed">
                  Bright citrus espresso over chilled tonic paired with crisp sourdough, smashed avocado, and poached egg.
                </p>
                <div className="mt-5 pt-4 border-t border-white/10 space-y-2 text-xs sm:text-sm text-stone-300">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Open Daily: 7:30 AM – 10:00 PM</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>245 Market Street, Downtown</span>
                  </div>
                </div>
                <div className="mt-5">
                  <Link
                    to="/menu"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 transition"
                  >
                    See all items <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 text-left">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div className="text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
              Signature Selection
            </span>
            <h2 className="mt-1 text-2xl sm:text-4xl font-extrabold text-[#1C1410]">
              Customer Favorites
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-stone-600">
              Handpicked drinks and plates our regulars order every week.
            </p>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 hover:text-amber-800 transition shrink-0"
          >
            View Full Menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}