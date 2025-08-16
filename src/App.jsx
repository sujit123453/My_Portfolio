import React from "react";
import Navbar from "./Components/Navbar";
import HeroSection from "./Components/HeroSection";
import AboutSection from "./Components/AboutSection";
import SkillSection from "./Components/SkillSection";
import ProjectSection from "./Components/ProjectSection";
import ContactSection from "./Components/ContactSection";
import Footer from "./Components/Footer";

const App = () => {
  return (
    <div className="bg-portfolio text-white">
      <div>
        <Navbar />
        <HeroSection />
        <AboutSection />
        <SkillSection />
        <ProjectSection />
        <ContactSection />
      </div>
      <Footer />
    </div>
  );
};

export default App;
