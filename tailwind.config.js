/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0358A1",
          dark: "#024A83",
          gold: "#FBA71C",
          goldHover: "#D98A10",
          accent: "#FBA71C",
          lightBlue: "#2473B8",
          softBg: "#F8FAFC",
          slate: "#64748B"
        }
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif"
        ]
      },
      boxShadow: {
        custom:
          "0 10px 30px -5px rgba(11, 37, 69, 0.08), 0 4px 10px -2px rgba(11, 37, 69, 0.04)",
        "custom-hover":
          "0 20px 40px -10px rgba(11, 37, 69, 0.16)"
      }
    }
  },
  plugins: []
};