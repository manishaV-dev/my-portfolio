"use client";
import { educationData, experienceData } from "@/assets/assets";
import React, { useState } from "react";
import { motion } from "motion/react";

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRole = experienceData[activeIndex];

  return (
    <motion.section
      id="experience"
      className="w-full px-6 sm:px-[10%] lg:px-[12%] py-16 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h4
        className="text-center mb-2 text-lg font-Ovo text-gray-600 dark:text-gray-300"
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        Career Journey
      </motion.h4>
      <motion.h2
        className="text-center text-4xl sm:text-5xl font-Ovo"
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.1 }}
      >
        Experience &amp; Education
      </motion.h2>
      <p className="text-center max-w-2xl mx-auto text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-4 mb-12">
        5+ years building production web applications—from AI-powered SaaS
        platforms and real-time analytics dashboards to EdTech LMS systems.
      </p>

      {/* Interactive Experience Switcher */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Company list */}
        <div className="lg:col-span-4 flex lg:flex-col gap-2.5 overflow-x-auto pb-2 lg:pb-0">
          {experienceData.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.company}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left shrink-0 lg:shrink rounded-2xl border p-4 transition-all duration-300 ${
                  isSelected
                    ? "border-gray-900 bg-lightHover shadow-black dark:border-white dark:bg-darkHover dark:shadow-white"
                    : "border-gray-200 dark:border-white/15 bg-white/60 dark:bg-white/5 hover:border-gray-400 dark:hover:border-white/30"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200">
                    {item.type}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {item.location}
                  </span>
                </div>
                <h3 className="font-semibold text-base text-gray-900 dark:text-white mt-2.5">
                  {item.company}
                </h3>
                <p className="text-xs text-accent dark:text-fuchsia-300 font-medium mt-0.5">
                  {item.role}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {item.period}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Company Details */}
        <motion.div
          key={activeRole.company}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-8 rounded-2xl border border-gray-200 dark:border-white/15 bg-white/80 dark:bg-white/5 p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 pb-5 border-b border-gray-200 dark:border-white/10">
            <div>
              <h3 className="text-2xl font-Ovo text-gray-900 dark:text-white">
                {activeRole.role}{" "}
                <span className="text-accent dark:text-fuchsia-300">
                  @ {activeRole.company}
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                {activeRole.period} • {activeRole.location}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-medium border border-gray-300 dark:border-white/20 text-gray-700 dark:text-gray-200">
              {activeRole.type}
            </span>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-300 mt-4 mb-6 leading-relaxed">
            {activeRole.summary}
          </p>

          <div className="space-y-5">
            {activeRole.projects.map((proj) => (
              <div
                key={proj.name}
                className="rounded-xl border border-gray-200/80 dark:border-white/10 bg-white/70 dark:bg-darkTheme/60 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-semibold text-base text-gray-900 dark:text-white">
                      {proj.name}
                    </h4>
                    {proj.link && (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent dark:text-fuchsia-300 hover:underline underline-offset-4"
                      >
                        Visit
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M14 3h7v7m0-7L10 14"
                          />
                        </svg>
                      </a>
                    )}
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200 dark:bg-fuchsia-950/60 dark:text-fuchsia-300 dark:border-fuchsia-800/60">
                    {proj.impact}
                  </span>
                </div>

                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300 list-disc pl-5">
                  {proj.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-4">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-md bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Education Grid */}
      <div className="max-w-5xl mx-auto mt-14">
        <h3 className="text-2xl font-Ovo text-center mb-6 text-gray-900 dark:text-white">
          Education &amp; Training
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {educationData.map((edu) => (
            <div
              key={edu.degree}
              className="rounded-2xl border border-gray-200 dark:border-white/15 bg-white/60 dark:bg-white/5 p-5 hover:bg-lightHover dark:hover:bg-darkHover transition-colors"
            >
              <span className="text-xs font-medium text-accent dark:text-fuchsia-300">
                {edu.period}
              </span>
              <h4 className="font-semibold text-base text-gray-900 dark:text-white mt-1.5">
                {edu.degree}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                {edu.institution}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2.5 leading-relaxed">
                {edu.highlight}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Experience;
