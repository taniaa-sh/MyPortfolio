"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { UrlObject } from "url";

interface NavLinkProps {
  href: string | UrlObject;
  title: string;
  onClick?: () => void;
  className?: string;
}

const NavLink = ({
  href,
  title,
  onClick,
  className,
}: NavLinkProps) => {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);

    updateHash();
    window.addEventListener("hashchange", updateHash);

    return () => {
      window.removeEventListener("hashchange", updateHash);
    };
  }, []);

  const hrefString =
    typeof href === "string" ? href : href.pathname ?? "";

  const isActive =
    pathname + hash === hrefString ||
    (hrefString === "/" && pathname === "/");

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`
        group relative inline-flex items-center
        py-2 text-sm sm:text-base font-medium
        tracking-wide transition-colors duration-300
        ${isActive ? "text-pink-300" : "text-gray-300"}
        hover:text-pink-300
        ${className ?? ""}
      `}
    >
      {title}

      <span
        className={`
          absolute bottom-0 left-0 h-[2px] rounded-full
          bg-gradient-to-r from-purple-400 to-pink-400
          transition-all duration-300
          ${isActive ? "w-full" : "w-0 group-hover:w-full"}
        `}
      />
    </Link>
  );
};

export default NavLink;