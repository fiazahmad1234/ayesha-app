import { Link } from "react-router-dom";
import { MapPin, Phone, Award, ArrowRight, PhoneCall } from "lucide-react";
import { menuItems } from "../data/menuData";
import urbanCafeLogo from "../assets/urban-cafe-logo.jpeg";

const HEADER_BG_IMAGE =
  "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1600&q=80";

export default function About() {
  const featuredDeal =
    (Array.isArray(menuItems) &&
      menuItems.find((item) => item.category === "Deals")) || {
      id: 1,
      name: "Deal 1 — Small Pizza & Reg. Drink",
      price: 550,
    };

  return (
    <div className="w-full min-h-screen bg-[#FAF8F5] text-[#1C1410] text-left">
      {/* Home-style Header Banner */}
      <section className="relative w-full min-h-[280px] sm:min-h-[330px] bg-[#1C1410] text-white border-b border-amber-900/40 overflow-hidden flex items-center">
        <img
          src={HEADER_BG_IMAGE}
          alt="The Urban Cafe Signature Meals"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55 brightness-95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1C1410]/90 via-[#1C1410]/70 to-[#1C1410]/45"
        />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
              The Urban Cafe • Good Food. Great Mood.
            </span>
            <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              About The Urban Cafe
            </h1>
            <p className="mt-3 text-sm sm:text-base text-stone-200 leading-relaxed">
              Serving freshly prepared meals, combo deals, and trusted taste with 12 years of experience in Chunian.
            </p>
          </div>

          <Link
            to={`/order/${featuredDeal.id}`}
            state={{ product: featuredDeal }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs sm:text-sm font-bold shadow-sm transition shrink-0"
          >
            <span>Order Featured Deal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Main About Content */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-10 shadow-xs">
          {/* Logo Card */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center bg-[#FAF8F5] rounded-2xl border border-stone-200/80 p-6">
            <img
              src={urbanCafeLogo}
              alt="The Urban Cafe Logo"
              className="w-52 h-52 sm:w-60 sm:h-60 object-contain rounded-xl"
            />
            <span className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
              <Award className="w-3.5 h-3.5 text-amber-700" />
              12 Years of Experience
            </span>
          </div>

          {/* Story & Contact / Call Details */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
                Who We Are
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#1C1410]">
                12 Years of Quality Food &amp; Great Service
              </h2>
            </div>

            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              For the past 12 years, we have been serving customers with fresh ingredients, generous portions, and reliable hospitality. At The Urban Cafe, every pizza, burger, deal, and special item is prepared with care so you enjoy great food and a great mood every time.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-700 mt-0.5 shrink-0" />
                <div className="text-sm">
                  <p className="font-bold text-[#1C1410]">Location</p>
                  <p className="text-stone-600 mt-0.5">
                    Tirath Power Plant Road, Chunian, Kasur
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 flex items-start gap-3">
                <Phone className="w-5 h-5 text-amber-700 mt-0.5 shrink-0" />
                <div className="text-sm space-y-1">
                  <p className="font-bold text-[#1C1410]">Call Now</p>
                  <div className="flex flex-wrap items-center gap-2 text-amber-800 font-semibold">
                    <a
                      href="tel:03074436878"
                      className="hover:underline"
                    >
                      03074436878
                    </a>
                    <span className="text-stone-400">•</span>
                    <a
                      href="tel:03296454008"
                      className="hover:underline"
                    >
                      03296454008
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to={`/order/${featuredDeal.id}`}
                state={{ product: featuredDeal }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1C1410] hover:bg-amber-700 text-white text-sm font-bold transition"
              >
                <span>Order Featured Deal</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="tel:03074436878"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-bold transition"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call 03074436878</span>
              </a>

              <Link
                to="/menu"
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#F6F1EA] hover:bg-amber-100 text-[#1C1410] text-sm font-semibold transition"
              >
                Browse Full Menu
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}