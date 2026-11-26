"use client";
import {
  infoList,
  skillCategories,
  skillSets,
  toolsData,
} from "@/assets/assets";
import Image from "next/image";
import React from "react";
import { motion } from "motion/react";

const About = ({ isDark }) => {
  return (
    <motion.section
      id="aboutme"
      className="w-full px-6 sm:px-[10%] lg:px-[12%] py-16 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h4
        className="text-center mb-2 text-lg font-Ovo text-gray-600 dark:text-gray-300"
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        Introduction
      </motion.h4>
      <motion.h2
        className="text-center text-4xl sm:text-5xl font-Ovo"
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.1 }}
      >
        About me
      </motion.h2>

      <div className="max-w-5xl mx-auto mt-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="max-w-3xl mx-auto text-center text-gray-600 dark:text-gray-300 leading-relaxed text-sm sm:text-base mb-10"
        >
          Frontend Developer with 5+ years of experience building scalable,
          responsive, and high-performance web applications using React.js,
          Next.js, TypeScript, and JavaScript (ES6+). I deliver end-to-end
          frontend solutions—from intuitive UI systems and interactive
          dashboards to RESTful API integration, WebSocket telemetry, and state
          management. I actively contribute to AI-powered SaaS platforms and
          leverage AI-assisted workflows (ChatGPT, Antigravity IDE) to ship
          clean, maintainable code faster.
        </motion.p>

        {/* Highlight cards */}
        <motion.ul
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {infoList.map(({ icon, iconDark, title, description }, index) => (
            <motion.li
              key={index}
              whileHover={{ y: -4 }}
              className="border border-gray-300 dark:border-white/20 rounded-2xl p-6 bg-white/60 dark:bg-white/5 hover:bg-lightHover dark:hover:bg-darkHover hover:shadow-black dark:hover:shadow-white transition-all duration-300"
            >
              <Image
                src={isDark ? iconDark : icon}
                alt={title}
                className="w-7 mt-1"
              />
              <h3 className="my-3 text-lg font-semibold text-gray-800 dark:text-white">
                {title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed dark:text-gray-300">
                {description}
              </p>
            </motion.li>
          ))}
        </motion.ul>

        {/* Categorized Technical Skills */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="rounded-2xl border border-gray-200 dark:border-white/15 bg-white/50 dark:bg-white/5 p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="text-xl font-Ovo text-gray-900 dark:text-white">
                Technical Skills &amp; Stack
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Technologies, libraries, and developer tools I work with daily
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skillCategories.map((group) => (
              <div key={group.category}>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-accent dark:text-fuchsia-300 mb-3">
                  {group.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs sm:text-sm rounded-lg border border-gray-300/80 dark:border-white/15 bg-white dark:bg-darkTheme/80 text-gray-700 dark:text-gray-200 hover:border-accent dark:hover:border-fuchsia-400 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Visual icon row */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                Core Technologies
              </p>
              <ul className="flex flex-wrap items-center gap-3">
                {skillSets.map((tool) => (
                  <li
                    key={tool.name}
                    title={tool.name}
                    className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 border border-gray-300 dark:border-white/20 rounded-xl bg-white dark:bg-white/10 hover:-translate-y-1 transition-transform duration-300"
                  >
                    <Image
                      src={tool.src}
                      alt={tool.name}
                      className="w-6 h-6 object-contain"
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                Tools &amp; AI Workflow
              </p>
              <ul className="flex flex-wrap items-center gap-3">
                {toolsData.map((tool) => (
                  <li
                    key={tool.name}
                    title={tool.name}
                    className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 border border-gray-300 dark:border-white/20 rounded-xl bg-white dark:bg-white/10 hover:-translate-y-1 transition-transform duration-300"
                  >
                    <Image
                      src={tool.src}
                      alt={tool.name}
                      className="w-6 h-6 object-contain"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
