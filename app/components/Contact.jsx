"use client";
import { assets, profileMeta } from "@/assets/assets";
import Image from "next/image";
import React, { useState } from "react";
import { motion } from "motion/react";

const Contact = () => {
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("Sending message...");
    try {
      const formData = new FormData(event.target);
      formData.append("access_key", "9eea99e2-61ab-4cad-b406-695e682f472a");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Thank you for connecting! I will get back to you soon.");
        event.target.reset();
      } else {
        setResult(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setResult("Network error. Please email me directly at " + profileMeta.email);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      id="mycontact"
      className='w-full px-6 sm:px-[10%] lg:px-[12%] py-16 scroll-mt-20 bg-[url("/footer-bg-color.png")] bg-no-repeat bg-center bg-[length:90%_auto] dark:bg-none'
    >
      <motion.h4
        className="text-center mb-2 text-lg font-Ovo text-gray-600 dark:text-gray-300"
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        Connect with me
      </motion.h4>
      <motion.h2
        className="text-center text-4xl sm:text-5xl font-Ovo"
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.1 }}
      >
        Get in touch
      </motion.h2>

      <p className="text-center max-w-2xl mx-auto mb-8 mt-4 text-sm sm:text-base text-gray-600 dark:text-gray-300">
        Open to Frontend Developer roles, React/Next.js product builds, and
        UI performance consulting. Feel free to reach out directly or send a
        message below.
      </p>

      {/* Direct contact quick info */}
      <div className="max-w-2xl mx-auto flex flex-wrap items-center justify-center gap-3 mb-10 text-xs sm:text-sm">
        <a
          href={`mailto:${profileMeta.email}`}
          className="px-4 py-2 rounded-full border border-gray-300 dark:border-white/20 bg-white/80 dark:bg-white/5 hover:border-accent dark:hover:border-fuchsia-400 transition-colors"
        >
          {profileMeta.email}
        </a>
        <a
          href={`tel:+91${profileMeta.phones[0]}`}
          className="px-4 py-2 rounded-full border border-gray-300 dark:border-white/20 bg-white/80 dark:bg-white/5 hover:border-accent dark:hover:border-fuchsia-400 transition-colors"
        >
          +91 {profileMeta.phones[0]}
        </a>
        <span className="px-4 py-2 rounded-full border border-gray-300 dark:border-white/20 bg-white/80 dark:bg-white/5 text-gray-700 dark:text-gray-200">
          {profileMeta.location}
        </span>
      </div>

      <motion.form
        className="max-w-2xl mx-auto"
        onSubmit={onSubmit}
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
          <input
            type="text"
            placeholder="Enter your name"
            required
            name="name"
            className="w-full p-3.5 outline-none border border-gray-300 dark:border-white/20 rounded-xl bg-white dark:bg-white/5 focus:border-accent dark:focus:border-fuchsia-400 transition-colors text-sm"
          />
          <input
            className="w-full p-3.5 outline-none border border-gray-300 dark:border-white/20 rounded-xl bg-white dark:bg-white/5 focus:border-accent dark:focus:border-fuchsia-400 transition-colors text-sm"
            type="email"
            name="email"
            placeholder="Enter your email"
            required
          />
        </div>
        <textarea
          className="w-full p-4 outline-none border border-gray-300 dark:border-white/20 rounded-xl bg-white mb-6 dark:bg-white/5 focus:border-accent dark:focus:border-fuchsia-400 transition-colors text-sm"
          rows={5}
          name="message"
          required
          placeholder="Tell me about your role, project, or question..."
        />
        <button
          disabled={isSubmitting}
          type="submit"
          className="w-max flex items-center justify-between gap-2.5 py-3 px-8 bg-gray-900 text-white dark:bg-white dark:text-gray-900 rounded-full mx-auto hover:bg-black dark:hover:bg-gray-100 disabled:opacity-60 transition-all text-sm font-medium"
        >
          {isSubmitting ? "Sending..." : "Submit now"}
          <Image
            src={assets.right_arrow_white}
            alt=""
            className="w-4 dark:invert"
          />
        </button>
        {result && (
          <p className="mt-4 text-center text-sm text-gray-700 dark:text-gray-200">
            {result}
          </p>
        )}
      </motion.form>
    </motion.section>
  );
};

export default Contact;
