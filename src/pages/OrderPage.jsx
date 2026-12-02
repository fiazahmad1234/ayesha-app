import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Package, ShoppingBag } from "lucide-react";
import { menuItems } from "../data/menuData";

export default function OrderPage() {
  const { id } = useParams();
  const location = useLocation();

  const items = Array.isArray(menuItems) ? menuItems : [];
  const selectedProduct =
    location.state?.product ||
    items.find((item) => String(item.id) === String(id)) ||
    items[0] || {
      id: 1,
      name: "Shoma Classic Blend",
      packageType: "250g Pouch Pack",
      price: 1450,
      category: "Shoma",
      image:
        "https://images.unsplash.com/photo-1559056199-641a0ac8b55f?auto=format&fit=crop&w=900&q=80",
      description:
        "Rich aroma and balanced roast packed in a resealable daily pouch.",
      details:
        "Sealed for freshness with medium-dark roast notes, ideal for home espresso and morning brew.",
    };

  const [quantity, setQuantity] = useState(1);
  const [customer, setCustomer] = useState({
    fullName: "",
    phone: "",
    address: "",
    notes: "",
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setOrderPlaced(false);
  }, [selectedProduct.id]);

  const unitPrice = Number(selectedProduct.price) || 0;
  const totalAmount = unitPrice * quantity;

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  return (
    <div className="w-full min-h-screen bg-[#FAF8F5] text-[#1C1410] text-left">
      <section className="w-full bg-[#1C1410] text-white border-b border-amber-900/40">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-300 hover:text-amber-200 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Menu
          </Link>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Order Information &amp; Checkout
          </h1>
          <p className="mt-2 text-sm sm:text-base text-stone-300">
            Complete details for your selected package and order submission.
          </p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-xs">
            <div className="h-64 sm:h-72 w-full bg-stone-100 overflow-hidden">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900">
                  {selectedProduct.category}
                </span>
                {selectedProduct.packageType && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700 bg-[#F6F1EA] px-3 py-1 rounded-full">
                    <Package className="w-3.5 h-3.5 text-amber-700" />
                    {selectedProduct.packageType}
                  </span>
                )}
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-2xl font-extrabold text-[#1C1410]">
                  {selectedProduct.name}
                </h2>
                <span className="text-xl font-extrabold text-amber-700 shrink-0">
                  Rs. {unitPrice.toLocaleString()}
                </span>
              </div>

              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                {selectedProduct.description}
              </p>

              {selectedProduct.details && (
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 text-sm text-stone-700 leading-relaxed">
                  <strong className="text-[#1C1410]">Package Details:</strong>{" "}
                  {selectedProduct.details}
                </div>
              )}

              <div className="pt-2 flex items-center justify-between border-t border-stone-200">
                <label
                  htmlFor="qty-input"
                  className="text-sm font-bold text-[#1C1410]"
                >
                  Quantity
                </label>
                <input
                  id="qty-input"
                  type="number"
                  min={1}
                  max={50}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="w-24 px-3 py-2 rounded-xl border border-stone-300 bg-white text-center text-sm font-bold text-[#1C1410]"
                />
              </div>

              <div className="flex items-center justify-between text-base sm:text-lg font-extrabold text-[#1C1410]">
                <span>Total Price</span>
                <span className="text-amber-700">
                  Rs. {totalAmount.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-xs">
            {orderPlaced ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                <h2 className="text-2xl font-extrabold text-[#1C1410]">
                  Order Received
                </h2>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  Shukriya <strong className="text-[#1C1410]">{customer.fullName}</strong>! Aapka order{" "}
                  <strong className="text-[#1C1410]">
                    {quantity} x {selectedProduct.name}
                  </strong>{" "}
                  total <strong className="text-amber-700">Rs. {totalAmount.toLocaleString()}</strong> ke sath darj ho gaya hai.
                </p>
                <div className="pt-3 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setOrderPlaced(false)}
                    className="px-5 py-2.5 rounded-xl bg-[#1C1410] text-white text-sm font-semibold hover:bg-amber-700 transition cursor-pointer"
                  >
                    Place Another Order
                  </button>
                  <Link
                    to="/menu"
                    className="px-5 py-2.5 rounded-xl bg-[#F6F1EA] text-[#1C1410] text-sm font-semibold hover:bg-amber-100 transition"
                  >
                    Back to Menu
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePlaceOrder} className="space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
                    Customer &amp; Delivery Info
                  </span>
                  <h2 className="mt-1 text-2xl font-extrabold text-[#1C1410]">
                    Order Form
                  </h2>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={customer.fullName}
                    onChange={handleFieldChange}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-stone-300 text-sm text-[#1C1410] focus:outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={customer.phone}
                    onChange={handleFieldChange}
                    placeholder="0300-1234567"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-stone-300 text-sm text-[#1C1410] focus:outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                    Delivery Address *
                  </label>
                  <textarea
                    name="address"
                    rows={3}
                    required
                    value={customer.address}
                    onChange={handleFieldChange}
                    placeholder="House / Street / Area / City"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-stone-300 text-sm text-[#1C1410] focus:outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                    Notes (Optional)
                  </label>
                  <input
                    type="text"
                    name="notes"
                    value={customer.notes}
                    onChange={handleFieldChange}
                    placeholder="Any delivery or package instructions..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-stone-300 text-sm text-[#1C1410] focus:outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Submit Order — Rs. {totalAmount.toLocaleString()}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}