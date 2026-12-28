"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { UrlObject } from "url";
import NavLink from "./NavLink";

interface NavItem {
  href: string | UrlObject;
  title: string;
}

interface MenuOverlayProps {
  items: NavItem[];
  isOpen: boolean;
  onItemClick: () => void;
}

const MenuOverlay = ({
  items,
  isOpen,
  onItemClick,
}: MenuOverlayProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="
            md:hidden overflow-hidden
            bg-[#110D1B]/95 backdrop-blur-xl
            border-t border-purple-400/10
          "
        >
          <motion.ul
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.07,
                },
              },
              hidden: {
                transition: {
                  staggerChildren: 0.04,
                  staggerDirection: -1,
                },
              },
            }}
            className="flex flex-col max-w-7xl mx-auto px-5 py-3"
          >
            {items.map((item) => (
              <motion.li
                key={item.title}
                variants={{
                  hidden: { opacity: 0, x: -15 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.2 }}
                className="
                  w-full border-b border-white/[0.05]
                  last:border-0
                "
              >
                <NavLink
                  href={item.href}
                  title={item.title}
                  onClick={onItemClick}
                  className="w-full py-4 text-base"
                />
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MenuOverlay;