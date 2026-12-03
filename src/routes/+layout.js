import articles from "$lib/content/articles.json";

// Static site: every page is prerendered to <path>/index.html.
export const prerender = true;
export const trailingSlash = "always";

export async function load() {
  return {
    articles, // Provide data required by layout
  };
}
