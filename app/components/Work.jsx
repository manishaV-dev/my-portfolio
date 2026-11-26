"use client";
import { assets, profileMeta, workData } from "@/assets/assets";
import Image from "next/image";
import React, { useState } from "react";
import { motion } from "motion/react";

const categories = ["All", "AI & SaaS", "Dashboards & LMS", "Web & Freelance"];

const Work = ({ isDark }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === "All"
      ? workData
      : workData.filter((project) => project.category === selectedCategory);

  return (
    <motion.section
      id="mywork"
      className="w-full px-6 sm:px-[10%] lg:px-[12%] py-16 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h4
        className="text-center mb-2 text-lg font-Ovo text-gray-600 dark:text-gray-300"
        initial={{ y: -15, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        Selected Projects &amp; Case Studies
      </motion.h4>
      <motion.h2
        initial={{ y: -15, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.45 }}
        className="text-center text-4xl sm:text-5xl font-Ovo"
      >
        Featured Work
      </motion.h2>

      <p className="text-center max-w-2xl mx-auto text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-4 mb-8">
        A mix of enterprise AI SaaS products engineered in production and live
        deployed web applications showcasing React, Next.js, TypeScript, and
        performance optimization.
      </p>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                isActive
                  ? "bg-gray-900 text-white dark:bg-white dark:text-gray-900 shadow-sm"
                  : "border border-gray-300 dark:border-white/20 text-gray-700 dark:text-gray-200 hover:bg-lightHover dark:hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Project Cards Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <motion.article
            key={project.title}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="group rounded-2xl border border-gray-200 dark:border-white/15 bg-white/80 dark:bg-white/5 overflow-hidden flex flex-col justify-between hover:-translate-y-1 hover:shadow-black dark:hover:shadow-white transition-all duration-300"
          >
            <div>
              {/* Visual header */}
              <div
                style={{ backgroundImage: `url(${project.bgImage})` }}
                className="h-44 bg-cover bg-center relative"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${project.accent} opacity-90 group-hover:opacity-80 transition-opacity`}
                />
                <div className="relative z-10 h-full p-5 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-sm">
                      {project.metric}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-white/80">{project.role}</p>
                    <h3 className="text-lg font-semibold leading-snug mt-0.5">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5">
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-3">
                  {project.shortDesc}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-1 rounded-md bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3 border-t border-gray-100 dark:border-white/10">
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="text-xs sm:text-sm font-medium text-accent dark:text-fuchsia-300 hover:underline underline-offset-4"
              >
                View details
              </button>

              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-full border border-gray-300 dark:border-white/25 hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition-colors"
                >
                  Live site
                  <svg
                    className="w-3.5 h-3.5"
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
              ) : (
                <span className="text-xs text-gray-400 dark:text-gray-500">
                  Production Case Study
                </span>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* GitHub CTA */}
      <a
        href={profileMeta.github}
        target="_blank"
        rel="noopener noreferrer"
        className="w-max flex items-center justify-center gap-2 text-gray-800 border border-gray-400 rounded-full py-2.5 px-8 mx-auto mt-12 hover:bg-lightHover duration-300 dark:text-white dark:border-white/30 dark:hover:bg-darkHover text-sm font-medium"
      >
        Explore more on GitHub
        <Image
          src={isDark ? assets.right_arrow_bold_dark : assets.right_arrow_bold}
          alt=""
          className="w-4"
        />
      </a>

      {/* Project Case Study Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-white dark:bg-darkSurface border border-gray-200 dark:border-white/15 p-6 sm:p-8 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 w-8 h-8 rounded-full border border-gray-300 dark:border-white/20 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10"
            >
              ✕
            </button>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-950/60 dark:text-fuchsia-300">
                {activeProject.category}
              </span>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200">
                {activeProject.metric}
              </span>
            </div>

            <h3 className="text-2xl font-Ovo text-gray-900 dark:text-white pr-8">
              {activeProject.title}
            </h3>
            <p className="text-xs sm:text-sm text-accent dark:text-fuchsia-300 mt-1">
              {activeProject.role}
            </p>

            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mt-5">
              {activeProject.fullDesc}
            </p>

            <div className="mt-6">
              <h4 className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2.5">
                Technologies &amp; Patterns
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-lg border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/5 text-gray-700 dark:text-gray-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-gray-200 dark:border-white/10 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="px-5 py-2 rounded-full border border-gray-300 dark:border-white/25 text-sm"
              >
                Close
              </button>
              {activeProject.link && (
                <a
                  href={activeProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 rounded-full bg-gray-900 text-white dark:bg-white dark:text-gray-900 text-sm font-medium"
                >
                  Open Live Site
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </motion.section>
  );
};

export default Work;
