"use client";
import React from "react";
import { useSectionInView } from "@/lib/hooks";
import SectionHeading from "./sectionHeading";
import { educationData } from "@/lib/data";
import { motion } from "framer-motion";

export default function Education() {
  const { ref } = useSectionInView("Education");
  return (
    <section
      ref={ref}
      id="education"
      className="mb-28 max-w-[44rem] w-full scroll-mt-28 text-center sm:mb-40"
    >
      <SectionHeading text="My Education"></SectionHeading>

      <div className="mt-8 flex flex-col items-center">
        {educationData.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="w-full flex flex-col items-center"
          >
            {/* Top centered timeline rail + graduation icon node */}
            <div className="w-[3px] h-6 bg-gray-200 dark:bg-white/10" />
            <div className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 border-4 border-gray-200 dark:border-white/15 shadow-md flex items-center justify-center text-2xl text-gray-800 dark:text-white">
              {item.icon}
            </div>
            <div className="w-[3px] h-4 bg-gray-200 dark:bg-white/10" />

            {/* Centered card */}
            <div className="w-full bg-gray-100 dark:bg-white/10 border border-black/5 rounded-xl p-6 sm:p-8 shadow-lg text-left">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <span className="inline-block w-fit px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide bg-white dark:bg-white/10 text-gray-600 dark:text-white/75 border border-black/5">
                  {item.date}
                </span>
              </div>
              <p className="text-gray-700 dark:text-white/80 font-medium">
                {item.location}
              </p>
              <p className="mt-3 text-gray-600 dark:text-white/75 leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Bottom fade-out rail */}
            <div className="w-[3px] h-8 bg-gradient-to-b from-gray-200 to-transparent dark:from-white/10" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
