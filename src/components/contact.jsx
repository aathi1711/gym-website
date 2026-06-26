import { useState } from "react";

// ─── CONTACT SECTION ────────────────────────────────────────────────────────

function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", plan: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.name || !form.phone) return;
    setSent(true);
  };

  const info = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      ),
      label: "Find Us",
      value: "42, Anna Nagar, Madurai — 625020",
      sub: "Tamil Nadu, India",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
        </svg>
      ),
      label: "Call Us",
      value: "+91 98765 43210",
      sub: "Mon – Sat, 6 AM – 10 PM",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      ),
      label: "Email Us",
      value: "join@ironforge.in",
      sub: "Reply within 24 hours",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      label: "Hours",
      value: "Open 24 / 7",
      sub: "Staff present 6 AM – 10 PM",
    },
  ];

  return (
    <section
      id="contact"
      className="bg-zinc-950 text-white py-24 px-6 md:px-16 lg:px-24"
      style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,400;0,600;1,400&family=Barlow+Condensed:ital,wght@0,600;0,700;0,900;1,900&display=swap"
        rel="stylesheet"
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <p className="uppercase tracking-[0.3em] text-yellow-500 text-sm font-semibold mb-4">
            Get In Touch
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-5xl md:text-6xl font-black uppercase leading-none">
              Ready to
              <br />
              <span className="text-yellow-500 italic">Forge?</span>
            </h2>
            <p
              className="text-zinc-500 text-base max-w-xs leading-relaxed"
              style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 400 }}
            >
              Drop us a message, walk in anytime, or just call. We'll get you started.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left — info cards */}
          <div className="flex flex-col gap-4">
            {info.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-5 border border-zinc-800 p-6 hover:border-yellow-500 transition-colors duration-300 group"
              >
                <div className="w-10 h-10 bg-zinc-800 group-hover:bg-yellow-500 text-yellow-500 group-hover:text-black flex items-center justify-center shrink-0 transition-colors duration-300">
                  {item.icon}
                </div>
                <div>
                  <p
                    className="uppercase tracking-widest text-xs text-zinc-600 mb-1"
                    style={{ fontFamily: "'Barlow', sans-serif" }}
                  >
                    {item.label}
                  </p>
                  <p className="text-white font-bold text-lg leading-tight">{item.value}</p>
                  <p
                    className="text-zinc-500 text-sm mt-0.5"
                    style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 400 }}
                  >
                    {item.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right — form */}
          <div className="border border-zinc-800 p-8">
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full py-16 text-center gap-4">
                <div className="w-14 h-14 bg-yellow-500 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-7 h-7 text-black">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="text-3xl font-black uppercase">Message Sent!</h3>
                <p className="text-zinc-500 text-sm" style={{ fontFamily: "'Barlow', sans-serif" }}>
                  We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", phone: "", email: "", plan: "", message: "" }); }}
                  className="mt-4 border border-zinc-700 hover:border-yellow-500 text-zinc-400 hover:text-yellow-500 uppercase tracking-widest text-xs px-6 py-3 transition-colors duration-200"
                  style={{ fontFamily: "'Barlow', sans-serif" }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                <div className="absolute top-0 left-0 w-8 h-1 bg-yellow-500" />

                <p className="uppercase tracking-[0.2em] text-yellow-500 text-xs font-semibold"
                  style={{ fontFamily: "'Barlow', sans-serif" }}>
                  Book a Free Trial
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="uppercase tracking-widest text-[10px] text-zinc-600"
                      style={{ fontFamily: "'Barlow', sans-serif" }}>Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="bg-zinc-800 border border-zinc-700 focus:border-yellow-500 text-white text-sm px-4 py-3 outline-none transition-colors duration-200 placeholder-zinc-600"
                      style={{ fontFamily: "'Barlow', sans-serif" }}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="uppercase tracking-widest text-[10px] text-zinc-600"
                      style={{ fontFamily: "'Barlow', sans-serif" }}>Phone *</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className="bg-zinc-800 border border-zinc-700 focus:border-yellow-500 text-white text-sm px-4 py-3 outline-none transition-colors duration-200 placeholder-zinc-600"
                      style={{ fontFamily: "'Barlow', sans-serif" }}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="uppercase tracking-widest text-[10px] text-zinc-600"
                    style={{ fontFamily: "'Barlow', sans-serif" }}>Email</label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="bg-zinc-800 border border-zinc-700 focus:border-yellow-500 text-white text-sm px-4 py-3 outline-none transition-colors duration-200 placeholder-zinc-600"
                    style={{ fontFamily: "'Barlow', sans-serif" }}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="uppercase tracking-widest text-[10px] text-zinc-600"
                    style={{ fontFamily: "'Barlow', sans-serif" }}>Interested Plan</label>
                  <select
                    name="plan"
                    value={form.plan}
                    onChange={handleChange}
                    className="bg-zinc-800 border border-zinc-700 focus:border-yellow-500 text-sm px-4 py-3 outline-none transition-colors duration-200 text-zinc-400"
                    style={{ fontFamily: "'Barlow', sans-serif" }}
                  >
                    <option value="">Select a plan</option>
                    <option value="guest">Guest Pass — ₹250 / 10 days</option>
                    <option value="monthly">Starter — ₹500 / month</option>
                    <option value="quarter">Grind — ₹1000 / 3 months</option>
                    <option value="biannual">Beast — ₹2000 / 6 months</option>
                    <option value="annual">Champion — ₹4000 / year</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="uppercase tracking-widest text-[10px] text-zinc-600"
                    style={{ fontFamily: "'Barlow', sans-serif" }}>Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Any questions or goals you want to share..."
                    className="bg-zinc-800 border border-zinc-700 focus:border-yellow-500 text-white text-sm px-4 py-3 outline-none transition-colors duration-200 placeholder-zinc-600 resize-none"
                    style={{ fontFamily: "'Barlow', sans-serif" }}
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  className="bg-yellow-500 hover:bg-yellow-400 text-black font-black uppercase tracking-widest text-sm py-4 transition-colors duration-200 mt-2"
                >
                  Send Message →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
