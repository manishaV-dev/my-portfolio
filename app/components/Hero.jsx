"use client";
import { assets, heroStats, profileMeta } from "@/assets/assets";
import Image from "next/image";
import React from "react";
import { motion } from "motion/react";

const Hero = () => {
  return (
    <section className="w-11/12 max-w-4xl text-center mx-auto min-h-screen pt-28 pb-16 flex flex-col items-center justify-center gap-5">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
        className="relative"
      >
        <div className="p-1 rounded-full bg-gradient-to-tr from-accent via-fuchsia-400 to-accentWarm shadow-lg">
          <Image
            src={assets.profile_img}
            alt="Manisha Gupta"
            className="rounded-full w-28 h-28 sm:w-32 sm:h-32 object-cover bg-white dark:bg-darkTheme"
            priority
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-300 dark:border-white/20 bg-white/80 dark:bg-white/5 backdrop-blur-sm text-xs sm:text-sm text-gray-700 dark:text-gray-200"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span>4+ Years Experience • Kolkata, West Bengal</span>
      </motion.div>

      <motion.h3
        className="flex items-center justify-center gap-2 text-xl md:text-2xl font-Ovo text-gray-800 dark:text-gray-100"
        initial={{ y: -15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.25 }}
      >
        Hi! I&apos;m Manisha Gupta
        <Image src={assets.hand_icon} alt="" className="w-6" />
      </motion.h3>

      <motion.h1
        className="text-3xl sm:text-5xl lg:text-[62px] leading-[1.12] font-Ovo tracking-tight"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, delay: 0.35 }}
      >
        Frontend Developer building{" "}
        <span className="bg-gradient-to-r from-accent to-accentWarm bg-clip-text text-transparent">
          AI-Powered SaaS
        </span>{" "}
        &amp; Real-Time UIs
      </motion.h1>

      <motion.p
        className="max-w-2xl mx-auto text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        Specializing in React.js, Next.js, TypeScript, and modern frontend
        architecture. Experienced in delivering real-time WebSocket dashboards,
        conversational AI platforms, and high-performance web applications with
        measurable speed and Lighthouse gains.
      </motion.p>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="flex flex-col sm:flex-row items-center gap-4 mt-2"
      >
        <a
          href="#mycontact"
          className="px-8 py-3 rounded-full bg-gray-900 text-white hover:bg-black dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 flex items-center gap-2 text-sm sm:text-base font-medium transition-all hover:-translate-y-0.5 shadow-sm"
        >
          Contact me
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </a>

        <a
          href={profileMeta.resumePath}
          download
          className="px-8 py-3 border rounded-full border-gray-400 dark:border-white/30 flex items-center gap-2 bg-white dark:bg-white/5 hover:bg-lightHover dark:hover:bg-white/10 text-gray-900 dark:text-white text-sm sm:text-base font-medium transition-all hover:-translate-y-0.5"
        >
          My resume
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3"
            />
          </svg>
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.75 }}
        className="flex items-center gap-5 text-sm text-gray-600 dark:text-gray-300 mt-1"
      >
        <a
          href={profileMeta.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent dark:hover:text-fuchsia-300 underline-offset-4 hover:underline transition-colors"
        >
          LinkedIn
        </a>
        <span className="text-gray-300 dark:text-white/20">•</span>
        <a
          href={profileMeta.github}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent dark:hover:text-fuchsia-300 underline-offset-4 hover:underline transition-colors"
        >
          GitHub
        </a>
        <span className="text-gray-300 dark:text-white/20">•</span>
        <a
          href="#mywork"
          className="hover:text-accent dark:hover:text-fuchsia-300 underline-offset-4 hover:underline transition-colors"
        >
          Featured Work
        </a>
      </motion.div>

      {/* Impact metrics strip */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.85 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-3xl mt-6"
      >
        {heroStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-gray-200 dark:border-white/15 bg-white/70 dark:bg-white/5 backdrop-blur-sm px-4 py-3.5 text-center"
          >
            <div className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white">
              {stat.value}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default Hero;
