import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// Social previews need absolute URLs. Vercel sets VERCEL_PROJECT_PRODUCTION_URL
// (e.g. "my-site.vercel.app" or a custom domain) during every build; PUBLIC_SITE_URL
// overrides it. Locally neither is set, so links stay relative.
const siteUrl = process.env.PUBLIC_SITE_URL
	? process.env.PUBLIC_SITE_URL.replace(/\/$/, '')
	: process.env.VERCEL_PROJECT_PRODUCTION_URL
		? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
		: '';

export default defineConfig({
	plugins: [sveltekit()],
	define: {
		__SITE_URL__: JSON.stringify(siteUrl)
	}
});
