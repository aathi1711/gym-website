import { Dumbbell, HandCoins, Users2 } from "lucide-react";
import { useState } from "react";



const pillars = [
  {
    icon: (
      <Dumbbell/>
    ),
    title: "Mordern Equipments",
    desc: "Train with modern equipment designed for strength, performance, and better results.",
  },
  {
    icon: (
      <HandCoins/>
    ),
    title: "Affordable Membership",
    desc: "Start your fitness journey with budget-friendly membership options.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Proven Methods",
    desc: "Hypertrophy, strength, endurance — our systems are battle-tested across thousands of athletes.",
  },
  {
    icon: (
     <Users2 />
    ),
    title: "Friendly enviroinment",
    desc: "A culture built on grit, accountability, and lifting each other to new highs.",
  },
];

export default function GymAboutSection() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id='about' className="relative bg-zinc-950 text-white overflow-hidden py-24 px-6 md:px-16 lg:px-24 font-['Barlow_Condensed',_sans-serif]">


      <div className="relative max-w-7xl mx-auto">

        {/* Section label */}
        <p className="uppercase tracking-[0.3em] text-yellow-500 text-sm font-semibold mb-4">
          Who We Are
        </p>

        {/* Two-column header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-end">
          <div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black uppercase leading-none tracking-tight text-white">
              Built for
              <br />
              <span className="text-yellow-500 italic">Beasts.</span>
            </h2>
          </div>
          <div className="lg:max-w-md">
            <p className="text-white text-lg leading-relaxed font-['inter] font-normal">
              Our gym is built to inspire fitness, discipline, and self-improvement. We offer a clean and energetic training space with the equipment and support you need to grow stronger every day. Join us and take the first step toward a better version of yourself.
            </p>
          </div>
        </div>

        {/* Stats row */}
       

        {/* Pillars grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-800">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`relative bg-zinc-950 p-8 transition-colors duration-300 cursor-default ${
                hovered === i ? "bg-zinc-900" : ""
              }`}
            >
              <div
                className={`w-12 h-12 flex items-center justify-center rounded-none mb-6 transition-colors duration-300 ${
                  hovered === i
                    ? "bg-yellow-500 text-black"
                    : "bg-zinc-800 text-yellow-500"
                }`}
              >
                {pillar.icon}
              </div>
              <h3 className="text-lg font-black uppercase tracking-wide mb-3 text-white">
                {pillar.title}
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-['Barlow',_sans-serif] font-normal">
                {pillar.desc}
              </p>
              {hovered === i && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-yellow-500" />
              )}
            </div>
          ))}
        </div>

        {/* Bottom quote strip */}
        <div className="mt-16 border-l-4  border-yellow-500 pl-8">
          <blockquote className="text-2xl md:text-3xl font-black uppercase text-zinc-300 leading-tight max-w-3xl">
            "What hurts today makes you stronger tomorrow."
          </blockquote>
          <p className="mt-4 text-zinc-600 uppercase tracking-widest text-xs font-['Barlow',_sans-serif]">
            — jay cutler
          </p>
        </div>

      </div>
    </section>
  );
}