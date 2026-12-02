import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Minus,
  Trash2,
  Printer,
  ShoppingBag,
  RotateCcw,
  Receipt,
  CheckCircle2,
  SlidersHorizontal,
} from "lucide-react";

const MENU_PRODUCTS = [
  // DEALS
  { id: "d1", name: "Deal 1", category: "Deals", details: "1 Small Pizza + 1 Reg. Drink", price: 550 },
  { id: "d2", name: "Deal 2", category: "Deals", details: "1 Medium Pizza + 2 Reg. Drinks", price: 1130 },
  { id: "d3", name: "Deal 3", category: "Deals", details: "1 Large Pizza + 1.5 Litre Drink", price: 1600 },
  { id: "d4", name: "Deal 4", category: "Deals", details: "1 Large Pizza + 20 Hotshots + 1.5 Litre Drink", price: 2050 },
  { id: "d5", name: "Deal 5", category: "Deals", details: "1 Small Pizza + 1 Zinger Burger + 1 Reg. Fries + 2 Reg. Drinks", price: 1400 },
  { id: "d6", name: "Deal 6", category: "Deals", details: "1 Medium Pizza + 2 Zinger Burgers + 1 Large Fries + 1.5 Litre Drink", price: 2100 },
  { id: "d7", name: "Deal 7", category: "Deals", details: "1 Large Pizza + 3 Zinger Burgers + 1 Large Fries + 1.5 Litre Drink", price: 2850 },
  { id: "bd1", name: "Burger Deal 1", category: "Deals", details: "1 Zinger Burger + 1 Reg. Fries + 1 Reg. Drink", price: 580 },
  { id: "bd2", name: "Burger Deal 2", category: "Deals", details: "2 Zinger Burgers + 1 Large Fries + 2 Reg. Drinks", price: 1100 },
  { id: "bd3", name: "Burger Deal 3", category: "Deals", details: "3 Zinger Burgers + 1 Large Fries + 1.5 Litre Drink", price: 1600 },
  { id: "sd1", name: "Student Deal", category: "Deals", details: "1 Large Pizza + 1 Zinger Burger + 1 Reg. Fries + 1.5 Litre Drink", price: 2000 },
  { id: "md1", name: "Mega Deal", category: "Deals", details: "2 Large Pizza (1 Special, 1 Local) + 10 Hot Wings + 1.5 Litre Drink", price: 3600 },
  { id: "bday", name: "Birthday Deal", category: "Deals", details: "2 Large Pizza + 3 Zinger Burgers + 1 Large Fries + 1 Large Pasta + 2.25L Drink + 1 Pound Cake", price: 5500 },

  // REGULAR PIZZA (Tikka, Fajita, Supreme, Hot & Spicy, Tandoori)
  { id: "pz-reg-s", name: "Regular Pizza (Small)", category: "Pizza", details: "Tikka / Fajita / Supreme / Hot & Spicy / Tandoori", price: 520 },
  { id: "pz-reg-m", name: "Regular Pizza (Medium)", category: "Pizza", details: "Tikka / Fajita / Supreme / Hot & Spicy / Tandoori", price: 1050 },
  { id: "pz-reg-l", name: "Regular Pizza (Large)", category: "Pizza", details: "Tikka / Fajita / Supreme / Hot & Spicy / Tandoori", price: 1450 },
  { id: "pz-reg-f", name: "Regular Pizza (Family)", category: "Pizza", details: "Tikka / Fajita / Supreme / Hot & Spicy / Tandoori", price: 2100 },

  // SPECIAL FLAVOURS PIZZA
  { id: "pz-sp-m", name: "Special Pizza (Medium)", category: "Special Pizza", details: "Malai Boti / Mughalai Boti / Chicken Extreme / Peri Peri", price: 1200 },
  { id: "pz-sp-l", name: "Special Pizza (Large)", category: "Special Pizza", details: "Malai Boti / Mughalai Boti / Chicken Extreme / Peri Peri", price: 1600 },
  { id: "pz-sp-f", name: "Special Pizza (Family)", category: "Special Pizza", details: "Malai Boti / Mughalai Boti / Chicken Extreme / Peri Peri", price: 2250 },

  // CRUST & SIGNATURE PIZZAS
  { id: "pz-cr-m", name: "Crown Crust / Behari Kebab / Square Pizza (Medium)", category: "Special Pizza", details: "Signature Crust & Flavours", price: 1350 },
  { id: "pz-cr-l", name: "Crown Crust / Behari Kebab / Square Pizza (Large)", category: "Special Pizza", details: "Signature Crust & Flavours", price: 1750 },
  { id: "pz-cr-f", name: "Crown Crust / Behari Kebab / Square Pizza (Family)", category: "Special Pizza", details: "Signature Crust & Flavours", price: 2500 },

  { id: "pz-st-m", name: "Stuff Crust / Cheese Crust / Donner Pizza (Medium)", category: "Special Pizza", details: "Cheese-Loaded Signature Crust", price: 1400 },
  { id: "pz-st-l", name: "Stuff Crust / Cheese Crust / Donner Pizza (Large)", category: "Special Pizza", details: "Cheese-Loaded Signature Crust", price: 1800 },
  { id: "pz-st-f", name: "Stuff Crust / Cheese Crust / Donner Pizza (Family)", category: "Special Pizza", details: "Cheese-Loaded Signature Crust", price: 2600 },

  // BURGERS
  { id: "bg-1", name: "Petty Burger", category: "Burgers", details: "Classic chicken patty burger", price: 350 },
  { id: "bg-2", name: "Hot & Spice Burger", category: "Burgers", details: "Spicy crispy fillet burger", price: 350 },
  { id: "bg-3", name: "Zinger Burger Classico", category: "Burgers", details: "Crunchy zinger fillet with signature sauce", price: 380 },
  { id: "bg-4", name: "Mighty Burger", category: "Burgers", details: "Double fillet loaded burger", price: 450 },
  { id: "bg-5", name: "The Urban Café Special Burger", category: "Burgers", details: "House special loaded burger", price: 520 },

  // SANDWICHES & SHAWARMA
  { id: "sw-1", name: "Euro Sandwich", category: "Sandwiches & Shawarma", details: "Grilled club-style sandwich", price: 750 },
  { id: "sw-2", name: "Mexican Sandwich", category: "Sandwiches & Shawarma", details: "Spicy Mexican sauce grilled sandwich", price: 750 },
  { id: "sw-3", name: "Pizza Stacker", category: "Sandwiches & Shawarma", details: "Cheesy pizza-stuffed stacker", price: 800 },
  { id: "sh-1", name: "Chicken Shawarma (Special Sauce)", category: "Sandwiches & Shawarma", details: "Juicy chicken shawarma", price: 200 },
  { id: "sh-2", name: "Zinger Shawarma (Small)", category: "Sandwiches & Shawarma", details: "Crispy zinger shawarma (S)", price: 230 },
  { id: "sh-3", name: "Zinger Shawarma (Large)", category: "Sandwiches & Shawarma", details: "Crispy zinger shawarma (L)", price: 300 },

  // WRAPS & ROLLS
  { id: "wr-1", name: "Tornado Wrap", category: "Wraps & Rolls", details: "Crispy chicken tortilla wrap", price: 600 },
  { id: "wr-2", name: "Firestorm Wrap", category: "Wraps & Rolls", details: "Spicy loaded tortilla wrap", price: 650 },
  { id: "rl-1", name: "Zinger Chicken Paratha Roll", category: "Wraps & Rolls", details: "Crispy zinger wrapped in fresh paratha", price: 350 },
  { id: "rl-2", name: "Malai Boti Paratha Roll", category: "Wraps & Rolls", details: "Creamy malai boti paratha roll", price: 350 },
  { id: "rl-3", name: "Spring Roll", category: "Wraps & Rolls", details: "Crispy vegetable & chicken spring rolls", price: 650 },
  { id: "rl-4", name: "BBQ Chicken Roll", category: "Wraps & Rolls", details: "Smoky BBQ chicken roll", price: 650 },
  { id: "rl-5", name: "Behari Roll", category: "Wraps & Rolls", details: "Spiced Behari chicken roll", price: 650 },
  { id: "rl-6", name: "Spin Rolls (5 Pcs)", category: "Wraps & Rolls", details: "5 pieces baked/fried spin rolls", price: 900 },
  { id: "rl-7", name: "The Urban Cafe Special Platter Roll", category: "Wraps & Rolls", details: "House special platter roll", price: 1000 },

  // APPETIZERS & WINGS
  { id: "ap-1", name: "Fried Chicken (1 Pc)", category: "Appetizers & Wings", details: "1 Piece crispy broast", price: 250 },
  { id: "ap-2", name: "Fried Chicken (3 Pcs)", category: "Appetizers & Wings", details: "3 Pieces crispy broast", price: 600 },
  { id: "ap-3", name: "Nuggets (5 Pcs)", category: "Appetizers & Wings", details: "5 Pieces golden chicken nuggets", price: 300 },
  { id: "ap-4", name: "Nuggets (10 Pcs)", category: "Appetizers & Wings", details: "10 Pieces golden chicken nuggets", price: 550 },
  { id: "ap-5", name: "Hot Shots (10 Pcs)", category: "Appetizers & Wings", details: "10 Pieces spicy chicken bites", price: 350 },
  { id: "ap-6", name: "Hot Shots (20 Pcs)", category: "Appetizers & Wings", details: "20 Pieces spicy chicken bites", price: 620 },
  { id: "ap-7", name: "Crispy Hot Wings (5 Pcs)", category: "Appetizers & Wings", details: "5 Pieces crispy hot wings", price: 350 },
  { id: "ap-8", name: "Crispy Hot Wings (10 Pcs)", category: "Appetizers & Wings", details: "10 Pieces crispy hot wings", price: 600 },
  { id: "wg-6", name: "Flavoured Wings (6 Pcs)", category: "Appetizers & Wings", details: "BBQ / Molten / Flaming / Honey Wings", price: 370 },
  { id: "wg-10", name: "Flavoured Wings (10 Pcs)", category: "Appetizers & Wings", details: "BBQ / Molten / Flaming / Honey Wings", price: 550 },

  // FRIES & PASTA
  { id: "fr-1", name: "Plain Fries (Regular)", category: "Fries & Pasta", details: "Crispy salted fries (Reg)", price: 200 },
  { id: "fr-2", name: "Plain Fries (Large)", category: "Fries & Pasta", details: "Crispy salted fries (Large)", price: 300 },
  { id: "fr-3", name: "Loaded Fries (Regular)", category: "Fries & Pasta", details: "Cheese & sauce loaded fries (Reg)", price: 400 },
  { id: "fr-4", name: "Loaded Fries (Large)", category: "Fries & Pasta", details: "Cheese & sauce loaded fries (Large)", price: 700 },
  { id: "ps-1", name: "Alfredo Pasta (Small)", category: "Fries & Pasta", details: "Creamy white sauce pasta (Small)", price: 450 },
  { id: "ps-2", name: "Alfredo Pasta (Full)", category: "Fries & Pasta", details: "Creamy white sauce pasta (Full)", price: 900 },
  { id: "ps-3", name: "Crunchy Pasta (Small)", category: "Fries & Pasta", details: "Crispy chicken topped pasta (Small)", price: 450 },
  { id: "ps-4", name: "Crunchy Pasta (Full)", category: "Fries & Pasta", details: "Crispy chicken topped pasta (Full)", price: 900 },
  { id: "ps-5", name: "BBQ Pasta (Small)", category: "Fries & Pasta", details: "Smoky BBQ chicken pasta (Small)", price: 450 },
  { id: "ps-6", name: "BBQ Pasta (Full)", category: "Fries & Pasta", details: "Smoky BBQ chicken pasta (Full)", price: 850 },

  // SPECIAL ITEMS
  { id: "sp-1", name: "Calzone", category: "Special Items", details: "Stuffed baked Italian calzone", price: 1200 },
  { id: "sp-2", name: "Hot Coffee", category: "Special Items", details: "Freshly brewed cafe coffee", price: 200 },
  { id: "sp-3", name: "Ras Malai (Small)", category: "Special Items", details: "Traditional sweet dessert (Small)", price: 150 },
  { id: "sp-4", name: "Ras Malai (Large)", category: "Special Items", details: "Traditional sweet dessert (Large)", price: 250 },
];

const CATEGORIES = [
  "All",
  "Deals",
  "Pizza",
  "Special Pizza",
  "Burgers",
  "Sandwiches & Shawarma",
  "Wraps & Rolls",
  "Appetizers & Wings",
  "Fries & Pasta",
  "Special Items",
];

const HEADER_IMAGE =
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80";

function createInvoiceNumber() {
  return `INV-${Date.now().toString().slice(-6)}`;
}

export default function SelfOrderBill() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderType, setOrderType] = useState("Dine-In");
  const [discount, setDiscount] = useState(0);
  const [invoiceNumber, setInvoiceNumber] = useState(() => createInvoiceNumber());
  const [printedNotice, setPrintedNotice] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_PRODUCTS.filter((item) => {
      const matchCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleAddItem = (product) => {
    setPrintedNotice(false);
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === product.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id, delta) => {
    setPrintedNotice(false);
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id) => {
    setPrintedNotice(false);
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearBill = () => {
    setCart([]);
    setDiscount(0);
    setPrintedNotice(false);
    setInvoiceNumber(createInvoiceNumber());
  };

  const totals = useMemo(() => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const safeDiscount = Math.min(Math.max(0, Number(discount) || 0), subtotal);
    const grandTotal = subtotal - safeDiscount;
    return { totalItems, subtotal, safeDiscount, grandTotal };
  }, [cart, discount]);

  const handlePrintBill = () => {
    if (cart.length === 0) return;
    setPrintedNotice(true);
    setTimeout(() => {
      window.print();
    }, 80);
  };

  const currentDateTime = new Date().toLocaleString();

  return (
    <div className="w-full min-h-screen bg-[#FAF8F5] text-[#1C1410] text-left">
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-cafe-bill,
          #printable-cafe-bill * {
            visibility: visible;
          }
          #printable-cafe-bill {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 20px !important;
            border: none !important;
            box-shadow: none !important;
            background: #ffffff !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Header Banner */}
      <section className="no-print relative w-full min-h-[240px] sm:min-h-[280px] bg-[#1C1410] text-white border-b border-amber-900/40 overflow-hidden flex items-center">
        <img
          src={HEADER_IMAGE}
          alt="The Urban Cafe Self Order & Billing"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-50 brightness-95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1C1410]/95 via-[#1C1410]/75 to-[#1C1410]/45"
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
              The Urban Cafe • Good Food. Great Mood.
            </span>
            <h1 className="mt-1.5 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Self-Order &amp; Instant Bill
            </h1>
            <p className="mt-2 text-sm sm:text-base text-stone-200 max-w-2xl">
              Select your favorite items, adjust quantities, and generate your printable bill automatically.
            </p>
          </div>

          <div className="bg-[#1C1410]/85 backdrop-blur-xs border border-amber-400/35 rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-stone-100 shrink-0 self-start md:self-auto">
            Selected Items:{" "}
            <span className="font-extrabold text-amber-300">
              {totals.totalItems}
            </span>{" "}
            • Total:{" "}
            <span className="font-extrabold text-amber-300">
              Rs. {totals.grandTotal.toLocaleString()}
            </span>
          </div>
        </div>
      </section>

      {/* Main 2-Column Workspace */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Product Selection */}
          <div className="no-print lg:col-span-7 space-y-6">
            {/* Search & Category Filter */}
            <div className="bg-white rounded-2xl border border-stone-200/90 p-4 sm:p-5 shadow-xs space-y-4">
              <div className="relative w-full">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search deal, pizza, burger, roll, wings, fries, pasta..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-stone-200 text-sm text-[#1C1410] placeholder:text-stone-400 focus:outline-none focus:border-amber-600 focus:bg-white transition"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500 mr-1">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-amber-700" />
                  Menu:
                </span>
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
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
            </div>

            {/* Product Cards Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center">
                <p className="text-base font-bold text-[#1C1410]">
                  No matching items found
                </p>
                <p className="text-sm text-stone-500 mt-1">
                  Try another category or search term.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredProducts.map((product) => {
                  const inCart = cart.find((c) => c.id === product.id);
                  return (
                    <div
                      key={product.id}
                      className={`bg-white rounded-2xl border p-4 sm:p-5 shadow-xs transition flex flex-col justify-between gap-4 ${
                        inCart
                          ? "border-amber-600 ring-1 ring-amber-500/20"
                          : "border-stone-200/90 hover:border-amber-400"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#F6F1EA] text-amber-800">
                            {product.category}
                          </span>
                          <span className="text-base font-extrabold text-amber-700 shrink-0">
                            Rs. {product.price.toLocaleString()}
                          </span>
                        </div>

                        <h3 className="mt-2 text-base font-extrabold text-[#1C1410]">
                          {product.name}
                        </h3>
                        <p className="mt-1 text-xs text-stone-600 leading-relaxed">
                          {product.details}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
                        {inCart ? (
                          <div className="inline-flex items-center gap-2 bg-[#FAF8F5] border border-stone-200 rounded-xl px-2 py-1">
                            <button
                              type="button"
                              onClick={() => handleUpdateQty(product.id, -1)}
                              aria-label="Decrease quantity"
                              className="w-7 h-7 rounded-lg bg-white hover:bg-amber-100 text-[#1C1410] inline-flex items-center justify-center border border-stone-200 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="min-w-[22px] text-center text-sm font-extrabold text-[#1C1410]">
                              {inCart.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleUpdateQty(product.id, 1)}
                              aria-label="Increase quantity"
                              className="w-7 h-7 rounded-lg bg-[#1C1410] hover:bg-amber-700 text-white inline-flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-stone-400">
                            Click to add
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => handleAddItem(product)}
                          className="px-3.5 py-2 rounded-xl bg-[#1C1410] hover:bg-amber-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{inCart ? "Add More" : "Add to Bill"}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Auto-Calculated Bill & Print Invoice */}
          <div className="lg:col-span-5 lg:sticky lg:top-20">
            <div
              id="printable-cafe-bill"
              className="bg-white rounded-3xl border-2 border-[#1C1410] p-5 sm:p-7 shadow-sm space-y-5"
            >
              {/* Cafe Invoice Header */}
              <div className="pb-4 border-b border-dashed border-stone-300 flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700">
                    The Urban Cafe • Official Bill
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#1C1410] mt-0.5">
                    Good Food. Great Mood.
                  </h2>
                  <p className="text-xs text-stone-500 mt-1">
                    Tirath Power Plant Road, Chunian, Kasur
                  </p>
                  <p className="text-xs text-stone-500">
                    03074436878 • 03296454008
                  </p>
                </div>

                <div className="text-right text-xs">
                  <span className="inline-block px-2.5 py-1 rounded-lg bg-[#1C1410] text-amber-300 font-extrabold">
                    {invoiceNumber}
                  </span>
                  <p className="text-stone-500 mt-1.5">{currentDateTime}</p>
                </div>
              </div>

              {/* Optional Customer Info Inputs (Hidden on Print if Empty) */}
              <div className="no-print grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Customer Name"
                  className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-stone-200 text-xs text-[#1C1410] focus:outline-none focus:border-amber-600"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Phone (Optional)"
                  className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-stone-200 text-xs text-[#1C1410] focus:outline-none focus:border-amber-600"
                />
                <select
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-stone-200 text-xs font-semibold text-[#1C1410] focus:outline-none focus:border-amber-600"
                >
                  <option value="Dine-In">Dine-In</option>
                  <option value="Takeaway">Takeaway</option>
                  <option value="Home Delivery">Home Delivery</option>
                </select>
              </div>

              {/* Printed Customer Info Summary */}
              <div className="text-xs text-stone-700 bg-[#FAF8F5] rounded-xl px-3.5 py-2.5 border border-stone-200/80 flex flex-wrap items-center justify-between gap-2">
                <span>
                  <strong>Order Type:</strong> {orderType}
                </span>
                {customerName && (
                  <span>
                    <strong>Customer:</strong> {customerName}
                  </span>
                )}
                {customerPhone && (
                  <span>
                    <strong>Phone:</strong> {customerPhone}
                  </span>
                )}
              </div>

              {/* Selected Items List */}
              {cart.length === 0 ? (
                <div className="no-print py-10 text-center border border-dashed border-stone-200 rounded-2xl bg-[#FAF8F5]/60 px-4">
                  <ShoppingBag className="w-9 h-9 text-stone-400 mx-auto mb-2" />
                  <p className="text-sm font-bold text-[#1C1410]">
                    Your bill is empty
                  </p>
                  <p className="text-xs text-stone-500 mt-1">
                    Select items from the menu on the left to calculate your bill automatically.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                  {cart.map((item) => {
                    const lineTotal = item.price * item.quantity;
                    return (
                      <div
                        key={item.id}
                        className="p-3 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-bold text-[#1C1410] truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-stone-500">
                            Rs. {item.price.toLocaleString()} × {item.quantity}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <div className="no-print inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleUpdateQty(item.id, -1)}
                              aria-label="Minus"
                              className="w-6 h-6 rounded-lg bg-white border border-stone-300 hover:bg-amber-100 text-[#1C1410] inline-flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-extrabold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleUpdateQty(item.id, 1)}
                              aria-label="Plus"
                              className="w-6 h-6 rounded-lg bg-[#1C1410] hover:bg-amber-700 text-white inline-flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-xs sm:text-sm font-extrabold text-[#1C1410] min-w-[74px] text-right">
                            Rs. {lineTotal.toLocaleString()}
                          </span>

                          <button
                            type="button"
                            onClick={() => handleRemoveItem(item.id)}
                            aria-label="Remove item"
                            className="no-print p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Totals & Auto-Sum Breakdown */}
              <div className="pt-3 border-t border-dashed border-stone-300 space-y-2 text-sm">
                <div className="flex items-center justify-between text-stone-600">
                  <span>Items Count</span>
                  <span className="font-bold text-[#1C1410]">
                    {totals.totalItems}
                  </span>
                </div>

                <div className="flex items-center justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#1C1410]">
                    Rs. {totals.subtotal.toLocaleString()}
                  </span>
                </div>

                <div className="no-print flex items-center justify-between text-stone-600">
                  <label htmlFor="bill-discount" className="text-xs font-semibold">
                    Discount (Rs.)
                  </label>
                  <input
                    id="bill-discount"
                    type="number"
                    min={0}
                    max={totals.subtotal}
                    value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                    className="w-24 px-2.5 py-1 rounded-lg bg-[#FAF8F5] border border-stone-300 text-right text-xs font-bold text-[#1C1410]"
                  />
                </div>

                {totals.safeDiscount > 0 && (
                  <div className="flex items-center justify-between text-emerald-700 text-xs font-bold">
                    <span>Discount Applied</span>
                    <span>- Rs. {totals.safeDiscount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-stone-500">
                  <span>Home Delivery</span>
                  <span className="font-bold text-emerald-700">FREE</span>
                </div>

                <div className="mt-2 p-4 rounded-2xl bg-[#1C1410] text-white flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-300">
                    Total Payable
                  </span>
                  <span className="text-xl sm:text-2xl font-extrabold">
                    Rs. {totals.grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {printedNotice && cart.length > 0 && (
                <div className="no-print p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Bill {invoiceNumber} ready for printing.</span>
                </div>
              )}

              {/* Print & Reset Action Buttons */}
              <div className="no-print pt-1 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrintBill}
                  disabled={cart.length === 0}
                  className="flex-1 py-3 px-4 rounded-xl bg-amber-700 hover:bg-amber-800 disabled:opacity-45 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-xs transition cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Bill</span>
                </button>

                <button
                  type="button"
                  onClick={handleClearBill}
                  disabled={cart.length === 0}
                  className="py-3 px-4 rounded-xl bg-[#F6F1EA] hover:bg-amber-100 disabled:opacity-45 text-[#1C1410] text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Clear</span>
                </button>
              </div>

              <p className="text-center text-[11px] text-stone-400 pt-1">
                <Receipt className="w-3 h-3 inline mr-1" />
                Free Home Delivery • Thank you for choosing The Urban Cafe!
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}