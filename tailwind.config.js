/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-primary": "#080808",
        "bg-secondary": "#0d0d0d",
        blue: {
          DEFAULT: "#00d4ff",
          dim: "#0091b5",
          glow: "rgba(0,212,255,0.15)",
        },
        silver: {
          DEFAULT: "#c8d0e0",
          dim: "#8892a4",
        },
        "off-white": "#f0f4ff",
      },
      fontFamily: {
        display: ["Outfit", "sans-serif"],
        body: ["Space Grotesk", "sans-serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(3.5rem,10vw,8rem)", { lineHeight: "0.9" }],
        "display-xl": ["clamp(2.5rem,6vw,5rem)", { lineHeight: "1" }],
        "display-lg": ["clamp(1.75rem,4vw,3rem)", { lineHeight: "1.1" }],
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
        float: "float 6s ease-in-out infinite",
        pulse: "pulse 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};
