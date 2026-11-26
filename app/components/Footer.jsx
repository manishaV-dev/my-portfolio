import { assets, profileMeta } from "@/assets/assets";
import Image from "next/image";
import React from "react";

const Footer = ({ isDark }) => {
  return (
    <footer className="mt-16 pt-6">
      <div className="text-center px-6">
        <Image
          src={isDark ? assets.logo_dark : assets.logo}
          alt="Manisha Gupta logo"
          className="w-32 mx-auto mb-3"
        />

        <a
          href={`mailto:${profileMeta.email}`}
          className="w-max flex items-center gap-2 mx-auto text-sm text-gray-700 dark:text-gray-200 hover:text-accent dark:hover:text-fuchsia-300 transition-colors"
        >
          <Image
            src={isDark ? assets.mail_icon_dark : assets.mail_icon}
            className="w-5"
            alt=""
          />
          {profileMeta.email}
        </a>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">
          {profileMeta.location} • +91 {profileMeta.phones[0]} /{" "}
          {profileMeta.phones[1]}
        </p>
      </div>

      <div className="text-center sm:flex items-center justify-between border-t border-gray-300 dark:border-white/15 mx-[8%] lg:mx-[10%] mt-10 py-6 text-sm text-gray-600 dark:text-gray-300">
        <p>&copy; 2026 {profileMeta.name}. All rights reserved.</p>
        <ul className="flex flex-wrap items-center gap-6 sm:gap-8 justify-center mt-4 sm:mt-0">
          <li>
            <a
              href={profileMeta.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent dark:hover:text-fuchsia-300 transition-colors"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href={profileMeta.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent dark:hover:text-fuchsia-300 transition-colors"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={profileMeta.resumePath}
              download
              className="hover:text-accent dark:hover:text-fuchsia-300 transition-colors"
            >
              Resume
            </a>
          </li>
          <li>
            <a
              href={profileMeta.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent dark:hover:text-fuchsia-300 transition-colors"
            >
              Instagram
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
