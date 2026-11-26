/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lightHover: "#fcf4ff",
        darkHover: "#1e1b29",
        darkTheme: "#11001F",
        darkSurface: "#19072b",
        accent: "#b820e6",
        accentWarm: "#da7d20",
      },
      fontFamily: {
        Outfit: ["var(--font-outfit)", "sans-serif"],
        Ovo: ["var(--font-ovo)", "serif"],
      },
      boxShadow: {
        black: "4px 4px 0px #000",
        white: "4px 4px 0px #fff",
      },
      gridTemplateColumns: {
        auto: "repeat(auto-fit, minmax(280px, 1fr))",
      },
    },
  },
  darkMode: "selector",
  plugins: [],
};
