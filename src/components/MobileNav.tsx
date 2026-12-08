"use client";
import { useActiveSectionContext } from "@/context/active-section-context";
import { links } from "@/lib/data";
import clsx from "clsx";
import { motion } from "framer-motion";
import Hamburger from "hamburger-react";
import { Splash } from "next/font/google";
import Link from "next/link";
import { useState } from "react";

// Fonts
const splash = Splash({
  subsets: ["latin"],
  weight: "400",
});

const MobileNav = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3.25rem] w-full rounded-none border-b border-white/40 bg-white/80 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem] dark:bg-gray-950/80 dark:border-black/40 sm:hidden"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 50, damping: 14 }}
      ></motion.div>

      <motion.nav
        className="sm:hidden fixed top-0 left-0 right-0 h-[3.25rem] flex justify-between w-full px-4 items-center"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 50, damping: 14 }}
      >
        <h1 className="capitalize text-2xl relative">
          <a
            href="/#"
            className={`block ${splash.className} dark:text-purple-200 text-purple-950 `}
          >
            Kapil Badokar
          </a>
        </h1>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          className="flex items-center justify-center p-1"
          onClick={handleMobileMenuToggle}
        >
          <Hamburger
            size={22}
            rounded
            toggled={isMobileMenuOpen}
            toggle={setMobileMenuOpen}
          />
        </button>
      </motion.nav>

      {isMobileMenuOpen && (
        <div className="sm:hidden fixed top-[3.25rem] left-0 right-0 w-full bg-white/95 shadow-lg backdrop-blur-[0.5rem] dark:bg-gray-900/95 border-b border-black/5 dark:border-white/10">
          <ul className="flex flex-col items-center justify-center gap-y-1 text-[0.95rem] font-medium text-gray-700 dark:text-gray-300 py-3">
            {links.map((link) => (
              <motion.li
                key={link.hash}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                <Link
                  className={clsx(
                    "block px-4 py-2.5 transition hover:text-gray-950 dark:hover:text-white",
                    {
                      "text-amber-600 dark:text-amber-400 font-semibold":
                        activeSection === link.name,
                    }
                  )}
                  href={link.hash}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setActiveSection(link.name);
                    setTimeOfLastClick(Date.now());
                  }}
                >
                  {link.name}
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default MobileNav;
