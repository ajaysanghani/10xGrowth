import type { Config } from "tailwindcss";
import baseConfig from "@platform/tailwind-config";

const color = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;

export default {
  ...baseConfig,
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "../../packages/ui/src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    ...baseConfig.theme,
    extend: {
      ...baseConfig.theme?.extend,
      colors: {
        ...(baseConfig.theme?.extend?.colors as Record<string, string>),
        // The palette is explained in src/app/globals.css.
        ink: color("ink"),
        soft: color("soft"),
        neel: { DEFAULT: color("neel"), night: color("neel-night"), pale: color("neel-pale") },
        genda: { DEFAULT: color("genda"), pale: color("genda-pale") },
        mist: color("mist"),
        rule: color("rule"),
        strand: {
          experts: color("strand-experts"),
          systems: color("strand-systems"),
          agents: color("strand-agents"),
          studio: color("strand-studio"),
        },
      },
      fontFamily: {
        ...baseConfig.theme?.extend?.fontFamily,
        display: ["var(--font-display)"],
      },
      maxWidth: { page: "80rem" },
    },
  },
} satisfies Config;
