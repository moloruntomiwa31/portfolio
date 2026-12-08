import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://kit.svelte.dev/docs/integrations#preprocessors
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		// Deploys to Vercel. The site is fully prerendered (see src/routes/+layout.ts),
		// so it ships as static files with no server functions.
		// runtime is pinned so the build doesn't fail on newer Node versions.
		adapter: adapter({ runtime: 'nodejs22.x' })
	}
};

export default config;
