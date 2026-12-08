"use client";

import { useState } from "react";
import { featuredWorkData } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import SectionHeading from "./sectionHeading";
import WorkCard from "./WorkCard";

const FeaturedWork = () => {
  const { ref } = useSectionInView("Work", 0.3);
  const [showArchived, setShowArchived] = useState(false);

  const primaryWork = featuredWorkData.filter((work) => !work.isArchived);
  const archivedWork = featuredWorkData.filter((work) => work.isArchived);

  return (
    <section
      ref={ref}
      id="work"
      className="w-full max-w-4xl scroll-mt-28 mb-28"
    >
      <SectionHeading text="Featured Work"></SectionHeading>
      <div className="mt-12 grid grid-cols-1 gap-12">
        {primaryWork.map((work) => (
          <WorkCard key={work.title} work={work} />
        ))}
        {showArchived &&
          archivedWork.map((work) => (
            <WorkCard key={work.title} work={work} />
          ))}
      </div>

      {archivedWork.length > 0 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowArchived((prev) => !prev)}
            className="px-6 py-2.5 rounded-full text-sm font-medium bg-white dark:bg-white/10 text-gray-800 dark:text-white/80 hover:bg-gray-100 dark:hover:bg-white/20 borderBlack shadow-sm transition"
          >
            {showArchived
              ? "Hide archived production apps"
              : `Show ${archivedWork.length} archived production apps`}
          </button>
        </div>
      )}
    </section>
  );
};

export default FeaturedWork;
