# Nuxt/Vue Experiment

This project recreates a profile card with Nuxt and Vue, and explores its user experience (UX), developer experience (DX), and performance compared with a SvelteKit version. Nuxt renders the page on the server by default; profile data is fetched from Directus through a Nuxt server route (`/api/persons`), and images are served with Nuxt Image.

## Run locally

```sh
npm install
npm run dev
```

The development server runs on `http://localhost:3000`. To create a production build, run `npm run build` and preview it with `npm run preview`. To prerender the site as static HTML, run `npm run generate`.

## Summary

### User experience

Nuxt uses universal rendering by default: the Vue code runs on the server and returns a fully rendered HTML page, which is then hydrated in the browser to make it interactive. Because the content is already in the HTML, it is available to crawlers and readers before the JavaScript runs, but the page still has to download the JavaScript that hydration needs. Rendering can be changed per route with `routeRules` (prerendered, client-only or cached), and `nuxt generate` outputs fully static pages. Nuxt Image (`<NuxtImg>`, `<NuxtPicture>`) handles resizing and modern formats, and `<NuxtRouteAnnouncer>` announces page changes to assistive technology. Accessibility, image settings (`alt`, `width`/`height`, lazy loading), hydration strategy, browser fallbacks, and offline support remain the developer's responsibility.

The manual accessibility notes report that the color swatches and social link can be reached by keyboard. The profile information is not keyboard-navigable; it is informational text rather than an interactive control. Lighthouse reports that the page has no `<title>` element and that `<html>` has no `lang` attribute.

### Developer experience

The project uses Vue single-file components (`Keycord`, `ColorSwatches`, `SocialLinks`), file-based routing in `app/pages/`, a server API route, and the `@nuxt/image` module. The DX notes highlight Nuxt's single-command setup, auto-imported components, file-based routing, built-in TypeScript support, data-fetching composables (`useFetch`, `useAsyncData`, `$fetch`), Nuxt DevTools, and regular releases. The main point of attention is learning when to use each data-fetching method: using only `$fetch` in a component can fetch the data twice, once on the server and once on the client.

### Reported comparison results

The figures below are copied from the project's [Nuxt/Vue vs SvelteKit test issue](https://github.com/IsaacEswa/nuxt-experiment/issues/11)

| Metric | SvelteKit | Nuxt/Vue |
|---|---:|---:|
| Lighthouse Performance (desktop / mobile) | 97 / 61 | 66 / 49 |
| Largest Contentful Paint (desktop / mobile) | 1.2 s / 9.0 s | 7.8 s / 46.8 s |
| Cumulative Layout Shift (desktop / mobile) | 0 / 0.285 | 0.029 / 0.002 |
| Total Blocking Time (desktop / mobile) | 0 ms / 0 ms | 80 ms / 470 ms |
| Page load time | 420 ms | 731 ms |
| Bundle size | 45.1 kB | 7,526 kB |
| Lighthouse Accessibility | 95 | 88 |
| Lighthouse SEO | 92 | 83 |
| Build time | 1.68 s | 2.16 s |
| Build output size | 972 kB | 984 kB |
| Number of dependencies | 1 | 4 |

### Production build check

The figures in the table above were not measured on a working production build: the committed code failed `npm run build` because `stylesheet.css` referenced a font file (`HelveticaNeueBold.otf`) that was missing from the repository. After adding the font, a production build (`npm run build`, served with `node .output/server/index.mjs`) measured on 26 November 2026 gave:

| Metric | Nuxt/Vue (production build) |
|---|---:|
| JavaScript loaded by the page | 224 kB (85 kB gzipped), 6 files |
| Build time | 4.46 s |
| Build output size (`.output/`) | 34 MB, of which 23 MB is server dependencies (the `sharp` image library used by `@nuxt/image`) |
| Static assets (`.output/public/`) | 11 MB, including an unused 7.2 MB image (`public/images/Isaac.JPG`) |

The JavaScript bundle is about 33 times smaller than the 7,526 kB reported in the issue, though still larger than SvelteKit's 45.1 kB. Lighthouse scores and Core Web Vitals were not re-measured.

## Documentation and test notes

- [User Experience](https://github.com/IsaacEswa/nuxt-experiment/issues/9)
- [Developer Experience](https://github.com/IsaacEswa/nuxt-experiment/issues/10)
- [Nuxt/Vue vs SvelteKit test](https://github.com/IsaacEswa/nuxt-experiment/issues/11)
- [Accessibility test](https://github.com/IsaacEswa/nuxt-experiment/issues/7)
- [Performance test](https://github.com/IsaacEswa/nuxt-experiment/issues/8)

## Conclusion

SvelteKit performed better in this comparison: it has higher reported Lighthouse Performance, Accessibility, and SEO scores, a much faster Largest Contentful Paint, no blocking time, a faster page load, a smaller bundle, a shorter build time, and fewer dependencies. Nuxt/Vue has better mobile layout stability. The reported bundle (7,526 kB) and mobile LCP (46.8 s) did not come from a production build; a production build loads 224 kB of JavaScript, so the Lighthouse scores and Core Web Vitals should be re-measured against `npm run build` and `npm run preview` before drawing final conclusions. Even then, Nuxt ships more JavaScript than SvelteKit because the page is hydrated with Vue in the browser. Nuxt offers a productive developer experience with auto-imports, file-based routing, and DevTools, but the project should add a `<title>` and `lang` attribute (for example with `useHead` or `app.head` in `nuxt.config.ts`), review accessibility, and investigate loading performance. Browser compatibility results remain undocumented.
