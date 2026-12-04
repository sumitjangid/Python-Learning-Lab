# Python Learning Lab

A browser-based Python curriculum for JavaScript developers. It includes eighteen complete chapters across Beginner, Intermediate, Advanced, and Applied Engineering levels, real Pyodide execution, exercises, local progress, and a scratchpad.

## Run in GitHub Codespaces

```bash
npm install
npm run dev -- --host 0.0.0.0
```

Open forwarded port `5173`.

## Scripts

- `npm run dev -- --host 0.0.0.0` — start Vite
- `npm run build` — production build
- `npm run typecheck` — TypeScript checking
- `npm run test` — Vitest comparison and persistence tests
- `npm run test:production` — production-preview browser smoke tests (requires Playwright Chromium), including every Chapter 5–18 lesson example and reference solution
- `npm run lint` — lint source files

## Architecture

- `src/pages` — dashboard, chapter routes, and scratchpad
- `src/components` — reusable layout, editor, exercise, and output UI
- `src/data/curriculum` — typed, data-driven chapter content
- `src/lib/python` — typed Web Worker protocol and Pyodide integration
- `src/lib/comparison.ts` — whitespace-tolerant output comparison
- `src/lib/progress.ts` — localStorage persistence
- `src/types/curriculum.ts` — curriculum types

Python executes in a Web Worker using Pyodide loaded from the jsDelivr Pyodide CDN. Learner code stays in the browser. The worker is reused after initialization and has an 8-second default execution timeout.

Network API examples use JSONPlaceholder, and learners can also use mock data. Browser CORS policies and the public API's availability may affect live requests.

Chapters 5–8 are Intermediate and use deterministic mock API responses, in-memory configuration, and `io.StringIO` CSV data. Chapters 10–18 use standard-library tools and in-memory examples, including SQLite databases. The SQLite module is loaded from the Pyodide distribution the first time a Chapter 12 example runs. Exercises need no credentials, local files, or live APIs. Framework and deployment concepts are taught through the code boundaries they add; running a real API server, installing pytest/SQLAlchemy, packaging a CLI, or deploying a service requires a local Python project.

## Vercel deployment

Deploy the repository directly as a Vite application. `vercel.json` rewrites all application routes to `index.html`, allowing direct visits and browser refreshes for `/chapters/:chapterId` and `/scratchpad`.

The application has no backend and requires no environment variables or paid services.

## Known limitations

- Pyodide and its WASM assets are loaded from jsDelivr; deployment availability depends on CDN access.
- The service terminates the Web Worker when execution reaches the timeout, so a timed-out run can be retried in a newly initialized worker.
- Infinite loops are stopped by worker termination rather than Python-level cancellation.
- Third-party API examples in earlier chapters depend on browser CORS and JSONPlaceholder availability; mock response exercises work offline.

## Add a chapter

1. Add `src/data/curriculum/chapter-NN.ts`.
2. Export a typed `Chapter` object with lessons, exercises, interview questions, and an optional assessment.
3. Import it and add it to `course.chapters` in `src/data/curriculum/index.ts`.
4. Add a chapter to the course only when its lessons and exercises are fully authored; keep any future roadmap separate from published course content.

Each exercise supplies starter code, expected output, a hint, a reference solution, and an estimated duration. Add custom validators by extending `Exercise.validate` and `customValidatorId`.

## Storage

Progress, exercise drafts, and scratchpad code are stored in browser `localStorage`. The sidebar reset action asks for confirmation before clearing them.
