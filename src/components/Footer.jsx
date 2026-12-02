import { Link } from "react-router-dom";
import { Coffee, MapPin, Phone, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#1C1410] text-stone-300 border-t border-amber-950">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 text-left">
        <div className="lg:col-span-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-xl font-extrabold text-white"
          >
            <span className="w-9 h-9 rounded-xl bg-amber-600 text-white inline-flex items-center justify-center">
              <Coffee className="w-5 h-5" />
            </span>
            <span>The Urban Cafe</span>
          </Link>
          <p className="mt-4 text-sm text-stone-400 max-w-md leading-relaxed">
            Small-batch specialty coffee, fresh daily brunch, and warm neighborhood vibes crafted every single day.
          </p>
        </div>

        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Visit &amp; Hours
          </h3>
          <div className="flex items-start gap-2.5 text-sm text-stone-300">
            <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
            <span>245 Market Street, Downtown</span>
          </div>
          <div className="flex items-start gap-2.5 text-sm text-stone-300">
            <Clock className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
            <span>Mon–Sun: 7:30 AM – 10:00 PM</span>
          </div>
          <div className="flex items-start gap-2.5 text-sm text-stone-300">
            <Phone className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
            <span>(555) 234-5678</span>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-amber-300 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/menu" className="hover:text-amber-300 transition">
                Full Menu
              </Link>
            </li>
            <li>
              <Link to="/reservation" className="hover:text-amber-300 transition">
                Reserve a Table
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-amber-300 transition">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400">
          <p>© 2026 The Urban Cafe. All rights reserved.</p>
          <p>Craft Coffee &amp; All-Day Brunch</p>
        </div>
      </div>
    </footer>
  );
}