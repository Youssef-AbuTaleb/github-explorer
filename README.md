# GitHub Explorer

Search any GitHub user, browse their profile and repositories, and save favourites — a small single-page app built to demonstrate a modern, well-tested React + TypeScript frontend.

**Live demo:** https://github-explorer-drab-chi.vercel.app

<!-- TODO: add a screenshot or short GIF here — e.g. ![GitHub Explorer](./docs/demo.gif) -->

![GitHub Explorer](./docs/showcase-01.png)
![GitHub Explorer](./docs/showcase-02.png)
![GitHub Explorer](./docs/showcase-03.png)
![GitHub Explorer](./docs/showcase-04.png)
![GitHub Explorer](./docs/showcase-05.png)

---

## What it does

- **Search** GitHub users in real time, with debounced input to avoid hammering the API on every keystroke.
- **View a profile** — avatar, bio, stats, and the user's public repositories, each loaded as an independent request so one section failing doesn't take down the other.
- **Save favourites** — mark users as favourites; the list persists across page reloads via local storage.
- **Auth-gated favourites** — a demo login protects the favourites page, showing a basic protected-route pattern.

The app handles the states that real apps have to handle: loading, empty results, request errors, and GitHub's API rate limit (which returns a specific, friendly message rather than a generic failure).

---

## Tech stack

| Area | Choice |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Data fetching / caching | TanStack Query |
| Client state | Zustand (with persistence) |
| Routing | React Router |
| HTTP | Axios |
| Styling | Tailwind CSS |
| Testing | Vitest + React Testing Library |
| Deployment | Vercel |

---

## Testing

The project has **34 tests across 7 files**, covering the app at every layer rather than just the happy path:

- **Hooks** — `useDebounce` tested in isolation with fake timers.
- **State stores** — the Zustand auth and favourites stores tested directly.
- **Pure logic** — the API error helpers (e.g. rate-limit detection) unit-tested with no rendering.
- **Components** — pages tested with React Testing Library, covering loading, success, empty, and error states, plus user interactions (search input, favourite toggling) with mocked API calls and async assertions.

```bash
npm test          # run the suite
npm run test:ui   # run with the Vitest UI
```

The testing approach follows the Arrange–Act–Assert pattern, queries by accessible role wherever possible, and asserts on behaviour (what the user sees, what ends up in state) rather than implementation details.

---

## Running locally

```bash
git clone https://github.com/Youssef-AbuTaleb/github-explorer.git
cd github-explorer
npm install
npm run dev       # start the dev server
npm run build     # production build
```

---

## Notes

- **Demo authentication** is intentionally simple — log in with `admin` / `admin`. It exists to demonstrate protected routing, not as a real auth system.
- The app uses **GitHub's public REST API** unauthenticated, which is rate-limited (60 requests/hour, and stricter for search). Hitting the limit shows a clear message; if search stops returning results, this is usually why.

---

## How AI fit into building this

Parts of this project were built using an AI-assisted workflow — scaffolding components, drafting test cases, and reviewing edge cases. AI-generated code was treated as a starting point, not a finished product: every suggestion was reviewed, adjusted to fit the codebase, and validated by the test suite before being kept. The 34 tests are as much a tool for trusting AI-assisted changes as they are a quality gate.
