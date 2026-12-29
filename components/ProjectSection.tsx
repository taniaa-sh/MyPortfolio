"use client";

import ProjectCard from "./ProjectCard";
import { motion } from "framer-motion";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tag: string[];
  gitUrl?: string;
  previewUrl?: string;
  hasVideo?: boolean;
  videoSrc?: string;
  previewModal?: boolean;
}

const projectsData: Project[] = [
  {
    id: 1,
    title: "BookWise",
    description:
      "A digital library platform for discovering books and managing library resources.",
    image: "/images/library1.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/taniaa-sh/library",
    previewUrl: "https://tani-library.vercel.app/",
  },
  {
    id: 2,
    title: "Weather App",
    description:
      "A real-time weather application providing forecasts and weather conditions through an interactive interface.",
    image: "/images/weather.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/taniaa-sh/weather-conditions",
    previewUrl: "https://weather-conditions.vercel.app/",
  },
  {
    id: 3,
    title: "Cartable Set",
    description:
      "A digital cartable system for Hoshmand Sepehr, managing documents efficiently.",
    image: "/images/cartable.png",
    tag: ["All", "Web"],
    previewModal: true,
  },
  {
    id: 4,
    title: "Hooshmand Sepehr",
    description:
      "Official website for Hoshmand Sepehr, showcasing company services and portfolio.",
    image: "/images/hoshmandSepehr.png",
    tag: ["All", "Web"],
    previewUrl: "https://stsepehr.ir/",
  },
  {
    id: 5,
    title: "Admin Panel",
    description:
      "An internal management platform with a user-friendly interface and administrative tools.",
    image: "/images/panel.png",
    tag: ["All", "Web"],
  },
  {
    id: 6,
    title: "Set",
    description:
      "A responsive banking web platform featuring multimedia content and integrated video support.",
    image: "/images/set.png",
    tag: ["All", "Web"],
    previewUrl: "https://set.bsi.ir/",
  },
  {
    id: 7,
    title: "Mefa",
    description:
      "An administrative platform designed to support efficient workflows and internal management.",
    image: "/images/eghtesad.png",
    tag: ["All", "Web"],
    previewModal: true,
  },
  {
    id: 8,
    title: "BankYar",
    description: "An internal banking platform built to streamline employee workflows and provide seamless access to organizational services.",
    image: "/images/bankyarbackground.png",
    tag: ["All", "Web"],
    previewModal: true,
  },
  {
    id: 9,
    title: "HyperMovie",
    description:
      "An online movie platform featuring movie discovery, browsing, and intuitive navigation.",
    image: "/images/movie.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/taniaa-sh/HyperMovie",
  },
];

const ProjectSection = () => {
  return (
    <section
      id="projects"
      className="relative w-full py-16 scroll-mt-20 overflow-hidden"
    >
      {/* Full width background decoration */}
      <div className="absolute -right-32 top-1/4 w-80 h-80 bg-pink-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="absolute -left-32 bottom-0 w-80 h-80 bg-purple-600/[0.08] rounded-full blur-[130px] pointer-events-none" />

      {/* Content container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="w-8 h-px bg-purple-400" />

            <span className="text-sm tracking-[0.3em] uppercase text-purple-300">
              Selected work
            </span>

            <span className="w-8 h-px bg-purple-400" />
          </div>

          <h2 className="text-center text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            My Projects
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              .
            </span>
          </h2>

          <p className="text-center text-gray-500 max-w-2xl mx-auto mt-5 leading-7">
            A collection of projects I've worked on, from
            business applications to creative web experiences.
          </p>
        </motion.div>

        {/* Projects information */}
        <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/10">
          <span className="text-sm text-gray-400">
            Featured projects
          </span>

          <span className="text-sm text-purple-300 font-medium">
            {String(projectsData.length).padStart(2, "0")} Projects
          </span>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-10">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.6,
                delay: (index % 2) * 0.12,
                ease: "easeOut",
              }}
              className="h-full"
            >
              <ProjectCard
                id={project.id}
                title={project.title}
                description={project.description}
                imgUrl={project.image}
                gitUrl={project.gitUrl}
                previewUrl={project.previewUrl}
                hasVideo={project.hasVideo}
                videoSrc={project.videoSrc}
                previewModal={project.previewModal}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
