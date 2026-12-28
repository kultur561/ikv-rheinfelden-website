export default function (eleventyConfig) {
  // Medienordner in die fertige Webseite übernehmen
  eleventyConfig.addPassthroughCopy("media");

  // Datum im deutschen Format anzeigen
  eleventyConfig.addFilter("date", function (value) {
    if (!value) return "";

    const date = new Date(value);

    if (isNaN(date.getTime())) return "";

    return new Intl.DateTimeFormat("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      timeZone: "UTC"
    }).format(date);
  });

  return {
    dir: {
      input: ".",
      output: "_site"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
}
