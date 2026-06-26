import { useState } from "react";
import powerHouse from "../assets/powerHouse.jpeg";
import dumbellRack from "../assets/dumbell_rack.jpeg";
import qualityMachines from "../assets/quality_machines.jpeg";
import freeSpace from "../assets/freeSpace.jpeg";
import cardio from "../assets/cardio_machines.jpeg";
import weights from "../assets/weights.jpeg";


const images = [
  {
    src: powerHouse,
    alt: "Main gym floor with weights",
    label: "The Power House",
    span: "col-span-2 row-span-2",
  },
  {
    src: freeSpace,
    alt: "Barbell rack close-up",
    label: "Free Space",
    span: "col-span-1 row-span-1",
  },
  {
    src: dumbellRack,
    alt: "Athlete on bench press",
    label: "Dumbell Rack",
    span: "col-span-1 row-span-1",
  },
  {
    src: cardio,
    alt: "Cardio machines in a row",
    label: "Cardio Deck",
    span: "col-span-1 row-span-1",
  },
  {
    src: weights,
    alt: "Quality Weights & Barbells",
    label: "Quality Weights & Barbells",
    span: "col-span-1 row-span-1",
  },
  {
    src:qualityMachines,
    alt: "Trainer helping client",
    label: "High Quality Machines",
    span: "col-span-2 row-span-1",
  },
];

export default function GymGallerySection() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section
      id="gallery"
      className=" bg-zinc-950 text-white py-24 px-6 md:px-16 lg:px-24 font-['Barlow_Condensed',_sans-serif]"
      style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;600&family=Barlow+Condensed:ital,wght@0,700;0,900;1,900&display=swap"
        rel="stylesheet"
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <p className="uppercase tracking-[0.3em] text-yellow-500 text-sm font-semibold mb-3">
              Inside cholan fitness
            </p>
            <h2 className="text-5xl md:text-6xl font-black uppercase leading-none text-white">
              See The
              <br />
              <span className="text-yellow-500 italic">power house.</span>
            </h2>
          </div>
          <p
            className="text-zinc-500 text-base max-w-xs leading-relaxed"
            style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 400 }}
          >
            World-class equipment. Zero excuses. Take a look at the space where
            limits are shattered daily.
          </p>
        </div>

        {/* Mosaic Grid */}
        <div className="grid grid-cols-4 grid-rows-3 gap-2 h-[600px] md:h-[700px]">
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative group overflow-hidden cursor-pointer ${img.span}`}
              onClick={() => setLightbox(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300" />

              {/* Orange corner accent */}
              <div className="absolute top-0 left-0 w-0 h-0 group-hover:w-10 group-hover:h-10 bg-yellow-500 transition-all duration-300 ease-out" />

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                <span className="uppercase tracking-widest text-xs text-yellow-400 font-semibold block mb-1"
                  style={{ fontFamily: "'Barlow', sans-serif" }}>
                  {img.label}
                </span>
                <div className="w-8 h-0.5 bg-yellow-500" />
              </div>

              {/* Expand icon */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-8 h-8 border border-white/60 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-zinc-800 pt-8">
        
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              className="absolute -top-10 right-0 text-zinc-400 hover:text-white uppercase tracking-widest text-xs flex items-center gap-2 transition-colors"
              onClick={() => setLightbox(null)}
              style={{ fontFamily: "'Barlow', sans-serif" }}
            >
              Close
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="relative">
              <div className="absolute top-0 left-0 w-12 h-1 bg-yellow-500" />
              <img
                src={lightbox.src.replace("w=600", "w=1200").replace("w=800", "w=1200")}
                alt={lightbox.alt}
                className="w-full object-cover max-h-[80vh]"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <span className="uppercase tracking-[0.3em] text-yellow-500 text-xs font-semibold"
                  style={{ fontFamily: "'Barlow', sans-serif" }}>
                  {lightbox.label}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}