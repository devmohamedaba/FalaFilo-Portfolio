export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#FFD321", soft: "#FDE68B", deep: "#E5B800" },
        ink: { DEFAULT: "#171614", 2: "#23211E" },
        sand: { DEFAULT: "#F8F5EC", 2: "#EFEADC" },
        stone: "#5F5A50",
      },
      fontFamily: { head: ["Cairo", "sans-serif"], body: ["Tajawal", "sans-serif"] },
    },
  },
  plugins: [],
};
