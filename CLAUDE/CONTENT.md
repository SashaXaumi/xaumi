# CONTENT

High-level overview of the `xaumi` repository contents.

## Project

`xaumi` is a Next.js 16 starter project deployed to Cloudflare Workers using
the [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare). It
currently ships the default `create-next-app` landing page and is intended as
the starting point for a full-stack web application.

## Top-level layout

| Path                  | Purpose                                                                 |
| :-------------------- | :---------------------------------------------------------------------- |
| `src/app/`            | Next.js App Router entry point (`layout.tsx`, `page.tsx`, `globals.css`)|
| `public/`             | Static assets served as-is (SVG icons, `_headers`)                      |
| `next.config.ts`      | Next.js configuration                                                   |
| `open-next.config.ts` | OpenNext build/runtime configuration for the Cloudflare adapter         |
| `wrangler.jsonc`      | Cloudflare Workers configuration (entry, assets binding, compat flags)  |
| `env.d.ts`            | Generated `CloudflareEnv` typings (via `wrangler types`)                |
| `eslint.config.mjs`   | Flat-config ESLint setup using `eslint-config-next`                     |
| `postcss.config.mjs`  | PostCSS pipeline for Tailwind CSS 4                                     |
| `tsconfig.json`       | TypeScript compiler options                                             |
| `package.json`        | Dependencies, scripts, and Cloudflare template metadata                 |

## Application code

- `src/app/layout.tsx` — root layout, loads Geist Sans / Geist Mono Google
  fonts and applies them as CSS variables.
- `src/app/page.tsx` — landing page (the default Next.js starter UI).
- `src/app/globals.css` — global Tailwind styles.

## Static assets

`public/` contains the default Next.js / Vercel SVG icons (`next.svg`,
`vercel.svg`, `file.svg`, `globe.svg`, `window.svg`) and a `_headers` file used
by Cloudflare to set HTTP response headers on static assets.

## CLAUDE/

This folder. Holds Claude-oriented documentation:

- `CONTENT.md` — what is in the repo (this file).
- `SPEC.md` — what the project is supposed to do.
- `BUILD.md` — how to install, run, build, and deploy.
