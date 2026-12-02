import { useState } from "react";
import {
  CheckCircle2,
  Send,
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

const HEADER_IMAGE =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80";

const initialFormState = {
  name: "",
  email: "",
  phone: "",
  subject: "General Inquiry",
  message: "",
};

export default function Reservation() {
  const [formData, setFormData] = useState(initialFormState);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData(initialFormState);
  };

  return (
    <div className="w-full min-h-screen bg-[#FAF8F5] text-[#1C1410] text-left">
      {/* Updated Header Image */}
      <section className="relative w-full min-h-[260px] sm:min-h-[300px] bg-[#1C1410] text-white border-b border-amber-900/40 overflow-hidden flex items-center">
        <img
          src={HEADER_IMAGE}
          alt="The Urban Cafe Warm Interior Banner"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55 brightness-95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1C1410]/90 via-[#1C1410]/70 to-[#1C1410]/45"
        />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
            The Urban Cafe • Good Food. Great Mood.
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Contact Us
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-stone-200 max-w-2xl leading-relaxed">
            Have a question, feedback, or table/catering inquiry? Reach out directly by email or send us a message.
          </p>
        </div>
      </section>

      {/* 2-Column Section: Left Contact / Email Card, Right Form */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Column 1: Email & Contact Details */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
                Direct Contact
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1C1410]">
                Get in Touch
              </h2>
              <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                For orders, table bookings, catering, or general inquiries, contact us directly using the details below.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href="mailto:fiazahmad1072@gmail.com"
                className="p-4 rounded-2xl bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-200/80 flex items-start gap-3.5 transition group"
              >
                <span className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 inline-flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    Email Address
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#1C1410] group-hover:text-amber-700 break-all mt-0.5">
                    fiazahmad1072@gmail.com
                  </p>
                </div>
              </a>

              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 inline-flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                <div className="text-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    Phone Numbers
                  </p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2 font-bold text-[#1C1410]">
                    <a href="tel:03074436878" className="hover:text-amber-700">
                      03074436878
                    </a>
                    <span className="text-stone-400">•</span>
                    <a href="tel:03296454008" className="hover:text-amber-700">
                      03296454008
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 inline-flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>
                <div className="text-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    Location
                  </p>
                  <p className="font-semibold text-[#1C1410] mt-0.5">
                    Tirath Power Plant Road, Chunian, Kasur
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 inline-flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </span>
                <div className="text-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    Service &amp; Delivery
                  </p>
                  <p className="font-semibold text-[#1C1410] mt-0.5">
                    Dine-In, Takeaway &amp; Free Home Delivery
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Professional Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-10 shadow-sm">
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h2 className="text-2xl font-bold text-[#1C1410]">
                  Message Sent
                </h2>
                <p className="text-sm sm:text-base text-stone-600 max-w-md mx-auto leading-relaxed">
                  Thank you,{" "}
                  <strong className="text-[#1C1410]">{formData.name}</strong>.
                  Your message regarding{" "}
                  <strong className="text-[#1C1410]">{formData.subject}</strong>{" "}
                  has been received.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-3 rounded-xl bg-[#1C1410] text-white text-sm font-semibold hover:bg-amber-700 transition cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
                    Send an Inquiry
                  </span>
                  <h2 className="mt-1 text-2xl font-extrabold text-[#1C1410]">
                    Write to Us
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-stone-300 text-sm text-[#1C1410] placeholder:text-stone-400 focus:outline-none focus:border-amber-600 focus:bg-white transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-stone-300 text-sm text-[#1C1410] placeholder:text-stone-400 focus:outline-none focus:border-amber-600 focus:bg-white transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="0300-1234567"
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-stone-300 text-sm text-[#1C1410] placeholder:text-stone-400 focus:outline-none focus:border-amber-600 focus:bg-white transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                      Topic
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-stone-300 text-sm text-[#1C1410] focus:outline-none focus:border-amber-600 focus:bg-white transition"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Table Booking">Table Booking</option>
                      <option value="Catering & Events">
                        Catering &amp; Events
                      </option>
                      <option value="Feedback">Feedback</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-stone-300 text-sm text-[#1C1410] placeholder:text-stone-400 focus:outline-none focus:border-amber-600 focus:bg-white transition"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition cursor-pointer shadow-sm"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}