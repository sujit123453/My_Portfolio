import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="backdrop-blur-md bg-white/5 border-t border-gray-300/10 text-white p-6 mt-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo/Name */}
        <div className="text-2xl font-bold tracking-wide">SUJIT</div>

        {/* Navigation Links */}
        <ul className="flex space-x-6 text-sm font-medium">
          <li className="hover:text-blue-400 transition">
            <a href="#about">About</a>
          </li>
          <li className="hover:text-blue-400 transition">
            <a href="#projects">Projects</a>
          </li>
          <li className="hover:text-blue-400 transition">
            <a href="#contact">Contact</a>
          </li>
        </ul>

        {/* Social Icons */}
        <div className="flex space-x-5 text-xl">
          <a
            href="https://github.com/sujit123453"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition"
          >
            <FaGithub className="hover:text-cyan-400" />
          </a>
          <a
            href="https://www.linkedin.com/in/sujit-kumar0846/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition"
          >
            <FaLinkedin className="hover:text-cyan-400" />
          </a>
          <a
            href="sujitkr0846@gmail.com"
            className="hover:text-gray-300 transition"
          >
            <FaEnvelope className="hover:text-cyan-400" />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-xs text-gray-400 mt-6">
        © {new Date().getFullYear()} Sujit. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
