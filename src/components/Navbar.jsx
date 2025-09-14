import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 shadow-lg bg-gradient-to-r from-orange-700 via-gray-900 to-green-800 text-white backdrop-blur-lg w-full">
      <div className="flex justify-between items-center px-2 sm:px-4 md:px-6 py-2 w-full">
        <div className="flex flex-col items-center">
          <img
            src="/owner.jpg"
            alt="Owner"
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-full object-cover object-top border-2 border-yellow-400 shadow-lg hover:scale-110 hover:shadow-yellow-500/70 transition duration-500"
          />
          <p className="mt-0.5 text-[9px] sm:text-xs md:text-sm italic font-semibold text-yellow-300 drop-shadow-md">
            👤 Guruvendra Prajapati
          </p>
        </div>

        <h1 className="flex-1 mx-2 text-center leading-snug">
          <span className="block whitespace-nowrap text-xs sm:text-sm md:text-2xl lg:text-3xl font-extrabold bg-gradient-to-r from-yellow-300 via-white to-green-400 bg-clip-text text-transparent drop-shadow-lg animate-blinkPulse">
            भारत इलेक्ट्रॉनिक & सहज जन सेवा केंद्र
          </span>
          <span className="block whitespace-nowrap text-[11px] sm:text-base md:text-xl font-bold bg-gradient-to-r from-green-300 via-white to-yellow-300 bg-clip-text text-transparent drop-shadow-lg animate-blinkPulse">
            रामपुर गौनरिया
          </span>
        </h1>

        <nav className="hidden md:flex space-x-6 text-sm md:text-base font-semibold">
          {["Home", "Services", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative group transition duration-500"
            >
              <span className="bg-gradient-to-r from-yellow-200 via-white to-green-300 bg-clip-text text-transparent group-hover:from-pink-400 group-hover:to-yellow-400 transition duration-500 drop-shadow-lg">
                {item}
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gradient-to-r from-yellow-300 via-orange-400 to-green-400 transition-all duration-700 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        <button
          className="md:hidden p-2 text-lg sm:text-xl hover:scale-125 transition duration-300"
          onClick={() => setOpen(!open)}
        >
          {open ? "✖" : "☰"}
        </button>
      </div>

      <nav
        className={`md:hidden flex flex-col items-center bg-gradient-to-b from-gray-900 via-green-800 to-orange-700 space-y-3 shadow-lg text-white overflow-hidden transition-all duration-700 ease-in-out ${
          open ? "max-h-96 py-4 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {["Home", "Services", "About", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-base font-bold tracking-wide hover:text-yellow-300 hover:scale-110 transition-all duration-500"
            onClick={() => setOpen(false)}
          >
            {item}
          </a>
        ))}
      </nav>
    </header>
  );
};

export default Navbar;
