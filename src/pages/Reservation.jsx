import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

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
      <section className="w-full bg-[#1C1410] text-white border-b border-amber-900/40">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            The Urban Cafe
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Contact Us
          </h1>
          <p className="mt-3 text-sm sm:text-base text-stone-300 max-w-2xl leading-relaxed">
            Have a question, feedback, or table/catering inquiry? Send us a message below.
          </p>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-10 shadow-sm">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h2 className="text-2xl font-bold text-[#1C1410]">
                Message Sent
              </h2>
              <p className="text-sm sm:text-base text-stone-600 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-[#1C1410]">{formData.name}</strong>. Your message regarding{" "}
                <strong className="text-[#1C1410]">{formData.subject}</strong> has been received.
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
                    placeholder="Alex Rivera"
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
                    placeholder="alex@example.com"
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
                    placeholder="(555) 123-4567"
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
                    <option value="Catering & Events">Catering &amp; Events</option>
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
      </section>
    </div>
  );
}