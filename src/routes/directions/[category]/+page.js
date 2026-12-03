import articlesData from "$lib/content/articles.json";

export function entries() {
  return Object.keys(articlesData.zine.categories).map((category) => ({ category }));
}

export async function load({ params }) {
  const category = articlesData.zine.categories[params.category];

  // console.log(category.articles[0]);

  if (!category) {
    throw new Error("Category not found");
  }

  return { category };
}
