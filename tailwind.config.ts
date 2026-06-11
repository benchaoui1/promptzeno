import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}"
  ],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1180px"
      }
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))"
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))"
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))"
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))"
        }
      },
      fontFamily: {
        sans: ["var(--font-geist-sans, Inter)", "ui-sans-serif", "system-ui"]
      },
      spacing: {
        "18": "4.5rem"
      },
      opacity: {
        "18": "0.18",
        "28": "0.28",
        "34": "0.34",
        "36": "0.36",
        "38": "0.38",
        "42": "0.42",
        "46": "0.46",
        "48": "0.48",
        "52": "0.52",
        "54": "0.54",
        "56": "0.56",
        "58": "0.58",
        "62": "0.62",
        "64": "0.64",
        "68": "0.68",
        "72": "0.72",
        "74": "0.74",
        "76": "0.76",
        "78": "0.78",
        "82": "0.82",
        "84": "0.84",
        "88": "0.88",
        "92": "0.92",
        "96": "0.96"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 24px 90px rgba(0, 212, 255, 0.11)",
        violet: "0 18px 70px rgba(109, 93, 252, 0.24)"
      },
      keyframes: {
        "aurora-drift": {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(-2%, 1.5%, 0) scale(1.04)" }
        },
        scan: {
          "0%": { transform: "translateY(-120%)" },
          "100%": { transform: "translateY(120%)" }
        },
        pulseLine: {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "1" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        "aurora-drift": "aurora-drift 14s ease-in-out infinite",
        scan: "scan 3.6s linear infinite",
        "pulse-line": "pulseLine 2.4s ease-in-out infinite",
        float: "float 6s ease-in-out infinite"
      }
    }
  },
  plugins: [tailwindcssAnimate]
};

export default config;
