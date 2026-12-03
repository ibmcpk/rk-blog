import type { Site } from "./types";

export const SITE: Site = {
  website: "https://rashidkhalid.pk",
  title: "Rashid Khalid",
  author: "Rashid Khalid",
  desc: "Notes for students, a few writings, and how learning works. Maths, MYP and DP, in Lahore.",
  ogImage: "og.png",
  lightAndDarkMode: true,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  location: "Lahore",
  github: "https://github.com/ibmcpk",
  // Add an address to show a "write to me" link on the About page.
  email: "",
};

export const LOCALE = {
  lang: "en", // html lang code. Set this empty and default will be "en"
  langTag: ["en-PK"], // BCP 47 Language Tags. Set this empty [] to use the environment default
} as const;
