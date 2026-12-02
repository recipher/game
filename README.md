# Game

A [Remix 3](https://remix.run) app styled with [Tailwind CSS v4](https://tailwindcss.com) and [shadcn/ui for Remix](https://www.shadcn-remix.com), with light and dark mode.

## Getting Started

Requires Node 24.3 or later.

```sh
npm i
npm run hmr
```

Then open http://localhost:44100.

## Commands

| Command             | What it does                                                         |
| ------------------- | -------------------------------------------------------------------- |
| `npm run hmr`       | Dev server with live server and browser updates, plus Tailwind watch |
| `npm run dev`       | Dev server that restarts on server changes, plus Tailwind watch      |
| `npm run start`     | Production server (compiles the CSS first; no other build step)      |
| `npm test`          | Run the tests                                                        |
| `npm run typecheck` | Type-check with `tsc`                                                |
| `npm run css:build` | Compile the Tailwind CSS once                                        |

## Project Structure

- `app/routes.ts` defines the routes, shared by server and browser code for type-safe hrefs.
- `app/router.ts` wires routes to controllers.
- `app/actions/controller.tsx` holds the top-level route actions.
- `app/actions/document.tsx` is the HTML shell; `app/actions/layout.tsx` is the page layout (header, nav, main pane, inspector); `app/actions/home-page.tsx` is the home page.
- `app/actions/public/` holds browser code: the runtime entry and interactive components such as the theme toggle.
- `app/ui/` holds shadcn components and the Tailwind source stylesheet, `globals.css`.
- `app/assets.ts` configures the asset server.
- `public/` holds static files served unchanged from the site root.

## Styling

`app/ui/globals.css` is the Tailwind source. It defines the shadcn theme colours for light and dark mode, and is compiled into `app/styles/globals.css` (gitignored) by the commands above. Style pages with Tailwind classes that use the theme colours, such as `bg-background` and `text-muted-foreground`.

Dark mode follows the system setting until the header toggle is used; the choice is then saved in the browser.

To add a shadcn component:

```sh
npx shadcn@latest add https://www.shadcn-remix.com/r/<name>.json
```

Components land in `app/ui/`. Browse them at https://www.shadcn-remix.com.

## Working With AI Agents

[`AGENTS.md`](AGENTS.md) (also linked as `CLAUDE.md`) has the project conventions for coding agents, and `.agents/skills/` holds the agent skills.
