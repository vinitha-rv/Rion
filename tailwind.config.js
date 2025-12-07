/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0b62d1",       // Main accent color
        primary2: "#0f7adf",      // Gradient secondary accent
        secondary: "#fa5306",     // Orange accent for highlights
        muted: "#6b7280",         // Gray text
        surface: "#ffffff",       // Card / surface background
        bg: "#f7fbff",            // Page background
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        inter: ["Inter", "ui-sans-serif", "system-ui"],
      },
      borderRadius: {
        lg: "12px",
        xl: "14px",
      },
      boxShadow: {
        card: "0 8px 30px rgba(13,30,50,0.06)",
        navbar: "0 4px 12px rgba(0,0,0,0.1)",
      },
      maxWidth: {
        container: "1100px",
      },
    },
  },
  plugins: [],
};
