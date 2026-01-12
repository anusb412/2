import { useState } from "react";
import HeaderImg from "../../assets/GlowNest/Header.jpeg";

export default function HeaderC() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative w-full bg-[var(--gn-black)] text-[var(--gn-white)] z-50">
      {/* Background Image */}
      <img
        src={HeaderImg}
        alt="GlowNest Header Background"
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />

      {/* Header Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl md:text-2xl font-bold">GlowNest</div>

        {/* Hamburger */}
        <button
          className="md:hidden text-gray-300 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Navigation */}
        <nav
          className={`absolute md:static top-full left-0 w-full md:w-auto bg-[var(--gn-black)] md:bg-transparent transition-all duration-300 ease-in-out
                      ${menuOpen ? "max-h-screen py-4" : "max-h-0 overflow-hidden"} 
                      flex flex-col md:flex-row gap-4 md:gap-6 text-gray-300 px-4 md:px-0`}
        >
          {["Features", "How It Works", "Pricing", "About Us", "Contact"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="hover:text-[var(--gn-amber)] transition py-2 md:p-0"
            >
              {link}
            </a>
          ))}

          {/* Mobile CTA */}
          <button className="md:hidden w-full mt-2 bg-[var(--gn-amber)] text-black px-6 py-2 rounded-xl font-bold hover:scale-105 transition">
            Get Early Access
          </button>
        </nav>

        {/* Desktop CTA */}
        <button className="hidden md:inline-block bg-[var(--gn-amber)] text-black px-4 py-2 rounded-xl font-bold hover:scale-105 transition">
          Get Early Access
        </button>
      </div>
    </header>
  );
}
