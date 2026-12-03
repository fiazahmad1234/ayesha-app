import { useEffect, useState } from "react";
import { Printer, Plus, Minus, Trash2, PlusCircle } from "lucide-react";

const STORAGE_KEY = "urban_cafe_order_sheet_v1";

const INITIAL_ORDER_SHEET = [
  { id: "s1", item: "Deal 1 (Small Pizza + Reg. Drink)", rate: 550 },
  { id: "s2", item: "Deal 2 (Medium Pizza + 2 Reg. Drinks)", rate: 1130 },
  { id: "s3", item: "Deal 3 (Large Pizza + 1.5L Drink)", rate: 1600 },
  { id: "s4", item: "Deal 4 (Large Pizza + 20 Hotshots + 1.5L)", rate: 2050 },
  { id: "s5", item: "Deal 5 (Small Pizza + Zinger + Reg. Fries + 2 Drinks)", rate: 1400 },
  { id: "s6", item: "Deal 6 (Medium Pizza + 2 Zingers + Large Fries + 1.5L)", rate: 2100 },
  { id: "s7", item: "Deal 7 (Large Pizza + 3 Zingers + Large Fries + 1.5L)", rate: 2850 },
  { id: "s8", item: "Burger Deal 1", rate: 580 },
  { id: "s9", item: "Burger Deal 2", rate: 1100 },
  { id: "s10", item: "Burger Deal 3", rate: 1600 },
  { id: "s11", item: "Student Deal", rate: 2000 },
  { id: "s12", item: "Mega Deal", rate: 3600 },
  { id: "s13", item: "Birthday Deal", rate: 5500 },
  { id: "s14", item: "Regular Pizza (Small)", rate: 520 },
  { id: "s15", item: "Regular Pizza (Medium)", rate: 1050 },
  { id: "s16", item: "Regular Pizza (Large)", rate: 1450 },
  { id: "s17", item: "Regular Pizza (Family)", rate: 2100 },
  { id: "s18", item: "Zinger Burger Classico", rate: 380 },
  { id: "s19", item: "Mighty Burger", rate: 450 },
  { id: "s20", item: "The Urban Café Special Burger", rate: 520 },
  { id: "s21", item: "Tornado Wrap / Firestorm Wrap", rate: 600 },
  { id: "s22", item: "Crispy Hot Wings (5 Pcs / 10 Pcs)", rate: 350 },
  { id: "s23", item: "Loaded Fries (Reg / Large)", rate: 400 },
  { id: "s24", item: "Pasta (Small / Full)", rate: 450 },
  { id: "s25", item: "Calzone", rate: 1200 },
];

function loadSavedOrderSheet() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_ORDER_SHEET;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : INITIAL_ORDER_SHEET;
  } catch {
    return INITIAL_ORDER_SHEET;
  }
}

export default function ExecutiveSheetOrderBill() {
  const [orderSheet, setOrderSheet] = useState(loadSavedOrderSheet);
  const [newTitle, setNewTitle] = useState("");
  const [newRate, setNewRate] = useState("");
  const [qtyMap, setQtyMap] = useState({});

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orderSheet));
    } catch {
      // ignore storage quota errors
    }
  }, [orderSheet]);

  const handleAddProduct = (e) => {
    e.preventDefault();
    const cleanTitle = newTitle.trim();
    const parsedRate = Number(newRate);
    if (!cleanTitle || !parsedRate || parsedRate <= 0) return;

    const newItem = {
      id: `custom-${Date.now()}`,
      item: cleanTitle,
      rate: parsedRate,
      isCustom: true,
    };

    setOrderSheet((prev) => [...prev, newItem]);
    setNewTitle("");
    setNewRate("");
  };

  const handleDeleteCustomProduct = (id) => {
    setOrderSheet((prev) => prev.filter((row) => row.id !== id));
    setQtyMap((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const changeQty = (row, delta) => {
    setQtyMap((prev) => {
      const nextQty = Math.max(0, (prev[row.id]?.qty || 0) + delta);
      const copy = { ...prev };
      if (nextQty === 0) delete copy[row.id];
      else copy[row.id] = { ...row, qty: nextQty };
      return copy;
    });
  };

  const selectedList = Object.values(qtyMap);
  const total = selectedList.reduce((sum, r) => sum + r.rate * r.qty, 0);

  return (
    <div className="min-h-screen bg-[#F4F2EE] text-[#1A1412] text-left py-6 sm:py-10 px-4 sm:px-6">
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #exec-bill-slip, #exec-bill-slip * { visibility: visible; }
          #exec-bill-slip {
            position: absolute;
            inset: 0;
            width: 100%;
            background: #ffffff !important;
            border: none !important;
            box-shadow: none !important;
            padding: 24px !important;
          }
          .no-print { display: none !important; }
        }
      `}</style>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="no-print lg:col-span-7 bg-white rounded-3xl border border-stone-200/90 shadow-xs overflow-hidden">
          <div className="px-6 py-5 bg-[#1A1412] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">
                The Urban Cafe • Good Food. Great Mood.
              </p>
              <h1 className="text-xl font-extrabold mt-0.5">
                Order Entry Sheet
              </h1>
            </div>
            <p className="text-xs text-stone-300">
              03074436878 • 03296454008
            </p>
          </div>

          {/* Add New Product Form */}
          <form
            onSubmit={handleAddProduct}
            className="px-6 py-4 bg-[#FCFBF9] border-b border-stone-200/90 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
          >
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="New product title (e.g. Cold Drink 1.5L)"
              required
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-xs sm:text-sm text-[#1A1412] placeholder:text-stone-400 focus:outline-none focus:border-amber-600"
            />
            <input
              type="number"
              min="1"
              step="any"
              value={newRate}
              onChange={(e) => setNewRate(e.target.value)}
              placeholder="Price (Rs.)"
              required
              className="w-full sm:w-32 px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-xs sm:text-sm text-[#1A1412] placeholder:text-stone-400 focus:outline-none focus:border-amber-600"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer shrink-0"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Item</span>
            </button>
          </form>

          <div className="divide-y divide-stone-100">
            {orderSheet.map((row) => {
              const q = qtyMap[row.id]?.qty || 0;
              return (
                <div
                  key={row.id}
                  className="px-6 py-3.5 flex items-center justify-between gap-4 hover:bg-[#FCFBF9] transition text-xs sm:text-sm"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-[#1A1412] truncate">
                        {row.item}
                      </p>
                      {row.isCustom && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 shrink-0">
                          Saved
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-extrabold text-amber-700 mt-0.5">
                      Rs. {row.rate.toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => changeQty(row, -1)}
                      className="w-7 h-7 rounded-lg bg-[#F4F2EE] hover:bg-stone-200 text-[#1A1412] inline-flex items-center justify-center cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-6 text-center font-extrabold">
                      {q}
                    </span>
                    <button
                      type="button"
                      onClick={() => changeQty(row, 1)}
                      className="w-7 h-7 rounded-lg bg-[#1A1412] hover:bg-amber-700 text-white inline-flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>

                    {row.isCustom && (
                      <button
                        type="button"
                        onClick={() => handleDeleteCustomProduct(row.id)}
                        title="Remove custom product"
                        className="ml-1 p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-6">
          <div
            id="exec-bill-slip"
            className="bg-white rounded-3xl border border-stone-300 shadow-sm p-6 sm:p-7 space-y-5"
          >
            <div className="border-b border-dashed border-stone-300 pb-4">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-amber-700">
                Billing Summary
              </p>
              <h2 className="text-xl font-black text-[#1A1412] mt-0.5">
                The Urban Cafe
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Tirath Power Plant Road, Chunian, Kasur
              </p>
            </div>

            {selectedList.length === 0 ? (
              <p className="no-print text-xs text-stone-400 py-10 text-center rounded-2xl bg-[#FCFBF9] border border-dashed border-stone-200">
                Adjust quantities on the sheet to calculate your bill.
              </p>
            ) : (
              <div className="space-y-2.5">
                {selectedList.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between gap-2 text-xs sm:text-sm py-1.5 border-b border-stone-100"
                  >
                    <span className="font-semibold text-[#1A1412]">
                      {r.item}{" "}
                      <strong className="text-amber-800">× {r.qty}</strong>
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-extrabold">
                        Rs. {(r.rate * r.qty).toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => changeQty(r, -r.qty)}
                        className="no-print p-1 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="p-4 rounded-2xl bg-[#1A1412] text-white flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Total Amount
              </span>
              <span className="text-xl sm:text-2xl font-black">
                Rs. {total.toLocaleString()}
              </span>
            </div>

            <div className="no-print flex gap-2.5">
              <button
                type="button"
                disabled={selectedList.length === 0}
                onClick={() => window.print()}
                className="flex-1 py-3 px-4 rounded-xl bg-amber-700 hover:bg-amber-800 disabled:opacity-40 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Bill</span>
              </button>
              <button
                type="button"
                disabled={selectedList.length === 0}
                onClick={() => setQtyMap({})}
                className="py-3 px-4 rounded-xl bg-[#F4F2EE] hover:bg-stone-200 disabled:opacity-40 text-xs sm:text-sm font-bold transition cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}