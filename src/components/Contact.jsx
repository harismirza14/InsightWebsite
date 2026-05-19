import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handle = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", company: "", message: "" });
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-coral font-bold tracking-widest uppercase text-xs">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#192a55] mt-2">
            Reach out to us
          </h2>
          <p className="mt-4 text-gray-500">
            Let's talk about your next big idea
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Map Section */}
          <div className="relative rounded-3xl overflow-hidden bg-white shadow-xl h-96 lg:h-auto min-h-80">
            {/* Map styling remains as you defined */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100" />

            {/* Info card overlay */}
            <div className="absolute bottom-6 left-6 right-6 bg-white rounded-2xl p-6 shadow-2xl border border-gray-100">
              <div className="flex flex-col gap-4 text-sm text-[#192a55]">
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-coral flex-shrink-0" />
                  <span>
                    Burj-e-noor Center, Murree Rd, Faizabad, Islamabad
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-coral flex-shrink-0" />
                  <span>+92 333 0000111</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-coral flex-shrink-0" />
                  <span>info@insightcorp.health</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            {sent && (
              <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl text-sm font-medium text-center border border-green-200">
                ✓ Message sent! We'll be in touch shortly.
              </div>
            )}

            <form onSubmit={handle} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">
                    Name *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g Sam"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#192a55]/20 focus:border-[#192a55] transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">
                    Email *
                  </label>
                  <input
                    type="email"
                    placeholder="e.g SamSmith@gmail,com"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#192a55]/20 focus:border-[#192a55] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell us a little about your requirements"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#192a55]/20 focus:border-[#192a55] transition-all resize-none"
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-[#192a55] text-white font-medium hover:bg-[#192a55]/90 transition-all shadow-lg"
                  style={{
                    width: "207.66px",
                    height: "61px",
                    borderRadius: "10px",
                    opacity: "1",
                  }}
                >
                  Book a call
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
