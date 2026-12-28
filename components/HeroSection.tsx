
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
      className="relative px-4 md:px-10 isolate flex min-h-[auto] w-full items-center overflow-hidden py-16 sm:py-20 lg:min-h-[90vh] lg:py-24"
    >
      {isModalOpen && (
        <HireMeModal setShowModal={() => setIsModalOpen(false)} />
      )}

      {/* Background effects */}
      <div className="pointer-events-none absolute -left-32 top-10 h-64 w-64 rounded-full bg-purple-600/15 blur-[100px] sm:h-80 sm:w-80 sm:blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-20 -right-32 h-72 w-72 rounded-full bg-pink-600/10 blur-[110px] sm:h-96 sm:w-96 sm:blur-[140px]" />

      {/* Background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-2 sm:px-4 md:gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 xl:gap-16">

        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="min-w-0 text-center lg:text-left"
        >
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-purple-400/20 bg-purple-500/[0.08] px-4 py-2 sm:mb-8">
            <span className="h-2 w-2 shrink-0 rounded-full bg-pink-400 shadow-[0_0_10px_rgba(244,114,182,0.7)]" />
            <span className="text-xs tracking-wide text-purple-200 sm:text-sm">
              Frontend Developer
            </span>
          </div>

          <p className="mb-3 text-base text-gray-400 sm:text-lg">
            Hello, I&apos;m{" "}
            <span className="font-medium text-white">
              Tania Shafiee
            </span>
          </p>

          <h1 className="text-[clamp(2.7rem,8vw,5.5rem)] font-bold leading-[1.08] tracking-tight text-white">
            Crafting
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              digital
            </span>
            <br />
            experiences.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:mt-8 sm:text-base sm:leading-8 lg:mx-0 lg:text-lg">
            I build modern, responsive, and intuitive web
            applications with React, Next.js, and TypeScript.
            Passionate about clean architecture, thoughtful
            interfaces, and turning complex ideas into
            meaningful digital experiences.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col justify-center gap-3 min-[420px]:flex-row sm:mt-9 lg:justify-start">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3.5 text-sm font-medium text-white shadow-lg shadow-purple-900/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-pink-500/20 sm:px-7 sm:text-base"
            >
              Let&apos;s work together ↗
            </button>

            <a
              href="#projects"
              className="rounded-xl border border-white/15 px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:border-purple-400/40 hover:bg-white/5 sm:px-7 sm:text-base"
            >
              View my work →
            </a>
          </div>

          <a
            href="/taniaShafiee.pdf"
            download="Tania_Shafiee_CV.pdf"
            className="mt-6 inline-block text-sm text-gray-500 transition-colors hover:text-pink-400"
          >
            Download my CV ↓
          </a>
        </motion.div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative flex min-w-0 justify-center px-5 pb-8 pt-2 sm:px-8 lg:px-0"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/20 blur-[80px] sm:blur-[100px]" />

          <div className="relative h-[310px] w-[240px] max-w-full sm:h-[400px] sm:w-[310px] md:h-[440px] md:w-[340px] xl:h-[490px] xl:w-[390px]">
            {/* Gradient border */}
            <div className="absolute -inset-[2px] rounded-[26px] bg-gradient-to-br from-purple-500 via-pink-500 to-purple-500 opacity-80 sm:rounded-[30px]" />

            {/* Image */}
            <div className="absolute inset-[2px] overflow-hidden rounded-[24px] bg-[#171222] sm:rounded-[28px]">
              <Image
                src="/images/IMG_0637.jpg"
                alt="Tania Shafiee - Frontend Developer"
                fill
                priority
                sizes="(max-width: 640px) 240px, (max-width: 1024px) 310px, 390px"
                className="object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0912]/50 to-transparent" />
            </div>

            {/* Floating technology card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-5 left-1/2 w-max max-w-[calc(100%+30px)] -translate-x-1/2 rounded-xl border border-purple-400/20 bg-[#171222]/95 px-4 py-3 shadow-xl backdrop-blur-xl sm:-bottom-6 sm:left-auto sm:right-[-35px] sm:translate-x-0 sm:rounded-2xl sm:px-5 sm:py-4"
            >
              <p className="text-center text-[10px] text-gray-400 sm:text-xs">
                My favorite stack
              </p>

              <p className="mt-1 whitespace-nowrap text-xs font-semibold text-white sm:text-sm">
                React · Next.js · TypeScript
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
