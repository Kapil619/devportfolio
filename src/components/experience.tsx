"use client";

import { experienceData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { motion } from "framer-motion";
import { useState } from "react";
import ExperienceCard from "./experienceCard";
import SectionHeading from "./sectionHeading";

const Experience = () => {
  const { ref } = useSectionInView("Experience", 0.5);
  const [showEarlier, setShowEarlier] = useState(false);

  const primaryExperience = experienceData.filter((exp) => !exp.isEarlier);
  const earlierExperience = experienceData.filter((exp) => exp.isEarlier);
  const visibleExperience = showEarlier
    ? [...primaryExperience, ...earlierExperience]
    : primaryExperience;

  return (
    <motion.section
      ref={ref}
      id="experience"
      className="w-full max-w-[60rem] scroll-mt-28 mb-28 sm:mb-40 overflow-x-hidden"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
    >
      <SectionHeading text="My Experience"></SectionHeading>

      {/* Re-introducing the timeline container with the vertical line for desktop */}
      <div className="mt-12 relative before:hidden sm:before:block before:absolute before:top-0 before:left-1/2 before:w-1 before:h-full before:-ml-[0.5px] before:bg-gray-200 dark:before:bg-white/10">
        {visibleExperience.map((experience, index) => (
          <ExperienceCard
            key={`${experience.company}-${experience.title}`}
            experience={experience}
            index={index}
          />
        ))}
      </div>

      {earlierExperience.length > 0 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowEarlier((prev) => !prev)}
            className="px-6 py-2.5 rounded-full text-sm font-medium bg-white dark:bg-white/10 text-gray-800 dark:text-white/80 hover:bg-gray-100 dark:hover:bg-white/20 borderBlack shadow-sm transition"
          >
            {showEarlier
              ? "Hide earlier experiences"
              : `Show ${earlierExperience.length} earlier experiences`}
          </button>
        </div>
      )}
    </motion.section>
  );
};

export default Experience;
