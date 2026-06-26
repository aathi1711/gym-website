import { useState } from "react";

const plans = [
  {
    id: "guest",
    name: "Guest Pass",
    duration: "10 Days",
    price: 250,
    perDay: 25,
    badge: null,
    highlight: false,
    color: "zinc",
    features: [
      "Full gym floor access",
      "Locker room access",
      "Free weights & machines",
      "No commitment",
    ],
    cta: "Try It Out",
  },
  {
    id: "monthly",
    name: "Starter",
    duration: "1 Month",
    price: 500,
    perDay: 16.7,
    badge: null,
    highlight: false,
    color: "zinc",
    features: [
      "Full gym floor access",
      "Locker room access",
      "Free weights & machines",
      "1 fitness assessment",
    ],
    cta: "Get Started",
  },
  {
    id: "quarter",
    name: "Grind",
    duration: "3 Months",
    price: 1000,
    perDay: 11.1,
    badge: "Popular",
    highlight: false,
    color: "zinc",
    features: [
      "Everything in Starter",
      "Group class access",
      "Body composition scan",
      "Nutrition guide",
    ],
    cta: "Start Grinding",
  },
  {
    id: "biannual",
    name: "Beast",
    duration: "6 Months",
    price: 2000,
    perDay: 11.1,
    badge: "Best Value",
    highlight: true,
    color: "yellow",
    features: [
      "Everything in Grind",
      "2 PT sessions/month",
      "Priority equipment booking",
      "Progress tracking app",
    ],
    cta: "Go Beast Mode",
  },
  {
    id: "annual",
    name: "Champion",
    duration: "1 Year",
    price: 4000,
    perDay: 10.9,
    badge: null,
    highlight: false,
    color: "zinc",
    features: [
      "Everything in Beast",
      "Unlimited PT sessions",
      "Supplement starter pack",
      "VIP lounge access",
    ],
    cta: "Become a Champion",
  },
];

export default function GymPricingSection() {
  const [hovered, setHovered] = useState(null);

  return (
    <section
      id="pricing"
      className="bg-zinc-950 text-white py-24 px-6 md:px-16 lg:px-24 overflow-hidden"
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
            Membership Plans
          </p>
          <div className="flex flex-col md:flex-row md:items-end gap-4 justify-between">
            <h2 className="text-5xl md:text-6xl font-black uppercase leading-none">
              Pick Your
              <br />
              <span className="text-yellow-500 italic">Battle Plan.</span>
            </h2>
            <p
              className="text-zinc-500 text-base max-w-xs leading-relaxed"
              style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 400 }}
            >
              No hidden fees. No contracts you can't escape. Just raw access to world-class facilities.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-zinc-800">
          {plans.map((plan, i) => {
            const isHovered = hovered === plan.id;
            const isBeast = plan.highlight;

            return (
              <div
                key={plan.id}
                onMouseEnter={() => setHovered(plan.id)}
                onMouseLeave={() => setHovered(null)}
                className={`relative flex flex-col transition-all duration-300 cursor-pointer
                  ${isBeast
                    ? "bg-yellow-500 text-black"
                    : isHovered
                    ? "bg-zinc-800"
                    : "bg-zinc-950"
                  }`}
              >
                {/* Badge */}
                <div className="h-6 flex items-center px-5 pt-5">
                  {plan.badge && (
                    <span
                      className={`uppercase tracking-widest text-[10px] font-bold px-2 py-0.5
                        ${isBeast
                          ? "bg-black text-yellow-500"
                          : "bg-yellow-500 text-black"
                        }`}
                      style={{ fontFamily: "'Barlow', sans-serif" }}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-col flex-1 p-5 pt-4">
                  {/* Plan name & duration */}
                  <p
                    className={`uppercase tracking-[0.2em] text-xs font-semibold mb-1 ${isBeast ? "text-black/70" : "text-zinc-500"}`}
                    style={{ fontFamily: "'Barlow', sans-serif" }}
                  >
                    {plan.duration}
                  </p>
                  <h3
                    className={`text-2xl font-black uppercase leading-none mb-6 ${isBeast ? "text-black" : "text-white"}`}
                  >
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div className="mb-1">
                    <div className="flex items-start gap-1">
                      <span
                        className={`text-xl font-bold mt-1 ${isBeast ? "text-black/80" : "text-zinc-400"}`}
                        style={{ fontFamily: "'Barlow', sans-serif" }}
                      >
                        ₹
                      </span>
                      <span
                        className={`text-6xl font-black leading-none ${isBeast ? "text-black" : isHovered ? "text-yellow-400" : "text-white"} transition-colors duration-300`}
                      >
                        {plan.price.toLocaleString()}
                      </span>
                    </div>
                    <p
                      className={`text-xs mt-1 ${isBeast ? "text-black/60" : "text-zinc-600"}`}
                      style={{ fontFamily: "'Barlow', sans-serif" }}
                    >
                      ₹{plan.perDay}/day avg
                    </p>
                  </div>

                  {/* Divider */}
                  <div className={`w-full h-px my-5 ${isBeast ? "bg-black/20" : "bg-zinc-800"}`} />

                  {/* Features */}
                  <ul className="flex-1 space-y-3 mb-8">
                    {plan.features.map((f, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2"
                        style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 400 }}
                      >
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          className={`w-4 h-4 mt-0.5 shrink-0 ${isBeast ? "text-black" : "text-yellow-500"}`}
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l3 3 7-7" />
                        </svg>
                        <span className={`text-sm leading-snug ${isBeast ? "text-black/80" : "text-zinc-400"}`}>
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    className={`w-full py-3 uppercase tracking-widest text-xs font-bold transition-all duration-200
                      ${isBeast
                        ? "bg-black text-yellow-500 hover:bg-zinc-900"
                        : isHovered
                        ? "bg-yellow-500 text-black"
                        : "border border-zinc-700 text-zinc-400 hover:border-yellow-500 hover:text-yellow-500"
                      }`}
                    style={{ fontFamily: "'Barlow', sans-serif" }}
                  >
                    {plan.cta}
                  </button>
                </div>

                {/* Bottom accent for hovered non-beast cards */}
                {!isBeast && isHovered && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-yellow-500" />
                )}
              </div>
            );
          })}
        </div>

        {/* Footer note */}
        <div className="mt-8 flex flex-col sm:flex-row justify-between gap-4 border-t border-zinc-800 pt-8">
          <p
            className="text-zinc-600 text-xs uppercase tracking-widest"
            style={{ fontFamily: "'Barlow', sans-serif" }}
          >
            All plans include locker access · GST applicable · Prices in INR
          </p>
          <p
            className="text-zinc-600 text-xs uppercase tracking-widest"
            style={{ fontFamily: "'Barlow', sans-serif" }}
          >
            Questions? Call us at +91 98765 43210
          </p>
        </div>
      </div>
    </section>
  );
}