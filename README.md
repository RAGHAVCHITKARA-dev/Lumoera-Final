# Lumeora — Final evaluation

Existing React wellness app, with journal editing/search/details, daily quote REST API, personal dashboard, nested routes, lazy loading and automated tests. No backend or additional runtime libraries.

## Run (Node 20+)

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

Use `npm install` first: the original lockfile must be refreshed for the new test dependencies. Commit the regenerated lockfile. Vercel: import your GitHub repository, select Vite, build `npm run build`, output `dist`. SPA rewrites are included. Deployment is left to the team.

## Rubric map

| Criterion | Evidence |
|---|---|
| Semantic HTML, box model, flex/grid, responsive | Existing CSS and new mobile-first wellness grid; main, nav, article, forms, labels and focus styles |
| ES6+ | Modules, arrows, destructuring, spread in journal and dashboard; rest props in FormInput; fetch promises and async/await in wellnessApi |
| JSX, components, props, composition | JournalCard, FormInput, DashboardLayout, RequireAuth |
| Hooks | useState/useEffect in Wellness, useRef/useMemo/useCallback in Journal, useMemo in Dashboard |
| Routing | /dashboard/profile nested via Outlet; /journal/:id via useParams |
| State/forms | Auth and Journal Context, Redux mood slice, controlled validated forms |
| REST | GET DummyJSON quotes; loading/success/empty/error/retry; abort on unmount |
| Tests | Jest + RTL: 10 cases covering API, journal, auth and reducer |
| Optimization | lazy/Suspense route chunks; memoized journal cards and derived stats |
| Git/deployment | Team must commit genuine changes and deploy; verify direct route refresh |

## Demo order

Sign up with dummy credentials, record a mood, add/edit/search a journal entry, open its details, view dashboard and nested profile, fetch a quote, show API error/retry using browser offline mode, run tests and build. Check mobile width and keyboard navigation. Each member should explain their own changes and the common architecture.

## Limits and verification

Classroom demo only: localStorage accounts contain plaintext demo passwords; never use real credentials or sensitive journal data. Mood history retains the latest 10 entries as in the original. API needs internet. The development environment could not reach npm registry, so dependencies, full Jest suite, browser and production build were not verified here. API service success/empty/error checked with mocked fetch. No Git history fabricated or deployment performed.
