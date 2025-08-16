import React, { useState } from "react";

const skills = [
  //Programming Languages
  { name: "Java", level: 90, category: "language" },
  { name: "C/C++", level: 80, category: "language" },
  { name: "Python", level: 80, category: "language" },
  { name: "DSA in Java", level: 80, category: "Problem Solving" },

  //Frontend
  { name: "HTML/CSS", level: 95, category: "frontend" },
  { name: "JavaScript", level: 90, category: "frontend" },
  { name: "React", level: 90, category: "frontend" },
  { name: "Tailwind CSS", level: 80, category: "frontend" },

  //Backend
  { name: "Node.js", level: 80, category: "backend" },
  { name: "Express", level: 85, category: "backend" },
  { name: "MongoDB", level: 70, category: "backend" },
  { name: "PostgreSQL", level: 50, category: "backend" },

  //Tools
  { name: "Git/GitHub", level: 80, category: "tools" },
  { name: "Docker", level: 40, category: "tools" },
  { name: "Figma", level: 85, category: "tools" },
  { name: "VS Code", levle: 90, category: "tools" },
];

const categories = ["all", "language", "frontend", "backend", "tools"];

const SkillSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skills) => activeCategory === "all" || skills.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center">
          My <span className="text-cyan-400">Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full transition-colors duration-300 capitalize border border-gray-600 cursor-pointer text-white
                ${
                  activeCategory === category
                    ? "bg-[rgb(34,211,238)] hover:text-black"
                    : "bg-white/5 hover:bg-white/10"
                }`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skills, index) => (
            <div
              key={index}
              className="backdrop-blur-md bg-white/5 border border-gray-400/30 rounded-xl p-4 shadow-lg text-white hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              <div className=" text-left mb-4 text-[rgb(34,211,238)] font-semibold text-lg">
                <h3 className="font-semibold text-lg">{skills.name}</h3>
              </div>
              <div className="w-full h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: skills.level + "%" }}
                />
              </div>
              <div className="text-right mt-1">
                <span className="text-sm text-gray-500">{skills.level}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillSection;
