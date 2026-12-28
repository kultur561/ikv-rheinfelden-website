export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("media");

  return {
    dir: {
      input: ".",
      output: "_site"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
}
