"use client";

import { CONSTANTS } from "@/app/lib/constants";
import { namedLink } from "@/app/shared/links";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        className="px-6 bg-primary text-white font-tertiary rounded-tr-sm flex items-center gap-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex flex-col gap-1 [&>span]:h-[2px] [&>span]:w-6 [&>span]:bg-white [&>span]:inline-block">
          <span />
          <span />
          <span />
        </div>
        Menu
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -200 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -200 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 size-screen bg-primary text-white flex flex-col justify-between"
          >
            <ul className="flex flex-col gap-3 items-center mt-10 [&>li]:font-tertiary">
              <li>
                <button
                  className="text-white font-7xl border-b-1 border-white p-3 font-sans"
                  onClick={() => setIsOpen(false)}
                >
                  &times;
                </button>
              </li>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href={CONSTANTS.DOCS}>Docs</a>
              </li>
              <li>
                <a href={CONSTANTS.LEARN}>Learn</a>
              </li>
              <li>
                <a href={namedLink("blog")}>Blog</a>
              </li>
            </ul>

            <ul className="flex flex-col gap-3 items-center mt-10 [&>li]:font-tertiary mb-10">
              <li className="flex items-center gap-2">
                <a
                  href={CONSTANTS.DISCORD}
                  className="flex items-center gap-2 border-1 border-white h-[48px] justify-center min-w-[150px]"
                >
                  <img src="/images/discord--white.svg" alt="Discord" />
                  Discord
                </a>
                <a
                  href={CONSTANTS.GITHUB}
                  className="flex items-center gap-2 border-1 border-white h-[48px] justify-center min-w-[150px]"
                >
                  <img src="/images/github--white.svg" alt="GitHub" />
                  GitHub
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export { MobileNav };
