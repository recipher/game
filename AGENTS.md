# Game Agent Guide

This Remix 3 app was scaffolded with `remix new`. Use these conventions when continuing to build it out.

## Commands

```sh
npm i
npm run dev
npm run hmr
npm run start
npm test
npm run typecheck
```

Use `npm run hmr` for live server and browser updates; `npm run dev` only watches and restarts the server. Both also run the Tailwind watcher. `dev`, `hmr`, `start` and `test` compile the CSS first, so `npm run start` still needs no separate build step.

## Building Features

Refer to ./.agents/skills/remix/SKILL.md for the Remix mental model and how to find guides and API READMEs through `node_modules/remix/INDEX.md`.

## App Layout

- `app/routes.ts` defines the shared route contract used by server and browser modules for type-safe hrefs
- `app/router.ts` wires routes to controllers and installs the standard Remix component renderer used by actions
- Put top-level route actions in `app/actions/controller.tsx`; add `app/actions/<route-key>/controller.tsx` for nested route maps. `app/actions/controller.test.ts` is the root controller's router smoke test
- `app/actions/document.tsx` is the HTML shell: global stylesheet (first in `<head>`, so its layer order wins), theme script, import map
- `app/actions/layout.tsx` is the page shell, a three-pane console: a header bar (with the theme toggle), the screen navigation on the left, the main pane (`children`, plus an optional `prompt` pinned to its bottom) and an `aside` inspector on the right. Pages render inside `<Layout screen="...">`, as `app/actions/home-page.tsx` does; add new screens to `SCREENS` in `layout.tsx` and to `app/routes.ts`
- `app/actions/public/` holds browser code: `entry.ts` (runtime entry) and `clientEntry(...)` islands such as `theme-toggle.tsx`. Interactive components hydrate only inside a `clientEntry` boundary
- `app/ui/` holds shadcn components and `globals.css`
- `app/assets.ts` owns the server-side asset pipeline used by the asset route and render middleware. Its `allowFiles` decides what the browser may load: every module a browser module imports must match it (`app/routes.ts`, `app/**/public/**`, `app/ui/**`), or the page fails with `IMPORT_NOT_ALLOWED`. Put code shared with the browser under `public/` or `app/ui/`
- Root `public/` contains static files served unchanged from the app root

Add directories like `app/data/`, `app/middleware/` and `test/` only when you need them.

## Styling

- Style with Tailwind classes on the shadcn tokens (`bg-background`, `text-muted-foreground`, `border`, `rounded-lg`), so both themes work without extra rules.
- Tailwind CSS v4 compiles `app/ui/globals.css` (theme tokens, `@theme inline`, shadcn base styles) into the gitignored `app/styles/globals.css`, which `document.tsx` links. Edit the source; `app/styles/` is build output.
- Cascade layers are `theme, base, components, rmx, utilities`: `css(...)` mixins from `remix/component` (layer `rmx`) beat Tailwind's preflight, and Tailwind `class` utilities beat component styles.
- Dark mode is `<html class="dark">`, set before first paint by `themeScript` in `app/actions/public/theme.ts` from the stored choice (`localStorage` key `theme`) or the system preference. Target it with the `dark:` variant; give `.dark` values for any new token in `globals.css`.
- Add shadcn components with `npx shadcn@latest add https://www.shadcn-remix.com/r/<name>.json`; they land in `app/ui/`. Import them with relative paths (`../../ui/button.tsx`): `#app/*` imports with `.tsx` extensions fail typecheck (TS2877).
