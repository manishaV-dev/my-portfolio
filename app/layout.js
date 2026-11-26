import { Outfit, Ovo } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
});

const ovo = Ovo({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-ovo",
});

export const metadata = {
  title: "Manisha Gupta | Frontend Developer — React, Next.js & TypeScript",
  description:
    "Frontend Developer with 4+ years of experience building AI-powered SaaS platforms, real-time analytics dashboards, and high-performance web applications using React.js, Next.js, and TypeScript.",
  keywords: [
    "Manisha Gupta",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "AI SaaS Frontend",
    "Kolkata",
    "Portfolio",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${ovo.variable} scroll-smooth`}>
      <body className="font-Outfit antialiased leading-7 overflow-x-hidden bg-white text-gray-900 dark:bg-darkTheme dark:text-white transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
