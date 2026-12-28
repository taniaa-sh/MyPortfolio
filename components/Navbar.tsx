"use client";

import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import NavLink from "./NavLink";
import MenuOverlay from "./MenuOverlay";

const navLinkItems = [
  {
    href: "/#about",
    title: "about",
  },
  {
    href: "/#projects",
    title: "projects",
  },
  {
    href: {
      pathname: "/support",
    },
    title: "contact",
  },
];

function Navbar() {
  const [navbarOpen, setNavbarOpen] = useState(false);

  return (
    <nav
      className="
        fixed top-0 left-0 right-0 z-50
        bg-[#110D1B]/85 backdrop-blur-xl
        border-b border-purple-400/15
        shadow-[0_4px_30px_rgba(0,0,0,0.2)]
      "
    >
      <div className="relative flex items-center justify-between max-w-7xl mx-auto px-5 md:px-8 py-3">

        {/* Logo / Brand */}
        <a
          href="/"
          className="
            text-xl font-bold tracking-tight
            text-white
            hover:text-purple-300 transition-colors
          "
        >
          <span className="text-purple-400">T</span>
          <span className="text-pink-400">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:block">
          <ul className="flex items-center gap-10">
            {navLinkItems.map((item) => (
              <li key={item.title}>
                <NavLink
                  href={item.href}
                  title={item.title}
                />
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={navbarOpen ? "Close menu" : "Open menu"}
          aria-expanded={navbarOpen}
          onClick={() => setNavbarOpen((prev) => !prev)}
          className="
            md:hidden flex items-center justify-center
            w-10 h-10 rounded-xl
            bg-white/[0.04]
            border border-white/[0.08]
            text-gray-300
            hover:text-pink-300
            hover:border-purple-400/30
            hover:bg-purple-500/10
            transition-all duration-300
          "
        >
          {navbarOpen ? (
            <XMarkIcon className="w-5 h-5" />
          ) : (
            <Bars3Icon className="w-5 h-5" />
          )}
        </button>
      </div>

      <MenuOverlay
        items={navLinkItems}
        isOpen={navbarOpen}
        onItemClick={() => setNavbarOpen(false)}
      />
    </nav>
  );
}

export default Navbar;