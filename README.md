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
| Lighthouse Performance (desktop / mobile) | 97 / 61 | 95 / 73 |
| Largest Contentful Paint (desktop / mobile) | 1.2 s / 9.0 s | 1.5 s / 9.3 s |
| Cumulative Layout Shift (desktop / mobile) | 0 / 0.285 | 0.037 / 0.002 |
| Total Blocking Time (desktop / mobile) | 0 ms / 0 ms | 0 ms / 0 ms |
| Page load time | 420 ms | 442 ms |
| Bundle size | 45.1 kB | 219 kB |
| Lighthouse Accessibility | 95 | 88 |
| Lighthouse SEO | 92 | 83 |
| Build time | 1.68 s | 1.27 s |
| Build output size | 972 kB | 984 kB |
| Number of dependencies | 1 | 4 |

## Documentation and test notes

- [User Experience](https://github.com/IsaacEswa/nuxt-experiment/issues/9)
- [Developer Experience](https://github.com/IsaacEswa/nuxt-experiment/issues/10)
- [Nuxt/Vue vs SvelteKit test](https://github.com/IsaacEswa/nuxt-experiment/issues/11)
- [Accessibility test](https://github.com/IsaacEswa/nuxt-experiment/issues/7)
- [Performance test](https://github.com/IsaacEswa/nuxt-experiment/issues/8)

## Conclusion

Nuxt/Vue and SvelteKit perform closely in this comparison. SvelteKit has a slightly higher desktop Performance score, a slightly faster Largest Contentful Paint and page load, higher Accessibility and SEO scores, fewer dependencies, and a much smaller JavaScript bundle (45.1 kB versus 219 kB), because Nuxt hydrates the page with Vue in the browser. Nuxt/Vue scores better on mobile Performance (73 versus 61), has much better mobile layout stability, and builds faster; neither framework has any blocking time, and the build output sizes are almost the same. Nuxt offers a productive developer experience with auto-imports, file-based routing, and DevTools, but the project should add a `<title>` and `lang` attribute (for example with `useHead` or `app.head` in `nuxt.config.ts`), review accessibility, and investigate the slow mobile LCP that both versions share. Browser compatibility results remain undocumented.
