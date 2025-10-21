import eleventySass from "eleventy-sass";

export default async function(eleventyConfig) {
  
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPlugin(eleventySass);
};