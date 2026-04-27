# BUILD

How to install, develop, build, and deploy `xaumi`.

## Prerequisites

- Node.js (a recent LTS, compatible with Next.js 16 / React 19)
- A package manager: `npm`, `yarn`, `pnpm`, or `bun`
- A Cloudflare account (only required for `preview` and `deploy`)

## Install

```bash
npm install
# or: yarn install / pnpm install / bun install
```

## Develop

Run the Next.js dev server:

```bash
npm run dev
```

Open <http://localhost:3000>. Edits to `src/app/page.tsx` (and other files
under `src/app/`) hot-reload automatically.

> Note: `npm run dev` runs the standard Next.js dev server, not the Workers
> runtime. Use `npm run preview` to exercise the OpenNext / Workers build
> locally.

## Lint and type-check

```bash
npm run lint    # ESLint (flat config, eslint-config-next)
npm run check   # next build + tsc — full type check via the production build
```

## Generate Cloudflare environment types

After changing bindings or `vars` in `wrangler.jsonc`, regenerate the
`CloudflareEnv` interface used in `env.d.ts`:

```bash
npm run cf-typegen
```

This runs `wrangler types --env-interface CloudflareEnv env.d.ts`.

## Production build

```bash
npm run build
```

This runs `next build` and produces the standard `.next/` output.

## Local Workers preview

To build with OpenNext and run the resulting Worker locally with Wrangler:

```bash
npm run preview
```

This is equivalent to `opennextjs-cloudflare build && opennextjs-cloudflare
preview` and exercises the same code path as production, including the
`ASSETS` binding and the `nodejs_compat` / `global_fetch_strictly_public`
compatibility flags from `wrangler.jsonc`.

## Deploy to Cloudflare Workers

```bash
npm run deploy
```

This runs `opennextjs-cloudflare build && opennextjs-cloudflare deploy`.
The Worker is published using the configuration in `wrangler.jsonc`:

- `name`: `xaumi`
- `main`: `.open-next/worker.js`
- `assets.binding`: `ASSETS`, served from `.open-next/assets`
- `compatibility_date`: `2025-10-08`
- `compatibility_flags`: `nodejs_compat`, `global_fetch_strictly_public`
- `observability.enabled`: `true`
- `upload_source_maps`: `true`

You must be authenticated with Wrangler (`wrangler login`) and have access to
a Cloudflare account before running `deploy`.

## Tailing production logs

```bash
npx wrangler tail
```

Streams real-time logs from the deployed Worker.

## Script reference

| Script              | Command                                                       | Purpose                                       |
| :------------------ | :------------------------------------------------------------ | :-------------------------------------------- |
| `npm run dev`       | `next dev`                                                    | Local Next.js dev server                      |
| `npm run lint`      | `next lint`                                                   | ESLint                                        |
| `npm run build`     | `next build`                                                  | Production Next.js build                      |
| `npm run check`     | `next build && tsc`                                           | Build + type check                            |
| `npm run start`     | `next start`                                                  | Run the standard Next.js production server    |
| `npm run cf-typegen`| `wrangler types --env-interface CloudflareEnv env.d.ts`       | Regenerate `CloudflareEnv` typings            |
| `npm run preview`   | `opennextjs-cloudflare build && opennextjs-cloudflare preview`| Local preview of the Workers build            |
| `npm run deploy`    | `opennextjs-cloudflare build && opennextjs-cloudflare deploy` | Deploy to Cloudflare Workers                  |
