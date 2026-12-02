import { useEffect, useMemo, useState } from "react";
import {
  Lock,
  LogOut,
  Printer,
  Trash2,
  Receipt,
  X,
  Search,
  ShoppingBag,
  Banknote,
  TrendingUp,
  User,
  Phone,
  MapPin,
} from "lucide-react";
import {
  deleteOrderFromArray,
  getOrdersFromArray,
  subscribeOrdersArray,
} from "../data/ordersStore";

const ADMIN_USER = "admin";
const ADMIN_PASS = "1234";

const HEADER_IMAGE =
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80";

export default function AdminOrders() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [loginError, setLoginError] = useState("");
  const [ordersList, setOrdersList] = useState(() => getOrdersFromArray());
  const [searchTerm, setSearchTerm] = useState("");
  const [activeBill, setActiveBill] = useState(null);

  useEffect(() => {
    setOrdersList(getOrdersFromArray());
    const unsubscribe = subscribeOrdersArray((latestList) => {
      setOrdersList(latestList);
    });
    return unsubscribe;
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      credentials.username.trim() === ADMIN_USER &&
      credentials.password === ADMIN_PASS
    ) {
      setIsLoggedIn(true);
      setLoginError("");
      setOrdersList(getOrdersFromArray());
    } else {
      setLoginError("Invalid username or password. Use admin / 1234.");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveBill(null);
    setSearchTerm("");
  };

  const handleDelete = (orderNumber) => {
    const updated = deleteOrderFromArray(orderNumber);
    setOrdersList(updated);
    if (activeBill?.orderNumber === orderNumber) {
      setActiveBill(null);
    }
  };

  const handlePrintOrderBill = (order) => {
    setActiveBill(order);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const stats = useMemo(() => {
    const count = ordersList.length;
    const revenue = ordersList.reduce(
      (sum, item) => sum + (Number(item.totalAmount) || 0),
      0
    );
    const avg = count > 0 ? Math.round(revenue / count) : 0;
    return { count, revenue, avg };
  }, [ordersList]);

  const filteredOrders = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return ordersList;
    return ordersList.filter((order) => {
      return (
        String(order.orderNumber || "").toLowerCase().includes(q) ||
        String(order.customer?.fullName || "").toLowerCase().includes(q) ||
        String(order.customer?.phone || "").toLowerCase().includes(q) ||
        String(order.product?.name || "").toLowerCase().includes(q)
      );
    });
  }, [ordersList, searchTerm]);

  return (
    <div className="w-full min-h-screen bg-[#FAF8F5] text-[#1C1410] text-left">
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #admin-order-bill-print,
          #admin-order-bill-print * {
            visibility: visible;
          }
          #admin-order-bill-print {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 24px !important;
            border: none !important;
            box-shadow: none !important;
            background: #ffffff !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Cafe Header Banner */}
      <section className="no-print relative w-full min-h-[240px] sm:min-h-[280px] bg-[#1C1410] text-white border-b border-amber-900/40 overflow-hidden flex items-center">
        <img
          src={HEADER_IMAGE}
          alt="The Urban Cafe Admin Dashboard"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-45 brightness-90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1C1410]/95 via-[#1C1410]/80 to-[#1C1410]/55"
        />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
              The Urban Cafe • Admin Dashboard
            </span>
            <h1 className="mt-1.5 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Orders &amp; Billing
            </h1>
            <p className="mt-2 text-sm sm:text-base text-stone-200 max-w-xl">
              Review incoming orders from the shared array, manage entries, and print customer bills on demand.
            </p>
          </div>

          {isLoggedIn && (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-xs border border-white/15 text-white text-xs sm:text-sm font-bold transition cursor-pointer shrink-0"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          )}
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {!isLoggedIn ? (
          <div className="max-w-md mx-auto bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3.5 pb-5 border-b border-stone-100">
              <span className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 inline-flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-[#1C1410]">
                  Admin Sign In
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Credentials: <strong>admin</strong> / <strong>1234</strong>
                </p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Username
                </label>
                <input
                  type="text"
                  required
                  value={credentials.username}
                  onChange={(e) =>
                    setCredentials((prev) => ({
                      ...prev,
                      username: e.target.value,
                    }))
                  }
                  placeholder="admin"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-stone-300 text-sm text-[#1C1410] focus:outline-none focus:border-amber-600 focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={credentials.password}
                  onChange={(e) =>
                    setCredentials((prev) => ({
                      ...prev,
                      password: e.target.value,
                    }))
                  }
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-stone-300 text-sm text-[#1C1410] focus:outline-none focus:border-amber-600 focus:bg-white transition"
                />
              </div>

              {loginError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-xl bg-[#1C1410] hover:bg-amber-700 text-white text-sm font-bold shadow-xs transition cursor-pointer"
              >
                Access Orders Panel
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Printable Bill Card */}
            {activeBill && (
              <div
                id="admin-order-bill-print"
                className="max-w-2xl mx-auto bg-white rounded-3xl border-2 border-[#1C1410] p-6 sm:p-8 shadow-md space-y-6"
              >
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-dashed border-stone-300">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
                      The Urban Cafe • Official Bill
                    </span>
                    <h2 className="text-2xl font-extrabold text-[#1C1410] mt-0.5">
                      Invoice #{activeBill.orderNumber}
                    </h2>
                    <p className="text-xs text-stone-500 mt-1">
                      Tirath Power Plant Road, Chunian, Kasur • 03074436878 • 03296454008
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveBill(null)}
                    aria-label="Close Bill Preview"
                    className="no-print p-2 rounded-xl text-stone-500 hover:bg-stone-100 hover:text-[#1C1410] transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                  <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 space-y-1.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                      Customer Details
                    </p>
                    <p>
                      <strong>Name:</strong> {activeBill.customer?.fullName}
                    </p>
                    <p>
                      <strong>Phone:</strong> {activeBill.customer?.phone}
                    </p>
                    <p>
                      <strong>Address:</strong> {activeBill.customer?.address}
                    </p>
                    {activeBill.customer?.notes && (
                      <p>
                        <strong>Notes:</strong> {activeBill.customer.notes}
                      </p>
                    )}
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 space-y-1.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
                      Order Summary
                    </p>
                    <p>
                      <strong>Placed:</strong> {activeBill.placedAt}
                    </p>
                    <p>
                      <strong>Item:</strong> {activeBill.product?.name}
                    </p>
                    {activeBill.product?.packageType && (
                      <p>
                        <strong>Package:</strong> {activeBill.product.packageType}
                      </p>
                    )}
                    <p>
                      <strong>Rate × Qty:</strong> Rs.{" "}
                      {Number(activeBill.unitPrice || 0).toLocaleString()} ×{" "}
                      {activeBill.quantity}
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:px-6 rounded-2xl bg-[#1C1410] text-white flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-300">
                    Grand Total
                  </span>
                  <span className="text-xl sm:text-2xl font-extrabold">
                    Rs. {Number(activeBill.totalAmount || 0).toLocaleString()}
                  </span>
                </div>

                <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="text-xs text-stone-500">
                    Good Food. Great Mood. • Thank you for ordering!
                  </p>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-sm font-bold inline-flex items-center gap-2 shadow-xs transition cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Bill</span>
                  </button>
                </div>
              </div>
            )}

            {/* Overview Stats */}
            <div className="no-print grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              <div className="bg-white rounded-2xl border border-stone-200/90 p-5 shadow-xs flex items-center gap-4">
                <span className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 inline-flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    Active Orders
                  </p>
                  <p className="text-2xl font-extrabold text-[#1C1410] mt-0.5">
                    {stats.count}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-stone-200/90 p-5 shadow-xs flex items-center gap-4">
                <span className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-800 inline-flex items-center justify-center shrink-0">
                  <Banknote className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    Total Order Value
                  </p>
                  <p className="text-2xl font-extrabold text-[#1C1410] mt-0.5">
                    Rs. {stats.revenue.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-stone-200/90 p-5 shadow-xs flex items-center gap-4">
                <span className="w-11 h-11 rounded-2xl bg-[#F6F1EA] text-[#1C1410] inline-flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5 text-amber-700" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    Average Order
                  </p>
                  <p className="text-2xl font-extrabold text-[#1C1410] mt-0.5">
                    Rs. {stats.avg.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Filter / Search Bar */}
            <div className="no-print bg-white rounded-2xl border border-stone-200/90 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#1C1410]">
                  Order Queue ({filteredOrders.length})
                </h2>
                <p className="text-xs text-stone-500">
                  Click Print Bill to generate a clean printable invoice for any order.
                </p>
              </div>

              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search order #, customer, phone, item..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-stone-200 text-sm text-[#1C1410] placeholder:text-stone-400 focus:outline-none focus:border-amber-600 focus:bg-white transition"
                />
              </div>
            </div>

            {/* Orders List */}
            {filteredOrders.length === 0 ? (
              <div className="no-print bg-white rounded-3xl border border-stone-200/90 p-12 text-center shadow-xs">
                <span className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-stone-200 text-stone-400 inline-flex items-center justify-center mx-auto mb-3">
                  <Receipt className="w-6 h-6" />
                </span>
                <p className="text-base font-extrabold text-[#1C1410]">
                  {ordersList.length === 0
                    ? "No orders in the array yet"
                    : "No orders match your search"}
                </p>
                <p className="text-sm text-stone-500 mt-1 max-w-md mx-auto">
                  {ordersList.length === 0
                    ? "New customer orders from the menu will appear here automatically."
                    : "Try clearing the search box to see all stored orders."}
                </p>
              </div>
            ) : (
              <div className="no-print space-y-4">
                {filteredOrders.map((order) => (
                  <div
                    key={order.orderNumber}
                    className="bg-white rounded-2xl border border-stone-200/90 p-5 sm:p-6 shadow-xs hover:border-amber-400/70 transition flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                  >
                    <div className="space-y-2.5 text-sm">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#1C1410] text-amber-300 tracking-wide">
                          {order.orderNumber}
                        </span>
                        <span className="text-xs font-medium text-stone-500">
                          {order.placedAt}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800 border border-amber-200/80">
                          Rs. {Number(order.totalAmount || 0).toLocaleString()}
                        </span>
                      </div>

                      <div>
                        <p className="font-extrabold text-base sm:text-lg text-[#1C1410]">
                          {order.product?.name}
                        </p>
                        <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                          Qty: <strong>{order.quantity}</strong> × Rs.{" "}
                          {Number(order.unitPrice || 0).toLocaleString()}
                          {order.product?.packageType
                            ? ` • Package: ${order.product.packageType}`
                            : ""}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm text-stone-700 pt-0.5">
                        <span className="inline-flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                          <strong>{order.customer?.fullName}</strong>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                          {order.customer?.phone}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                          {order.customer?.address}
                        </span>
                      </div>

                      {order.customer?.notes && (
                        <p className="text-xs text-stone-500 bg-[#FAF8F5] border border-stone-200/70 rounded-xl px-3 py-2">
                          <strong className="text-stone-700">Notes:</strong>{" "}
                          {order.customer.notes}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-stone-100">
                      <button
                        type="button"
                        onClick={() => handlePrintOrderBill(order)}
                        className="px-4 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-xs transition cursor-pointer"
                      >
                        <Printer className="w-4 h-4" />
                        <span>Print Bill</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(order.orderNumber)}
                        className="px-3.5 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}