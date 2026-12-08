import type Project from "$lib/types/Project";
import { readable } from "svelte/store";

export const projects = readable<Project[]>([
	{
		imagePath: "/venuza-img.png",
		title: "Venuza",
		description:
			"Event discovery and ticketing. Attendees book and store tickets; organizers sell through Paystack and check guests in by QR code.",
		skillSets: [
			{
				icon: "logos:nextjs-icon",
				skillName: "Next.js",
			},
			{
				icon: "logos:typescript-icon",
				skillName: "TypeScript",
			},
			{
				icon: "logos:supabase-icon",
				skillName: "Supabase",
			},
			{
				icon: "logos:tailwindcss-icon",
				skillName: "TailwindCSS",
			},
			{
				icon: "simple-icons:paystack",
				skillName: "Paystack",
			},
		],
		urlPath: "https://github.com/moloruntomiwa31/venuza",
	},
	{
		imagePath: "/mathbridge-screenshot.png",
		title: "Mathbridge Academy",
		description:
			"Website for Mathbridge Academy: STEM programs, course pages and student enrollment.",
		skillSets: [
			{
				icon: "logos:nextjs-icon",
				skillName: "Next.js",
			},
			{
				icon: "logos:tailwindcss-icon",
				skillName: "TailwindCSS",
			},
			{
				icon: "logos:framer",
				skillName: "Framer Motion",
			},
			{
				icon: "simple-icons:lucide",
				skillName: "Lucide React",
			},
			{
				icon: "carbon:email",
				skillName: "EmailJS",
			},
		],
		urlPath: "https://www.mathbridgeacademy.org",
	},
	{
		imagePath: "/railswitch-img.png",
		title: "RailSwitch",
		description:
			"Multi-tenant SaaS with an admin dashboard, client portal, auth and role-based access.",
		skillSets: [
			{
				icon: "material-icon-theme:react-ts",
				skillName: "React.js",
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
				icon: "simple-icons:shadcnui",
				skillName: "ShadCN UI",
			},
		],
		urlPath: "https://github.com/moloruntomiwa31",
	},
	{
		imagePath: "/audiophile-img.png",
		title: "Audiophile",
		description:
			"E-commerce store for headphones, speakers and earphones, with cart and checkout.",
		skillSets: [
			{
				icon: "logos:nextjs-icon",
				skillName: "Next.js",
			},
			{
				icon: "logos:typescript-icon",
				skillName: "TypeScript",
			},
			{
				icon: "devicon:zustand",
				skillName: "Zustand",
			},
			{
				icon: "logos:tailwindcss-icon",
				skillName: "TailwindCSS",
			},
		],
		urlPath: "https://audiophile-31.vercel.app/",
	},
	{
		imagePath: "/nutri-lens-img.png",
		title: "Nutri-Lens",
		description:
			"AI nutrition assistant for personalised meal plans, recipes and nutrition facts.",
		skillSets: [
			{
				icon: "logos:nuxt-icon",
				skillName: "Nuxt.js",
			},
			{
				icon: "logos:typescript-icon",
				skillName: "Typescript",
			},
			{
				icon: "logos:firebase",
				skillName: "Firebase",
			},
			{
				icon: "ri:gemini-fill",
				skillName: "Gemini",
			},
			{
				icon: "logos:tailwindcss-icon",
				skillName: "TailwindCSS",
			},
		],
		urlPath: "https://nutri-lens.vercel.app/",
	},
	{
		imagePath: "/fta-project-img.png",
		title: "FTA Computational Study",
		description:
			"Final-year research: benchmarking four trial-division variants for prime factorization, with Miller-Rabin testing.",
		skillSets: [
			{
				icon: "logos:python",
				skillName: "Python",
			},
			{
				icon: "devicon:matplotlib",
				skillName: "Matplotlib",
			},
			{
				icon: "logos:numpy",
				skillName: "NumPy",
			},
			{
				icon: "carbon:function-math",
				skillName: "Algorithms",
			},
		],
		urlPath: "https://github.com/moloruntomiwa31/FTA-PROJECT",
	},
]);
