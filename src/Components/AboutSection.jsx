import {
  BadgeCheck,
  Briefcase,
  Code,
  Database,
  User,
  Wrench,
} from "lucide-react";
import React from "react";

const AboutSection = () => {
  return (
    <section id="about" className="py-2 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center ">
          About <span className="text-cyan-400">Me</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-xl font-semibold underline decoration-gray-400">
              Passionate Web Developer $ Tech Creator
            </h3>
            <p className="text-gray-300">
              With over 1 years of experience in web development, I specialize
              in creating responsive,accessible, and performant web applications
              using modern technologies.
            </p>
            <p className=" text-gray-300">
              I'm passionate about creating elegant solutions to complex
              problems,and I'm constantly learning new technologies and
              techniques to stay at the forefront of the ever-evolving web
              landscape.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-3 justify-center">
              <a
                href="#contact"
                className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full hover:from-pink-600 hover:to-purple-600 transition"
              >
                Get In Touch
              </a>
              <a
                href="/sujitResume.pdf"
                target="blank"
                className="px-6 py-2 rounded-full border border-gray-400 text-white hover:bg-white/10 transition-colors duration-300"
              >
                Download Cv
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {/* Card 1 */}
            <div className="backdrop-blur-md bg-white/5 border border-gray-400/30 rounded-xl p-4 shadow-lg text-white hover:scale-105 transition-transform duration-300 cursor-pointer">
              <div className="flex gap-3">
                <Code className=" text-cyan-400" />

                <h3 className="text-xl font-semibold  ">Web Development</h3>
              </div>
              <div>
                <p className="text-gray-300">
                  Creating responsive websites and web applications with modern
                  frameworks.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="backdrop-blur-md bg-white/5 border border-gray-400/30 rounded-xl p-4 shadow-lg text-white hover:scale-105 transition-transform duration-300 cursor-pointer">
              <div className="flex gap-3">
                <User className=" text-cyan-400" />

                <h3 className="text-xl font-semibold  ">UI/UX Design</h3>
              </div>
              <div>
                <p className="text-gray-300">
                  Designing intuitive user interfaces and seamless user
                  experiences.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="backdrop-blur-md bg-white/5 border border-gray-400/30 rounded-xl p-4 shadow-lg  text-white hover:scale-105 transition-transform duration-300 cursor-pointer">
              <div className="flex gap-3">
                <Briefcase className=" text-cyan-400" />

                <h3 className="text-xl font-semibold  ">Project Management</h3>
              </div>
              <div>
                <p className="text-gray-300">
                  Leading projects from conception to completion with agile
                  methodologies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
