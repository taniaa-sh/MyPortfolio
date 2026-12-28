"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import HireMeModal from "./HireMeModal";

export default function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section
      id="home"
className="relative w-full min-h-[90vh] flex items-center py-20 overflow-hidden"
>
      {isModalOpen && (
        <HireMeModal setShowModal={() => setIsModalOpen(false)} />
      )}

      {/* Full width background effects */}
      <div className="absolute top-10 left-0 w-full h-72 bg-purple-600/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-full h-96 bg-pink-600/10 blur-[140px] rounded-full pointer-events-none" />

      {/* Full width background grid */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-purple-400/20 bg-purple-500/[0.08] mb-8">
            <span className="w-2 h-2 rounded-full bg-pink-400" />
            <span className="text-sm text-purple-200 tracking-wide">
              Frontend Developer
            </span>
          </div>

          <p className="text-gray-400 text-lg mb-4">
            Hello, I'm <span className="text-white">Tania Shafiee</span>
          </p>

          <h1 className="text-5xl sm:text-6xl xl:text-7xl font-bold leading-[1.12] tracking-tight text-white">
            Crafting
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              digital
            </span>
            <br />
            experiences.
          </h1>

          <p className="mt-8 text-gray-400 text-base sm:text-lg leading-8 max-w-xl mx-auto lg:mx-0">
            I build modern, responsive, and intuitive web
            applications with React, Next.js, and TypeScript.
            Passionate about clean architecture, thoughtful
            interfaces, and turning complex ideas into
            meaningful digital experiences.
          </p>

          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-9">
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-medium shadow-lg shadow-purple-900/20 hover:shadow-pink-500/20 hover:-translate-y-1 transition-all duration-300"
            >
              Let's work together ↗
            </button>

            <a
              href="#projects"
              className="px-7 py-3.5 rounded-xl border border-white/15 text-white hover:bg-white/5 transition-all duration-300"
            >
              View my work →
            </a>
          </div>

          <a
            href="/taniaShafiee.pdf"
            download="Tania_Shafiee_CV.pdf"
            className="inline-block mt-6 text-sm text-gray-500 hover:text-pink-400 transition-colors"
          >
            Download my CV ↓
          </a>

          <div className="flex flex-wrap justify-center lg:justify-start gap-10 mt-16 pt-8 border-t border-white/10">
            <div>
              <p className="text-2xl font-bold text-white">2+</p>
              <p className="text-xs text-gray-500 mt-1">Years experience</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">React</p>
              <p className="text-xs text-gray-500 mt-1">Core technology</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">UI/UX</p>
              <p className="text-xs text-gray-500 mt-1">Design focused</p>
            </div>
          </div>
        </motion.div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative flex justify-center items-center"
        >
          <div className="absolute w-[85%] aspect-square rounded-full bg-purple-600/20 blur-[100px]" />

          <div className="relative w-64 h-80 sm:w-80 sm:h-[420px] xl:w-[390px] xl:h-[490px]">
            <div className="absolute -inset-[2px] rounded-[30px] bg-gradient-to-br from-purple-500 via-pink-500 to-purple-500 opacity-80" />

            <div className="absolute inset-[2px] rounded-[28px] overflow-hidden bg-[#171222]">
              <Image
                src="/images/IMG_0637.jpg"
                alt="Tania Shafiee - Frontend Developer"
                fill
                priority
                sizes="(max-width: 768px) 256px, 390px"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0912]/50 to-transparent" />
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -left-8 sm:-left-12 px-5 py-4 rounded-2xl bg-[#171222]/95 backdrop-blur-xl border border-purple-400/20 shadow-xl"
            >
              <p className="text-xs text-gray-400">My favorite stack</p>
              <p className="text-sm text-white font-semibold mt-1">
                React · Next.js · TypeScript
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}