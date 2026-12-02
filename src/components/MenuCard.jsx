import { Link } from "react-router-dom";
import { Package, ShoppingBag } from "lucide-react";

export default function MenuCard({ item }) {
  return (
    <article className="group w-full bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-stone-100">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-[#1C1410]/85 text-amber-200 backdrop-blur-xs">
          {item.category}
        </span>
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-base sm:text-lg font-bold text-[#1C1410] leading-snug">
              {item.name}
            </h2>
            <span className="text-sm sm:text-base font-extrabold text-amber-700 shrink-0">
              Rs. {Number(item.price).toLocaleString()}
            </span>
          </div>

          {item.packageType && (
            <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F6F1EA] text-xs font-semibold text-stone-700">
              <Package className="w-3.5 h-3.5 text-amber-700 shrink-0" />
              <span>{item.packageType}</span>
            </div>
          )}

          <p className="mt-2.5 text-xs sm:text-sm text-stone-600 leading-relaxed">
            {item.description}
          </p>
        </div>

        <Link
          to={`/order/${item.id}`}
          state={{ product: item }}
          className="w-full py-2.5 px-4 rounded-xl bg-[#1C1410] hover:bg-amber-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition"
        >
          <ShoppingBag className="w-4 h-4" />
          Order Now
        </Link>
      </div>
    </article>
  );
}