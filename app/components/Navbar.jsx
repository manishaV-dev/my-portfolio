"use client";
import { assets, profileMeta } from "@/assets/assets";
import Image from "next/image";
import React, { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#aboutme" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#mywork" },
  { label: "Contact", href: "#mycontact" },
];

const Navbar = ({ isDark, setIsDark }) => {
  const [isScroll, setIsScroll] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] dark:hidden pointer-events-none">
        <Image src={assets.header_bg_color} alt="" className="w-full" priority />
      </div>

      <nav
        className={`w-full fixed top-0 left-0 px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50 transition-all duration-300 ${
          isScroll
            ? "bg-white/80 backdrop-blur-lg shadow-sm dark:bg-darkTheme/85 dark:shadow-white/10"
            : ""
        }`}
      >
        <a href="#top" aria-label="Manisha Gupta Home">
          <Image
            src={isDark ? assets.logo_dark : assets.logo}
            alt="Manisha Gupta logo"
            className="w-28 cursor-pointer mr-8"
          />
        </a>

        <ul
          className={`hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-8 lg:px-10 py-2.5 text-sm font-medium transition-all ${
            isScroll
              ? ""
              : "bg-white/70 shadow-sm backdrop-blur-md dark:bg-white/5 dark:border dark:border-white/10"
          }`}
        >
          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-Ovo text-base hover:text-accent dark:hover:text-fuchsia-300 transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="p-2 rounded-full border border-gray-300/70 dark:border-white/20 hover:bg-lightHover dark:hover:bg-white/10 transition-colors"
          >
            <Image
              src={isDark ? assets.sun_icon : assets.moon_icon}
              alt=""
              className="w-5 h-5"
            />
          </button>

          <a
            href="#mycontact"
            className="hidden lg:flex items-center gap-2.5 px-7 py-2.5 border border-gray-500 rounded-full text-sm font-medium hover:bg-lightHover dark:border-white/40 dark:hover:bg-white/10 transition-colors"
          >
            Let&apos;s Talk
            <Image
              src={isDark ? assets.arrow_icon_dark : assets.arrow_icon}
              className="w-3"
              alt=""
            />
          </a>

          <button
            type="button"
            className="block md:hidden p-1.5"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Image
              src={isDark ? assets.menu_white : assets.menu_black}
              alt=""
              className="w-6"
            />
          </button>
        </div>

        {/* Mobile side drawer */}
        {menuOpen && (
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 md:hidden"
            onClick={() => setMenuOpen(false)}
          />
        )}

        <ul
          className={`flex md:hidden flex-col gap-5 py-20 px-8 fixed right-0 top-0 bottom-0 w-68 z-50 h-screen bg-rose-50 transition-transform duration-300 dark:bg-darkHover dark:text-white shadow-2xl ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            type="button"
            aria-label="Close navigation menu"
            className="absolute right-6 top-6 p-1"
            onClick={() => setMenuOpen(false)}
          >
            <Image
              src={isDark ? assets.close_white : assets.close_black}
              alt=""
              className="w-5 cursor-pointer"
            />
          </button>

          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-Ovo text-lg block py-1 hover:text-accent dark:hover:text-fuchsia-300 transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}

          <li className="pt-4 border-t border-gray-300 dark:border-white/15">
            <a
              href={profileMeta.resumePath}
              download
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gray-900 text-white dark:bg-white dark:text-gray-900 text-sm font-medium"
            >
              Download Resume
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
