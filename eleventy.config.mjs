/**
 * Most adjustments must be made in `./src/_config/*`
 *
 * Hint VS Code for eleventyConfig autocompletion.
 * © Henry Desroches - https://gist.github.com/xdesro/69583b25d281d055cd12b144381123bf
 * @param {import("@11ty/eleventy/src/UserConfig")} eleventyConfig -
 * @returns {Object} -
 */

//  config import
import {
	getAllPosts,
} from "./src/_config/collections.js";
// import events from "./src/_config/events.js";
import filters from "./src/_config/filters.js";
import plugins from "./src/_config/plugins.js";
// import shortcodes from "./src/_config/shortcodes.js";

export default async function (eleventyConfig) {
	// before anything, build css from design tokens
	eleventyConfig.on('eleventy.before', async () => {
		// await events.buildAllCss();
		// await events.buildAllJs();
	});


	// rebuild the css if any of the files are updated
	eleventyConfig.addWatchTarget("./src/css/**/*.css");

	// install eleventy plugins
	eleventyConfig.addPlugin(plugins.EleventyRenderPlugin);

	// amend markdown-it library & install markdown-it plugins
	eleventyConfig.amendLibrary("md", function (md) {
		md.set({
			typographer: true,
			linkify: true,
		}).use(imageFigures, { figcaption: true });
	});

	// css bundling via eleventy bundle plugin
	eleventyConfig.addBundle("css", { hoist: true });

	// content collections
	eleventyConfig.addCollection('allPosts', getAllPosts);

	// custom filters
	eleventyConfig.addFilter("toMedDate", filters.toMedDate);
	eleventyConfig.addFilter('markdownFormat', filters.markdownFormat);

	// passthrough
	eleventyConfig.addPassthroughCopy({
		// to root
		'src/assets/images/favicon/*': '/',
	})
}

export const config = {
	markdownTemplateEngine: "njk",
	htmlTemplateEngine: "njk",
	dir: {
		input: "src",
		output: "dist",
		includes: "_includes",
	},
};
