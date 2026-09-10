/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0B2545",
          dark: "#07172C",
          gold: "#D4AF37",
          goldHover: "#C49F27",
          accent: "#E5A93C",
          lightBlue: "#134074",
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