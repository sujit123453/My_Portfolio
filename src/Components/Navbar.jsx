import { useState, useEffect, useRef } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }

    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  return (
    <nav className="w-full px-8 py-4 flex items-center justify-between bg-transparent text-white relative z-50">
      {/* Logo */}
      <div className="text-2xl font-bold ml-10">
        <span className="text-cyan-400">
          SUJIT'S <span></span>
        </span>
        <span className="text-white">PORTFOLIO</span>
      </div>

      {/* Desktop Links */}
      <ul className="hidden md:flex space-x-8 text-sm font-medium gap-10 mr-10">
        <li>
          <a href="#home" className="hover:text-cyan-300 transition">
            Home
          </a>
        </li>
        <li>
          <a href="#about" className="hover:text-cyan-300 transition">
            About
          </a>
        </li>
        <li>
          <a href="#skills" className="hover:text-cyan-300 transition">
            Skills
          </a>
        </li>
        <li>
          <a href="#projects" className="hover:text-cyan-300 transition">
            Projects
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:text-cyan-300 transition">
            Contact
          </a>
        </li>
      </ul>

      {/* Mobile Menu Icon */}
      <div className="md:hidden">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="focus:outline-none"
        >
          {menuOpen ? (
            // Close (X) Icon
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Hamburger Icon
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <ul
          ref={menuRef}
          className="absolute top-16 right-8 bg-black/80 backdrop-blur-lg rounded-xl px-6 py-4 space-y-4 text-sm font-medium md:hidden transition-all duration-300 animate-fade-in scale-100 z-50 shadow-lg"
        >
          <li>
            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="block text-white hover:text-cyan-300"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#projects"
              onClick={() => setMenuOpen(false)}
              className="block text-white hover:text-cyan-300"
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="block text-white hover:text-cyan-300"
            >
              Contact
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
