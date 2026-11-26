"use client";
import { assets, serviceData } from "@/assets/assets";
import Image from "next/image";
import React from "react";
import { motion } from "motion/react";

const Services = () => {
  return (
    <motion.section
      id="services"
      className="w-full px-6 sm:px-[10%] lg:px-[12%] py-16 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h4
        className="text-center mb-2 text-lg font-Ovo text-gray-600 dark:text-gray-300"
        initial={{ y: -15, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        What I Deliver
      </motion.h4>
      <motion.h2
        className="text-center text-4xl sm:text-5xl font-Ovo"
        initial={{ y: -15, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.45 }}
      >
        Engineering Capabilities
      </motion.h2>
      <p className="text-center max-w-2xl mx-auto text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-4 mb-10">
        Translating complex product requirements into fast, accessible, and
        maintainable user interfaces.
      </p>

      <motion.div
        className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 my-8"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {serviceData.map(
          ({ icon, title, description, highlights, link }, index) => (
            <motion.div
              whileHover={{ y: -5 }}
              key={index}
              className="border border-gray-300 dark:border-white/20 rounded-2xl px-7 py-9 bg-white/60 dark:bg-white/5 hover:shadow-black dark:hover:shadow-white hover:bg-lightHover dark:hover:bg-darkHover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <Image src={icon} alt={title} className="w-10" />
                <h3 className="text-xl font-semibold my-4 text-gray-800 dark:text-white">
                  {title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed dark:text-gray-300">
                  {description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-5">
                  {highlights.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2.5 py-1 rounded-md bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={link}
                className="inline-flex items-center gap-2 text-sm font-medium mt-6 text-gray-900 dark:text-white hover:text-accent dark:hover:text-fuchsia-300 transition-colors"
              >
                Explore work
                <Image src={assets.right_arrow} alt="" className="w-4 dark:invert" />
              </a>
            </motion.div>
          )
        )}
      </motion.div>
    </motion.section>
  );
};

export default Services;
