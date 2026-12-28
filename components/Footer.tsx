"use client";

import Link from "next/link";
import {
  ArrowUpRightIcon,
  ArrowUpIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 overflow-hidden border-t border-purple-500/15 bg-[#0D0A14] text-white">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-pink-600/10 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-10 md:px-12 md:py-12">
        {/* Top section */}
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <Link
              href="/"
              className="text-2xl font-bold tracking-tight text-white transition hover:text-purple-300"
            >
              Tania
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                .
              </span>
            </Link>

            <p className="mt-2 text-sm text-gray-500">
              Front-End Developer | Building meaningful web experiences.
            </p>
          </div>

          {/* Social links */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="https://github.com/taniaa-sh"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-gray-400 transition duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-white"
            >
              GitHub
              <ArrowUpRightIcon className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-purple-300" />
            </Link>

            <Link
              href="https://linkedin.com/in/tania-shafiee"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-gray-400 transition duration-300 hover:-translate-y-1 hover:border-pink-400/40 hover:bg-pink-500/10 hover:text-white"
            >
              LinkedIn
              <ArrowUpRightIcon className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pink-300" />
            </Link>

            <a
              href="https://mail.google.com/mail/?view=cm&to=taniashafiee78@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-gray-400 transition duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-white"
            >
              Email
              <ArrowUpRightIcon className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-purple-300" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

        {/* Bottom section */}
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          <p className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-gray-500 sm:justify-start">
            © {currentYear} Tania Shafiee. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-gray-500">
            Made with
            <HeartIcon className="h-3.5 w-3.5 fill-pink-500 text-pink-500" />
            and a little bit of creativity.
          </p>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            aria-label="Back to top"
            className="group flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-300 transition duration-300 hover:-translate-y-1 hover:border-pink-400/40 hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 hover:text-white"
          >
            <ArrowUpIcon className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;