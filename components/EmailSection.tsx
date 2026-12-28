"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import {
  ArrowUpRightIcon,
  EnvelopeIcon,
  PaperAirplaneIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { useState } from "react";

const EmailSection = () => {
  const [messageLength, setMessageLength] = useState(0);

  const handleSubmit: React.ComponentProps<"form">["onSubmit"] = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    // Replace with your actual email address.
    const recipient = "taniashafiee78@gmail.com";
    const subject = String(formData.get("subject") ?? "");
    const message = String(formData.get("message") ?? "");
    const senderEmail = String(formData.get("email") ?? "");

    const mailtoLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      recipient,
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `From: ${senderEmail}\n\n${message}`,
    )}`;

    window.open(mailtoLink, "_blank", "noopener,noreferrer");
  };

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const fadeLeft: Variants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const fadeRight: Variants = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      id="contact"
      className="relative mt-10 w-full scroll-mt-24 overflow-hidden py-16"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {/* Full width background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-purple-600/15 blur-[120px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-pink-600/10 blur-[130px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/[0.04] blur-[150px]" />

      {/* Content container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">

        {/* Section heading */}
        <motion.div
          variants={fadeUp}
          className="mb-14 flex flex-col items-center text-center"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-purple-400" />
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-purple-300">
              Get in touch
            </span>
            <span className="h-px w-8 bg-purple-400" />
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let&apos;s Work{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Together.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            Have a project in mind, an opportunity to share, or just want to
            say hello? I&apos;d love to hear from you.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="grid items-stretch gap-6 xl:grid-cols-[0.85fr_1.15fr]">

          {/* Contact information */}
          <motion.div
            variants={fadeLeft}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-purple-400/15 bg-gradient-to-br from-[#1C1430] via-[#151020] to-[#100D19] p-7 sm:p-9"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-500/15 blur-[80px]" />

            <div className="relative z-10">
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/10 text-purple-300 shadow-[0_0_30px_rgba(168,85,247,0.12)]">
                <EnvelopeIcon className="h-7 w-7" />
              </div>

              <span className="text-sm font-medium text-pink-300">
                Contact information
              </span>

              <h3 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Let&apos;s create
                <br />
                something
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {" "}amazing.
                </span>
              </h3>

              <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
                I&apos;m always interested in hearing about new projects,
                creative ideas, and opportunities to be part of something
                meaningful.
              </p>

              <div className="mt-10 space-y-4">
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_12px_rgba(74,222,128,0.8)]" />
                  Open to new opportunities
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <SparklesIcon className="h-5 w-5 text-purple-400" />
                  Always excited to build something new
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="relative z-10 mt-14">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                Find me on
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://github.com/taniaa-sh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition duration-300 hover:border-purple-400/40 hover:bg-purple-500/10"
                >
                  <Image
                    src="/github-icon.svg"
                    width={22}
                    height={22}
                    alt="GitHub"
                  />
                  <span className="text-sm font-medium text-gray-300 transition group-hover:text-white">
                    GitHub
                  </span>
                  <ArrowUpRightIcon className="h-4 w-4 text-gray-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-purple-300" />
                </Link>

                <Link
                  href="https://linkedin.com/in/tania-shafiee"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition duration-300 hover:border-pink-400/40 hover:bg-pink-500/10"
                >
                  <Image
                    src="/linkedin-icon.svg"
                    width={22}
                    height={22}
                    alt="LinkedIn"
                  />
                  <span className="text-sm font-medium text-gray-300 transition group-hover:text-white">
                    LinkedIn
                  </span>
                  <ArrowUpRightIcon className="h-4 w-4 text-gray-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pink-300" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            variants={fadeRight}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#15111F]/90 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-9"
          >
            <div className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-pink-500/10 blur-[90px]" />

            <div className="relative z-10">
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  Send me a message
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  Fill in the form and let&apos;s start a conversation.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
              >
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Your email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#0F0C17] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400/60 focus:ring-4 focus:ring-purple-500/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    placeholder="Let's talk about a project..."
                    className="w-full rounded-xl border border-white/10 bg-[#0F0C17] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400/60 focus:ring-4 focus:ring-purple-500/10"
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-300"
                    >
                      Message
                    </label>
                    <span className="text-xs tabular-nums text-gray-600">
                      {messageLength}/500
                    </span>
                  </div>

                  <textarea
                    id="message"
                    name="message"
                    required
                    maxLength={500}
                    rows={6}
                    onChange={(event) =>
                      setMessageLength(event.target.value.length)
                    }
                    placeholder="Tell me a little about what you have in mind..."
                    className="min-h-[160px] w-full resize-none rounded-xl border border-white/10 bg-[#0F0C17] px-4 py-3.5 text-sm leading-6 text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400/60 focus:ring-4 focus:ring-purple-500/10"
                  />
                </div>

                <button
                  type="submit"
                  className="group cursor-pointer relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 px-6 py-4 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(168,85,247,0.2)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(168,85,247,0.35)] active:translate-y-0"
                >
                  <span className="absolute inset-0 translate-x-[-100%] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-[100%]" />

                  <span className="relative">Send Message</span>
                  <PaperAirplaneIcon className="relative h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </button>

                <p className="text-center text-xs text-gray-600">
                  Your message will open in Gmail for you to send.
                </p>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Bottom signature */}
        <motion.div
          variants={fadeUp}
          className="mt-12 flex items-center justify-center gap-2 text-xs text-gray-600"
        >
          <span className="h-px w-8 bg-purple-500/40" />
          Designed & built with passion
          <span className="text-pink-400">♥</span>
          <span className="h-px w-8 bg-purple-500/40" />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default EmailSection;
