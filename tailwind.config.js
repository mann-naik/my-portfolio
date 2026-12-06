/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#FFFFFF",
        foreground: "#09090B",
        muted: "#52525B",
        accent: {
          DEFAULT: "#2563EB",
          glow: "rgba(37, 99, 235, 0.25)",
        },
        surface: "#F4F4F5",
        border: "#E4E4E7",
      },
    },
  },
  plugins: [],
}