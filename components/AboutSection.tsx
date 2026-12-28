"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import LottieComponent from "./LottieComponent";

const tabs = [
  { id: "skills", label: "Skills", number: "01" },
  { id: "experience", label: "Experience", number: "02" },
  { id: "education", label: "Education", number: "03" },
];

const skills = [
  "React.js",
  "Next.js",
  "JavaScript (ES6+)",
  "TypeScript",
  "Tailwind CSS",
  "Responsive Design",
  "RESTful APIs",
  "Redux",
  "Context API",
  "WebSocket / SignalR",
  "Git & GitHub",
  "Design Systems",
];

const AboutSection = () => {
  const [activeTab, setActiveTab] = useState("skills");

  return (
    <section
      id="about"
      className="relative w-full mt-10 py-16 scroll-mt-20 overflow-hidden"
    >
      {/* Full width background decoration */}
      <div className="absolute top-1/3 -left-32 w-72 h-72 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-96 h-72 bg-pink-600/[0.06] blur-[120px] rounded-full pointer-events-none" />

      {/* Content container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-8 h-px bg-purple-400" />
            <span className="text-sm tracking-[0.3em] uppercase text-purple-300">
              Discover my journey
            </span>
            <span className="w-8 h-px bg-purple-400" />
          </div>

          <h2 className="text-center text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            About{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Me.
            </span>
          </h2>

          <p className="text-center text-gray-500 mt-5 max-w-xl mx-auto leading-7">
            A little about who I am, what I do, and the technologies
            I use to bring ideas to life.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">

          {/* Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-center min-h-[300px] lg:min-h-[450px]"
          >
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-purple-600/10 blur-[100px]" />

            <div className="relative w-full max-w-[480px]">
              <LottieComponent />
            </div>

            {/* Decorative corner labels */}
            <div className="absolute top-5 left-2 sm:left-8 px-4 py-3 rounded-xl border border-white/10 bg-[#171222]/80 backdrop-blur-xl">
              <p className="text-xs text-gray-500">My mindset</p>
              <p className="text-sm font-semibold text-purple-300 mt-1">
                Always learning.
              </p>
            </div>

            <div className="absolute bottom-5 right-2 sm:right-8 px-4 py-3 rounded-xl border border-white/10 bg-[#171222]/80 backdrop-blur-xl">
              <p className="text-xs text-gray-500">My focus</p>
              <p className="text-sm font-semibold text-pink-300 mt-1">
                User experience.
              </p>
            </div>
          </motion.div>

          {/* About information */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full"
          >
            <p className="text-purple-300 text-sm font-medium tracking-widest uppercase mb-4">
              Who I am
            </p>

            <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
              Creating meaningful experiences through
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {" "}frontend development.
              </span>
            </h3>

            <p className="text-gray-400 leading-8 text-base mt-6">
              I'm a Frontend Developer with over 2 years of experience
              building and maintaining web applications using React.js,
              Next.js, and TypeScript.
            </p>

            <p className="text-gray-400 leading-8 text-base mt-4">
              I enjoy developing reusable components, building scalable
              frontend structures, integrating APIs, and creating
              responsive user interfaces. I'm passionate about clean
              code, maintainability, and delivering intuitive user
              experiences.
            </p>

            {/* Tabs */}
            <div className="flex items-center gap-2 sm:gap-5 mt-10 border-b border-white/10">
              {tabs.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center gap-2 pb-4 px-2 text-sm sm:text-base transition-colors duration-300 ${
                    activeTab === item.id
                      ? "text-white"
                      : "text-gray-500 hover:text-gray-300"
                  }`}
                >
                  <span
                    className={`text-xs ${
                      activeTab === item.id
                        ? "text-pink-400"
                        : "text-gray-600"
                    }`}
                  >
                    {item.number}
                  </span>

                  {item.label}

                  {activeTab === item.id && (
                    <motion.span
                      layoutId="about-tab-indicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="pt-8 min-h-[270px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* Skills */}
                  {activeTab === "skills" && (
                    <div className="flex flex-wrap gap-3">
                      {skills.map((skill, index) => (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.25,
                            delay: index * 0.035,
                          }}
                          className="group px-4 py-3 rounded-xl bg-white/[0.035] border border-white/[0.08] hover:border-purple-400/40 hover:bg-purple-500/[0.08] transition-all duration-300"
                        >
                          <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                            {skill}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {/* Experience */}
                  {activeTab === "experience" && (
                    <div className="relative pl-7 border-l border-purple-500/30">
                      <div className="absolute -left-[5px] top-1 w-[9px] h-[9px] rounded-full bg-pink-400 shadow-[0_0_12px_rgba(236,72,153,0.7)]" />

                      <p className="text-xs uppercase tracking-widest text-purple-300">
                        Professional experience
                      </p>

                      <h4 className="text-xl font-semibold text-white mt-3">
                        Frontend Developer
                      </h4>

                      <p className="text-pink-400 text-sm mt-2">
                        Hoshmand Sepehr
                      </p>

                      <p className="text-gray-400 text-sm leading-7 mt-5">
                        Building and maintaining web applications using
                        React.js, Next.js, and TypeScript. Working on
                        reusable components, complex interfaces,
                        administrative dashboards, and API integrations.
                      </p>

                      <div className="flex flex-wrap gap-2 mt-5">
                        {["React", "Next.js", "TypeScript", "Ant Design"].map(
                          (item) => (
                            <span
                              key={item}
                              className="text-xs text-purple-200 bg-purple-500/10 border border-purple-400/10 rounded-full px-3 py-2"
                            >
                              {item}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {/* Education */}
                  {activeTab === "education" && (
                    <div className="relative pl-7 border-l border-purple-500/30">
                      <div className="absolute -left-[5px] top-1 w-[9px] h-[9px] rounded-full bg-purple-400 shadow-[0_0_12px_rgba(139,92,246,0.7)]" />

                      <p className="text-xs uppercase tracking-widest text-purple-300">
                        Academic background
                      </p>

                      <h4 className="text-xl font-semibold text-white mt-3">
                        Master's Degree
                      </h4>

                      <p className="text-pink-400 text-sm mt-2">
                        Information Technology Management
                      </p>

                      <p className="text-gray-400 text-sm leading-7 mt-5">
                        Science and Research Branch
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
