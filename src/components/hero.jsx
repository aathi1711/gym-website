
import gymHero from "../assets/gymhero.png";

export default function GymHeroSection() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-500 to-yellow-400 overflow-hidden">
      
      {/* Navbar */}
      <nav className="w-full fixed bg-zinc-900 z-20 flex items-center justify-between px-5 sm:px-8 md:px-16 py-6 md:py-8">
        
        {/* Logo */}
        <h1 className="text-xl sm:text-2xl font-extrabold font-bebas tracking-wide text-yellow-500">
          CHOLAN <span className="text-white">FITNESS</span>
        </h1>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center gap-8 text-white font-bebas">
          <li>
            <a href="#home" className="hover:text-white transition duration-300">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-white transition duration-300">
              About
            </a>
          </li>
          <li>
            <a
              href="#gallery"
              className="hover:text-white transition duration-300"
            >
              Gallery
            </a>
          </li>
          <li>
            <a
              href="#pricing"
              className="hover:text-white transition duration-300"
            >
              Pricing
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="hover:text-white transition duration-300"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id='home' className=" flex flex-col-reverse md:flex-row items-center min-h-[85vh]">
         
        {/* Left Content */}
        <div className="flex flex-col justify-center w-full md:w-1/2 px-5 sm:px-8 md:px-16 py-10 text-center md:text-left">
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bebas text-gray-800 font-extrabold leading-tight">
            TRANSFORM YOUR{" "}
            <span className="text-white ">BODY</span>, BUILD YOUR{" "}
            <span className="text-white" >CONFIDENCE</span>
          </h2>

          <p className="mt-5 text-gray-800 font-inter text-lg max-w-lg mx-auto md:mx-0">
            Achieve your fitness goals with expert trainers, modern equipment,
            and personalized workout plans.
          </p>

          <button className="bg-gray-800 hover:bg-gray-700 text-white font-inter mt-6 text-sm font-bold uppercase tracking-widest px-8 py-4 transition-colors duration-200 rounded-lg w-full sm:w-[250px] mx-auto md:mx-0">
            JOIN NOW
          </button>
        </div>

        {/* Right Image */}
        <div className="flex justify-center items-center w-full md:w-1/2 relative ">
          
          {/* Glow Effect */}
          <div className="absolute w-[220px] h-[220px] sm:w-[320px] sm:h-[320px] bg-white blur-[100px] opacity-40 rounded-full"></div>

          <img
            src={gymHero}
            alt="Gym Hero"
            className="object-contain z-10 w-[260px] sm:w-[380px] md:w-[450px] mt-20"
          />
        </div>
      </section>
    </div>
  );
}