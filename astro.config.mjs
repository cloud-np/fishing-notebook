import { defineConfig } from "astro/config";
import { settings } from "./src/settings.const";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import icon from "astro-icon";
import svelte from "@astrojs/svelte";

import partytown from "@astrojs/partytown";

import node from "@astrojs/node";

import tailwindcss from "@tailwindcss/vite";
import playformCompress from "@playform/compress";

export default defineConfig({
	site: settings.url,
	security: {
		// Trust the reverse proxy's forwarded headers only for our own domain
		allowedDomains: [{ hostname: settings.site, protocol: "https" }],
	},
	integrations: [
		sitemap(),
		mdx(),
		icon({
			iconDir: "src/assets/icons",
		}),
		svelte({ extensions: [".svelte"] }),
		partytown({
			config: {
				forward: ["gtag", "dataLayer.push"], // Needed for GA
			},
		}),
		playformCompress(),
	],
	vite: {
		ssr: {
			external: ["svgo"],
		},
		resolve: {
			conditions: ["browser"],
		},
		plugins: [tailwindcss()],
	},
	prefetch: {
		defaultStrategy: "hover",
		prefetchAll: true,
	},
	output: "server",
	plugins: [],
	adapter: node({
		mode: "standalone",
	}),
});
