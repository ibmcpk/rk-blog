const color = name => `rgb(var(${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: color("--color-paper"),
          2: color("--color-paper-2"),
        },
        ink: {
          DEFAULT: color("--color-ink"),
          2: color("--color-ink-2"),
          3: color("--color-ink-3"),
        },
        rule: color("--color-rule"),
        accent: {
          DEFAULT: color("--color-accent"),
          soft: color("--color-accent-soft"),
        },
      },
      fontFamily: {
        serif: [
          '"Source Serif 4"',
          "Charter",
          '"Bitstream Charter"',
          '"Sitka Text"',
          "Cambria",
          "Georgia",
          "serif",
        ],
        mono: [
          '"IBM Plex Mono"',
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
      },
      maxWidth: {
        measure: "38rem",
      },
    },
  },
  plugins: [],
};
