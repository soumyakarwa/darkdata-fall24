# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```bash
# create a new project in the current directory
npx sv create

# create a new project in my-app
npx sv create my-app
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```bash
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```bash
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

## Deploying to mfadt.parsons.edu/darkdata/2024

The site is fully prerendered (`@sveltejs/adapter-static`) and served by Apache
as plain files. On the mfadt server (CentOS 7, glibc 2.17) the stock nvm Node
builds do not run; use the glibc-2.17 build installed at
`~/.local/opt/node22-glibc217`:

```bash
export PATH=$HOME/.local/opt/node22-glibc217/bin:$PATH
npm ci
npm run deploy:mfadt   # builds with BASE_PATH=/darkdata/2024 and syncs build/ to ../2024/
```
