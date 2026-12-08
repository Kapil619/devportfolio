"use client";

import { FeaturedWorkItem } from "@/lib/data";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import Image from "next/image";

type WorkCardProps = {
  work: FeaturedWorkItem;
};

const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 100,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 * index,
      type: "spring",
      stiffness: 100,
    },
  }),
};

const WorkCard = ({ work }: WorkCardProps) => {
  const archivedLabel =
    work.archivedStores && work.archivedStores.length > 0
      ? `Previously on ${work.archivedStores
          .map((store) =>
            store === "appStore" ? "App Store" : "Google Play"
          )
          .join(" & ")}`
      : null;

  return (
    <motion.div
      className="max-w-4xl mx-auto bg-gray-100 dark:bg-white/10 p-6 sm:p-8 rounded-xl shadow-lg border border-black/5"
      variants={fadeInAnimationVariants}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
    >
      <div className="flex flex-col sm:flex-row gap-8">
        {/* Left Column: Image, Title, and Store Links */}
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left sm:w-1/3 flex-shrink-0">
          {work.logoUrl ? (
            <Image
              src={work.logoUrl}
              alt={`${work.title} Logo`}
              width={100}
              height={100}
              className="rounded-2xl mb-4 bg-white object-contain shadow-md"
            />
          ) : (
            <div
              className={`w-[100px] h-[100px] rounded-2xl mb-4 flex items-center justify-center text-3xl font-bold tracking-tight shadow-md ${
                work.logoFallbackText === "SA"
                  ? "bg-gradient-to-br from-amber-500 to-orange-600 text-white"
                  : "bg-gray-900 dark:bg-white/15 text-amber-400"
              }`}
            >
              {work.logoIcon ? (
                <Icon icon={work.logoIcon} width="48" />
              ) : (
                work.logoFallbackText || work.title.slice(0, 2)
              )}
            </div>
          )}
          <h3 className="text-2xl font-bold mb-2">{work.title}</h3>
          <p className="text-gray-600 dark:text-white/70 mb-4">
            {work.tagline}
          </p>

          {(work.appStoreUrl ||
            work.playStoreUrl ||
            work.webUrl ||
            archivedLabel) && (
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-3">
              {work.appStoreUrl && (
                <a
                  href={work.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-white/15 text-gray-800 dark:text-white text-xs font-medium border border-black/10 dark:border-white/10 shadow-sm hover:scale-[1.03] transition"
                  aria-label="Download on the App Store"
                >
                  <Icon icon="logos:apple-app-store" width="18" height="18" />
                  <span>App Store</span>
                  <Icon
                    icon="ri:external-link-line"
                    width="13"
                    className="opacity-60"
                  />
                </a>
              )}
              {work.playStoreUrl && (
                <a
                  href={work.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-white/15 text-gray-800 dark:text-white text-xs font-medium border border-black/10 dark:border-white/10 shadow-sm hover:scale-[1.03] transition"
                  aria-label="Get it on Google Play"
                >
                  <Icon icon="logos:google-play-icon" width="18" height="18" />
                  <span>Google Play</span>
                  <Icon
                    icon="ri:external-link-line"
                    width="13"
                    className="opacity-60"
                  />
                </a>
              )}
              {work.webUrl && (
                <a
                  href={work.webUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-900 text-white hover:bg-gray-800 dark:bg-white/15 dark:hover:bg-white/25 transition"
                >
                  <Icon icon="ri:external-link-line" width="14" />
                  <span>Live Web Platform</span>
                </a>
              )}
              {archivedLabel && (
                <div
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-200/80 dark:bg-white/10 text-gray-700 dark:text-white/80 text-xs font-medium"
                  title={archivedLabel}
                >
                  <div className="flex items-center gap-1.5">
                    {work.archivedStores?.includes("appStore") && (
                      <Icon
                        icon="logos:apple-app-store"
                        width="18"
                        height="18"
                      />
                    )}
                    {work.archivedStores?.includes("playStore") && (
                      <Icon
                        icon="logos:google-play-icon"
                        width="18"
                        height="18"
                      />
                    )}
                  </div>
                  <span>{archivedLabel}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Details */}
        <div className="flex-grow min-w-0">
          <p className="mb-4 border-l-4 border-amber-500 pl-4">
            {work.description}
          </p>

          <div>
            <h4 className="font-semibold mb-2">Highlights:</h4>
            <ul className="list-disc pl-5 mb-4 space-y-1.5 text-sm">
              {work.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Technologies Used:</h4>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2">
              {work.tech.map((tag, i) => (
                <div key={i} className="flex flex-col items-center gap-1 w-20">
                  <div className="h-8 w-8 flex items-center justify-center">
                    <Icon
                      icon={tag.icon}
                      width={28}
                      height={28}
                      className="text-gray-700 dark:text-gray-300"
                    />
                  </div>
                  {/* --- MODIFIED SPAN --- */}
                  <span className="text-xs font-medium text-center h-8 flex items-center justify-center">
                    {tag.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WorkCard;
