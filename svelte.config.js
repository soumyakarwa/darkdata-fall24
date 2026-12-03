import adapter from "@sveltejs/adapter-static";

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    // Fully prerendered static site, served by Apache at
    // https://mfadt.parsons.edu/darkdata/2024/ (see `npm run deploy:mfadt`).
    adapter: adapter(),
    paths: {
      base: process.env.BASE_PATH ?? "",
    },
  },
};

export default config;
