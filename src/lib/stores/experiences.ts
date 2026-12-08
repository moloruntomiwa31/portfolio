import type Experience from "$lib/types/Experience";
import { readable } from "svelte/store";

export const experiences = readable<Experience[]>([
  {
    date: "May 2024 - Present",
    title: "Frontend Developer Intern, Stranerd",
    description:
      "Build web components and landing pages, improve performance and integrate REST APIs for an edutech startup.",
    badges: [
      {
        icon: "logos:vue",
        skillName: "Vue.js",
      },
      {
        icon: "logos:typescript-icon",
        skillName: "TypeScript",
      },
      {
        icon: "logos:tailwindcss-icon",
        skillName: "TailwindCSS",
      },
      {
        icon: "logos:figma",
        skillName: "Figma",
      },
    ],
    path: "https://stranerd.com",
  },
  {
    date: "October - November 2025",
    title: "Frontend Developer, HNG Internship",
    description:
      "Shipped frontend projects with cross-functional teams in a fast-paced internship.",
    badges: [
      {
        icon: "logos:javascript",
        skillName: "JavaScript",
      },
      {
        icon: "logos:react",
        skillName: "React",
      },
      {
        icon: "logos:nextjs-icon",
        skillName: "Next.js",
      },
      {
        icon: "logos:typescript-icon",
        skillName: "TypeScript",
      },
      {
        icon: "logos:vue",
        skillName: "Vue.js",
      },
      {
        icon: "logos:tailwindcss-icon",
        skillName: "TailwindCSS",
      },
      {
        icon: "logos:html-5",
        skillName: "HTML5",
      },
      {
        icon: "logos:css-3",
        skillName: "CSS3",
      },
    ],
    path: "https://hng.tech",
  },
  {
    date: "June 2023 - December 2024",
    title: "Frontend Developer, AG GLOWSENSE",
    description:
      "Built the skincare brand's e-commerce site, with auth, data storage and a Gemini support chat.",
    badges: [
      {
        icon: "logos:vue",
        skillName: "Vue.js",
      },
      {
        icon: "logos:javascript",
        skillName: "JavaScript",
      },
      {
        icon: "logos:tailwindcss-icon",
        skillName: "TailwindCSS",
      },
      {
        icon: "logos:pinia",
        skillName: "Pinia",
      },
      {
        icon: "logos:firebase",
        skillName: "Firebase",
      },
      {
        icon: "ri:vercel-fill",
        skillName: "Vercel",
      },
      {
        icon: "ri:gemini-fill",
        skillName: "Gemini",
      },
    ],
    path: "https://ag-glowsense.vercel.app/",
  },
]);
