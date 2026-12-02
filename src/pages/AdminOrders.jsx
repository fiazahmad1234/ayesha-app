import { useCallback, useEffect, useState } from "react";
import {
  Lock,
  LogOut,
  Printer,
  Trash2,
  Receipt,
  RefreshCw,
  X,
} from "lucide-react";
import {
  deleteSharedOrder,
  getSharedOrders,
} from "../data/ordersStore";

const ADMIN_USER = "admin";
const ADMIN_PASS = "1234";
const ADMIN_AUTH_KEY = "urban_cafe_admin_logged_in";

export default function AdminOrders() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => sessionStorage.getItem(ADMIN_AUTH_KEY) === "true"
  );
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [loginError, setLoginError] = useState("");
  const [ordersList, setOrdersList] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [activeBill, setActiveBill] = useState(null);

  const loadOrders = useCallback(async () => {
    setLoadingOrders(true);
    setLoadError("");
    try {
      const list = await getSharedOrders();
      setOrdersList(Array.isArray(list) ? list : []);
    } catch {
      setLoadError("Shared orders load nahi ho sake. Endpoint/connection check karein.");
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    if (!isLoggedIn) return;
    loadOrders();

    const intervalId = window.setInterval(() => {
      getSharedOrders()
        .then((list) => {
          if (Array.isArray(list)) {
            setOrdersList(list);
          }
        })
        .catch(() => {});
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isLoggedIn, loadOrders]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (
      credentials.username.trim() === ADMIN_USER &&
      credentials.password === ADMIN_PASS
    ) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, "true");
      setIsLoggedIn(true);
      setLoginError("");
      await loadOrders();
    } else {
      setLoginError("Invalid username or password. (Use: admin / 1234)");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_AUTH_KEY);
    setIsLoggedIn(false);
    setActiveBill(null);
  };

  const handleDelete = async (orderNumber) => {
    try {
      const updated = await deleteSharedOrder(orderNumber);
      setOrdersList(updated);
      if (activeBill?.orderNumber === orderNumber) {
        setActiveBill(null);
      }
    } catch {
      setLoadError("Order delete karne mein masla aaya.");
    }
  };

  const handlePrintOrderBill = (order) => {
    setActiveBill(order);
    setTimeout(() => {
      window.print();
    }, 100);
  };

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

      <section className="no-print w-full bg-[#1C1410] text-white border-b border-amber-900/40">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              The Urban Cafe • Admin Panel
            </span>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Orders List &amp; Bill Print
            </h1>
            <p className="mt-2 text-sm text-stone-300">
              All submitted orders across sessions. Print any order bill to send with delivery.
            </p>
          </div>

          {isLoggedIn && (
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={loadOrders}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold transition cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-semibold transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {!isLoggedIn ? (
          <div className="max-w-md mx-auto bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 inline-flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-[#1C1410]">
                  Admin Login
                </h2>
                <p className="text-xs text-stone-500">
                  Login: <strong>admin</strong> / <strong>1234</strong>
                </p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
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
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-stone-300 text-sm focus:outline-none focus:border-amber-600 focus:bg-white"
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
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-stone-300 text-sm focus:outline-none focus:border-amber-600 focus:bg-white"
                />
              </div>

              {loginError && (
                <p className="text-xs font-semibold text-red-600">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#1C1410] hover:bg-amber-700 text-white text-sm font-bold transition cursor-pointer"
              >
                Login
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            {activeBill && (
              <div
                id="admin-order-bill-print"
                className="max-w-2xl mx-auto bg-white rounded-3xl border-2 border-[#1C1410] p-6 sm:p-8 shadow-md space-y-5"
              >
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-200">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
                      The Urban Cafe • Order Bill
                    </span>
                    <h2 className="text-2xl font-extrabold text-[#1C1410]">
                      Bill #{activeBill.orderNumber}
                    </h2>
                    <p className="text-xs text-stone-500 mt-1">
                      Tirath Power Plant Road, Chunian, Kasur • 03074436878 / 03296454008
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveBill(null)}
                    aria-label="Close Bill"
                    className="no-print p-2 rounded-lg text-stone-500 hover:bg-stone-100 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase text-amber-700">
                      Customer Info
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

                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase text-amber-700">
                      Order Info
                    </p>
                    <p>
                      <strong>Date:</strong> {activeBill.placedAt}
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
                      <strong>Qty × Price:</strong> {activeBill.quantity} × Rs.{" "}
                      {Number(activeBill.unitPrice || 0).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#1C1410] text-white flex items-center justify-between">
                  <span className="text-sm font-bold uppercase tracking-wider text-amber-300">
                    Total Bill
                  </span>
                  <span className="text-xl font-extrabold">
                    Rs. {Number(activeBill.totalAmount || 0).toLocaleString()}
                  </span>
                </div>

                <div className="no-print flex justify-end">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    Print Bill
                  </button>
                </div>
              </div>
            )}

            <div className="no-print flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#1C1410]">
                All Orders ({ordersList.length})
              </h2>
            </div>

            {loadError && (
              <p className="no-print text-xs font-semibold text-red-600">
                {loadError}
              </p>
            )}

            {loadingOrders ? (
              <div className="no-print bg-white rounded-2xl border border-stone-200 p-10 text-center text-sm text-stone-600">
                Loading orders...
              </div>
            ) : ordersList.length === 0 ? (
              <div className="no-print bg-white rounded-2xl border border-stone-200 p-10 text-center">
                <Receipt className="w-10 h-10 text-stone-400 mx-auto mb-2" />
                <p className="text-base font-bold text-[#1C1410]">
                  No orders found yet
                </p>
                <p className="text-sm text-stone-500 mt-1">
                  Orders placed from any browser or user will appear here after admin login.
                </p>
              </div>
            ) : (
              <div className="no-print grid grid-cols-1 gap-4">
                {ordersList.map((order) => (
                  <div
                    key={order.orderNumber}
                    className="bg-white rounded-2xl border border-stone-200/90 p-5 sm:p-6 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                  >
                    <div className="space-y-1.5 text-sm">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#1C1410] text-amber-300">
                          {order.orderNumber}
                        </span>
                        <span className="text-xs text-stone-500">
                          {order.placedAt}
                        </span>
                        <span className="text-sm font-extrabold text-amber-700">
                          Rs. {Number(order.totalAmount || 0).toLocaleString()}
                        </span>
                      </div>

                      <p className="font-bold text-base text-[#1C1410]">
                        {order.product?.name}{" "}
                        <span className="text-xs font-semibold text-stone-600">
                          (Qty: {order.quantity}
                          {order.product?.packageType
                            ? ` • ${order.product.packageType}`
                            : ""}
                          )
                        </span>
                      </p>

                      <p className="text-stone-700">
                        <strong>Customer:</strong> {order.customer?.fullName} •{" "}
                        <strong>Phone:</strong> {order.customer?.phone}
                      </p>
                      <p className="text-stone-600">
                        <strong>Address:</strong> {order.customer?.address}
                        {order.customer?.notes
                          ? ` • Notes: ${order.customer.notes}`
                          : ""}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handlePrintOrderBill(order)}
                        className="px-4 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition cursor-pointer"
                      >
                        <Printer className="w-4 h-4" />
                        Print Bill
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(order.orderNumber)}
                        className="px-3.5 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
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