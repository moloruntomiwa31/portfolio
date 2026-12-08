import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://kit.svelte.dev/docs/integrations#preprocessors
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		// The site is fully prerendered (see src/routes/+layout.ts) and ships as plain
		// static files: no server functions, so nothing depends on a Node runtime.
		// adapter-static detects Vercel during the build and writes Vercel's output format.
		adapter: adapter()
	}
};

export default config;
