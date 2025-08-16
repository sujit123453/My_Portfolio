import React from "react";
import { Typewriter } from "react-simple-typewriter";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center  px-6">
      <div className="max-w-4xl w-full flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        {/* Left Side - Text */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Hi, I'm <span className="text-cyan-400">Sujit</span>
          </h1>

          <span className="text-xl md:text-2xl font-medium text-cyan-300">
            <Typewriter
              words={[
                "Frontend Developer",
                "Backend Developer",
                "Problem Solver",
              ]}
              loop
              cursor
              cursorStyle="|"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </span>

          <p className="text-gray-300 mt-4 max-w-md mx-auto md:mx-0">
            I build modern and scalable web apps using the MERN stack and
            Tailwind CSS. Let's create something amazing!
          </p>

          <div className="flex gap-4 mt-6 justify-center md:justify-start">
            <a
              href="#projects"
              className="bg-cyan-400 text-black px-6 py-2 rounded-full font-semibold hover:bg-cyan-300 transition"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-2 rounded-full border border-gray-400 text-white hover:bg-white/10 transition-colors duration-300"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="flex-1 flex justify-center">
          <img
            src="/profile.jpeg" // Change to your actual image path
            alt="Sujit Profile"
            className="w-[260px] h-[400px] object-cover rounded-xl shadow-lg border-2 border-cyan-400 hover:scale-105 transition-transform duration-300"
          />
        </div>
        <hr className="h-1 bg-gradient-to-r from-cyan-400 via-cyan-600 to-cyan-400 border-0 rounded-full my-8" />
      </div>
    </section>
  );
};

export default HeroSection;
