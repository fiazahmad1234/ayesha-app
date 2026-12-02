import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Menu from "./pages/Menu";
import OrderPage from "./pages/OrderPage";
import Reservation from "./pages/Reservation";
import AdminOrders from "./pages/AdminOrders";
import About from "./pages/About.jsx";
import SelfOrderBill from "./pages/SelfOrderBill";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen w-full flex flex-col bg-[#FAF8F5] text-[#1C1410]">
        <Navbar />
        <main className="flex-1 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/order" element={<OrderPage />} />
            <Route path="/order/:id" element={<OrderPage />} />
            <Route path="/reservation" element={<Reservation />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Reservation />} />
            <Route path="/admin" element={<AdminOrders />} />
             <Route path="/self-order" element={<SelfOrderBill />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}