// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
declare global {
	/** Absolute site origin, set at build time in vite.config.ts ("" locally). */
	const __SITE_URL__: string;

	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
