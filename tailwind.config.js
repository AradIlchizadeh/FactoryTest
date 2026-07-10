module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Vazirmatn", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 70px rgba(15, 23, 42, 0.12)",
      },
      colors: {
        brand: {
          50: "#eef7ff",
          100: "#d9edff",
          500: "#1e88ff",
          700: "#0b6ae0",
        },
      },
    },
  },
  plugins: [],
};
