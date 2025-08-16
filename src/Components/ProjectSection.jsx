import { ArrowRight, Code, ExternalLink, Github } from "lucide-react";
import React from "react";

const projects = [
  {
    id: 1,
    title: "JOB PORTAL",
    description:
      "Job Portal Websites where all the recruiters post theri companies jobs and students and employee can apply for theri dreams job.",
    image: "/jobPortal.png",
    tags: ["Reactjs", "TailwindCSS", "Redux-toolkit", "MongoDB"],
    demoUrl: "#",
    gitHubUrl: "https://github.com/sujit123453/JOB-BOARD.git",
  },
  {
    id: 2,
    title: "CHATWITHME",
    description:
      "This is a responsive website, where we can chat each other privately and send their work also.",
    image: "/chatApp.png",
    tags: ["React", "TailwindCSS", "Socket.io"],
    demoUrl: "#",
    gitHubUrl: "https://github.com/sujit123453/ChatWithMe-project.git",
  },
  {
    id: 3,
    title: "DETACTING CORONA CASES",
    description:
      "This is live update of corona cases, it show the cases all over the world",
    image: "/corona.png",
    tags: ["HTML", "CSS", "JAVASCRIPT", "GOOGLE MAP"],
    demoUrl: "#",
    gitHubUrl: "https://github.com/sujit123453/contact-management-system.git",
  },
];

const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 relative px-4">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 text-center">
          Featured <span className="text-cyan-400">Projects</span>
        </h2>
        <p className="text-center mb-12 max-w-2xl mx-auto text-shadow-gray-500">
          Here are some of my recent projects. Each projects was carefully
          creafted with attention to details,performance, and user experience.
        </p>
        <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, key) => (
            <div key={key} className="rounded-lg overflow-hidden shadow-xs">
              <div className="backdrop-blur-md bg-white/5 border border-gray-400/30 rounded-xl p-4 shadow-lg text-white cursor-pointer">
                <div className="h-48 overflow-hidden">
                  <img
                    className="w-full h-full rounded-xl object-cover  hover:scale-110 transition-transform duration-500 "
                    src={project.image}
                    alt={project.title}
                  />
                </div>
                <h2 className="ml-2 p-1">{project.title}</h2>
                {project.tags.map((tag) => (
                  <span
                    className="
                   gap-3 text-xs ml-3"
                  >
                    {tag}
                  </span>
                ))}
                <p className=" ml-3 text-gray-500 text-sm mt-1">
                  {project.description}
                </p>
                <div className="flex p-6 mt-2  justify-between items-center">
                  <div className="flex space-x-5">
                    <a href={project.demoUrl} target="blank">
                      <ExternalLink className="hover:text-cyan-400" />
                    </a>
                    <a href={project.gitHubUrl} target="blank">
                      <Github className="hover:text-cyan-400" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center  mt-12  ">
          <a
            className="flex items-center justify-center gap-4  mx-auto w-fit bg-white/5 border border-gray-700 rounded-full p-3 hover:text-cyan-400 "
            href="https://github.com/sujit123453"
            target="blank"
          >
            {" "}
            Check My GitHub <ArrowRight />{" "}
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
