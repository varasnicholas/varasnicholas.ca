# varasnicholas.ca

My portfolio: engineering, software, brand design and everything in between. Live at **[varasnicholas.ca](https://varasnicholas.ca)**.

Built with React, TypeScript and Vite, styled with Tailwind CSS and shadcn/ui-style components, animated with [Motion](https://motion.dev/) and [Three.js](https://threejs.org/) (through React Three Fiber), and deployed on Cloudflare Workers.

## Highlights

- **Blueprint-style 3D backdrop.** A Three.js scene of gears and wireframes that fades back as you scroll. It's code-split and lazy-loaded so it never blocks the first paint, it stops animating for visitors who prefer reduced motion, and if WebGL fails the page carries on without it.
- **Instant light and dark themes**, with design tokens as CSS variables in `src/index.css`.
- **Content as data.** Projects, the design carousel, talks, ventures, skills and the timeline all live in `src/data/`, typed, so adding work never means touching components.
- **Consent-first analytics.** PostHog runs cookieless until a visitor chooses; it loads after the page renders, and events tracked before then are queued.
- **First-party analytics relay.** The Worker (`worker/index.js`) proxies PostHog through the site's own domain, because privacy extensions were silently dropping events sent to PostHog's domains.
- **Observability.** React error boundaries report crashes to PostHog error tracking, and the Worker sends structured OpenTelemetry logs for every page request, with no IP addresses, cookies or query strings.
- **Accessible by default.** Keyboard focus states, semantic markup, colour contrast in both themes, and reduced-motion support throughout.

## Running it

```bash
pnpm install
pnpm dev
```

`pnpm build` type-checks and builds the site into `dist/`.

Analytics is off in local development. To try it locally, set `VITE_ANALYTICS=on`.

## Project structure

| Path | What's there |
| --- | --- |
| `src/data/` | All site content |
| `src/components/` | Page sections and UI components (`ui/` holds the shadcn-style primitives) |
| `src/pages/` | The home page, project case studies and 404 |
| `src/lib/` | Analytics, theming and small utilities |
| `worker/` | The Cloudflare Worker: static assets, the analytics relay and logging |
| `public/` | Images, logos, project media and the résumé PDF |

## Deployment

Cloudflare Workers builds and deploys the site from GitHub (`pnpm run build`, then `npx wrangler deploy`). `wrangler.jsonc` serves `dist/` as static assets, falls back to `index.html` for client-side routes, and only runs the Worker for page requests and the analytics relay.

## How it was built

I designed the site and directed its development, using Claude Code as a pair programmer for much of the implementation. Every change was reviewed, tested and refined by me. I wouldn't ship anything I couldn't explain.

## Licence

The code is released under the [MIT licence](LICENSE). The content is not: my logos and brand marks, project images, design work, headshot, résumé and written copy are © Nicholas Varas, all rights reserved. Feel free to learn from the code, but please don't reuse my content or present this site as your own.
