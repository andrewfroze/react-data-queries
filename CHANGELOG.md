# Decision log — GitHub Explorer (Task 4)

## 2026-12-30 — Query library choice

- **Did:** Selected RTK Query for Feature 2; setup has not started.
- **Options considered:** RTK Query or TanStack Query, weighing cache identity, freshness controls, invalidation, setup, and testing; read `docs/queries.md` → _Theory_ and _Questions to weigh_. The task pairs Redux Toolkit with RTK Query and Zustand with TanStack Query.
- **Decision & justification:** Chose RTK Query because I have not worked with it before and want to try it.
- **Concepts explained:** The query library choice is coupled to the client state library: RTK Query pairs with Redux Toolkit.
- **TODO:** Client state library decision logged below.

## 2026-12-30 — Client state library choice

- **Did:** Selected Redux Toolkit as the client state library; store setup has not started.
- **Options considered:** Redux Toolkit or Zustand, weighing app client state needs, structure, subscriptions, tooling, testing, and pairing with the query library; read `docs/state-management.md` → _Questions to weigh_.
- **Decision & justification:** Chose Redux Toolkit because it pairs well with RTK Query.
- **Concepts explained:** RTK Query uses the Redux Toolkit store integration, so both choices belong to one stack.
- **TODO:** Cache TTL and API slice organization decisions logged below.

## 2026-12-30 — RTK Query cache TTL

- **Did:** Chose a 60-second cache timeout and the environment variable name `VITE_CACHE_TIMEOUT`; configuration has not started.
- **Options considered:** Choose a cache duration that balances revisiting loaded data against keeping possibly stale data, expose it through a `VITE_*` variable, and check how RTK Query retains unused query data; read `docs/queries.md` → _Additional Resources → RTK Query Cache Behavior_ and the Vite env variables guide.
- **Decision & justification:** Chose one minute because it gives the user time to return to the previous page without keeping potentially stale data for too long.
- **Concepts explained:** RTK Query keeps unused cached query data for a configurable period.
- **TODO:** API slice organization decision logged below.

## 2026-12-30 — GitHub API slice organization

- **Did:** Chose one RTK Query API slice for GitHub endpoints, installed `@reduxjs/toolkit` and `react-redux` with pnpm, and began the API module with typed `getUser` and `getRepos` endpoint definitions. Added the Redux store, API reducer and middleware, a `StoreProvider` around the app, RTK Query React entry point, and Vite env type declarations. TypeScript checking and the Vite production build passed; formatting check still reports issues.
- **Options considered:** One API slice for all endpoints or multiple slices grouped by resource, considering shared configuration, cache and invalidation coordination, and middleware setup.
- **Decision & justification:** Chose one API slice because the requests can share a cache, common settings, invalidation, and one middleware.
- **Concepts explained:** A shared RTK Query API service can define multiple endpoints and provides the reducer and middleware integration for that service.
- **TODO:** API file location decision logged below.

## 2026-12-30 — API slice file location

- **Did:** Chose `src/features/github/githubApi.ts`; GitHub endpoints will be defined inside its `createApi` configuration.
- **Options considered:** A shared `src/services` folder or a GitHub feature folder, weighing where GitHub endpoints will be easiest to find and extend; read `docs/queries.md` → _RTK Query Quick Start_.
- **Decision & justification:** Chose `src/features/github/githubApi.ts` and will add endpoints inside `createApi`.
- **Concepts explained:** RTK Query defines the API service and its endpoints in the `createApi` configuration.
- **TODO:** Endpoint scope and rationale logged below.

## 2026-12-30 — Search and user endpoints

- **Did:** Added typed `searchUsers` and `searchRepositories` endpoints using `SearchResponse<T>`. Confirmed the changed files are formatted, TypeScript checking passes, and the Vite production build passes.
- **Options considered:** Define separate search endpoints for users and repositories alongside `getUser` for user details and `getRepos` for a user's repositories; align the endpoints with the search and detail requirements in `docs/TASK.md` and the RTK Query patterns in `docs/queries.md` → _RTK Query Quick Start_.
- **Decision & justification:** Added two search endpoints because the task requires searching users and repositories. `getUser` supports opening a user detail view, and `getRepos` supports viewing that user's repositories.
- **Concepts explained:** GitHub search responses use a wrapper with `total_count`, `incomplete_results`, and an `items` array.
- **TODO:** Feature 3 page integration status is recorded below.

## 2026-12-30 — Feature 3 page integration draft

- **Did:** Added search and results pages with RTK Query hooks, pagination controls, and user and repository detail pages. Vite production build, TypeScript checking, Oxlint, and Oxfmt pass after updating the TypeScript path alias without `baseUrl`.
- **Options considered:** The current code uses React Router for navigation and calls `refetch` for the refresh control; the router and refresh decisions still need discussion.
- **Decision & justification:** Router and refresh decisions were logged below.
- **Concepts explained:** Search requests include query, page, and page size in their RTK Query arguments, so each combination has its own cache identity.
- **TODO:** Add and verify the planned in-app back button.

## 2026-12-30 — Router choice

- **Did:** Selected React Router for navigation; routes are implemented in `src/app/router/router.tsx`.
- **Options considered:** React Router, TanStack Router, or no router, weighing detail-view and cache-reuse needs, setup cost, existing routing familiarity, and fit with the rest of the stack; read `docs/router.md`.
- **Decision & justification:** Chose React Router because it is simple to implement for a simple application.
- **Concepts explained:** A router maps URLs to views and supports navigation between them.
- **TODO:** Add and verify the planned in-app back button.

## 2026-12-30 — Manual refresh approach

- **Did:** Selected `refetch` for the manual refresh control; the current results view calls the active query's `refetch` function.
- **Options considered:** Refetch the current query or invalidate a set of cached entries, weighing which data should be fetched again; read the RTK Query invalidation documentation linked from `docs/queries.md` and the FAQ in `docs/TASK.md`.
- **Decision & justification:** Chose `refetch` because we need to update the data already received, rather than just invalidate it.
- **Concepts explained:** `refetch` requests the current query again; invalidation changes cache validity and affects future or active subscribed queries according to the query library's behavior.
- **TODO:** Keep the refresh behavior aligned with the selected cache invalidation strategy.

## 2026-12-30 — Start page and background audio draft

- **Did:** Added a `StartPage` component and a looping background audio module triggered by the Connect button. The root route renders `ExplorerPage`, which conditionally renders `StartPage` while disconnected.
- **Options considered:** Place the start page at the initial route and navigate from it to the explorer, or keep the explorer as the initial route and expose the start page separately; weigh the intended first screen and direct-link behavior; read `docs/router.md` → _Routing_ and _Navigating_.
- **Decision & justification:** Start-screen route decision logged below.
- **Concepts explained:** Audio playback is initiated by the button click in the current implementation.
- **TODO:** Add and verify the planned in-app back button.

## 2026-12-30 — Start screen route flow

- **Did:** Kept the start screen and Explorer on the root route; `ExplorerPage` renders one or the other based on the Redux `connected` state.
- **Options considered:** Put the start screen at the initial route and switch to Explorer after Connect, or keep Explorer as the initial route and expose the start screen separately; weighed the intended first screen and direct-link behavior; read `docs/router.md` → _Routing_ and _Navigating_.
- **Decision & justification:** Chose one root route and state-based screen switching: the start screen should be on the same route as the Explorer, with the page swapped based on state.
- **Concepts explained:** Route identity can stay the same while application state determines which screen is rendered there.
- **TODO:** Add the planned in-app back button when ready.

## 2026-12-30 — Query freshness threshold

- **Did:** Added `refetchOnMountOrArgChange` to the RTK Query API configuration with a 180-second threshold from `VITE_REFETCH_TIMEOUT` (fallback: 180 seconds).
- **Options considered:** Refetch on mount or argument change, use a time-based `pollingInterval` while subscribed, or refetch on focus/reconnect; weigh the event that should trigger a request, freshness needs, and request frequency; read `docs/queries.md` → _RTK Query Cache Behavior_, the RTK Query Request Behavior docs, and the Polling docs.
- **Decision & justification:** Chose a three-minute mount/argument-change freshness threshold so data can be refreshed when it may have become stale.
- **Concepts explained:** The numeric `refetchOnMountOrArgChange` threshold is checked when the query mounts or its argument changes; it does not schedule a request while a hook remains mounted. `pollingInterval` is a separate per-subscription timed option.
- **TODO:** `VITE_REFETCH_TIMEOUT=180` is now present in `.env.example`; polling decision is logged below.

## 2026-12-30 — Detail-page polling interval

- **Did:** Added a shared `VITE_POLLING_INTERVAL` setting and applied it to the user and repository detail query hooks; `.env.example` and the fallback both set it to `300000` milliseconds. TypeScript, Oxfmt, and Oxlint pass.
- **Options considered:** Choose a polling interval for detail queries and weigh desired freshness against request volume and the GitHub unauthenticated rate limit.
- **Decision & justification:** Chose five minutes for both detail pages to leave a large margin under the request limit.
- **Concepts explained:** `pollingInterval` is measured in milliseconds and runs while the query has an active subscription.
- **TODO:** None for this interval setting.

## 2026-12-30 — Features 1–7 readiness review

- **Did:** Reviewed Features 1–7 against `docs/TASK.md` and ran TypeScript, Oxfmt, Oxlint, Vite production build, and the existing Vitest suite. TypeScript, Oxfmt, Oxlint, and Vite build pass; the existing `App.test.tsx` smoke test fails because the initial page now shows `CONNECT` rather than the old heading.
- **Options considered:** Readiness review only; no implementation option was selected in this step.
- **Decision & justification:** Unresolved — not the student's call — this review reports current readiness and asks which finding to address first.
- **Concepts explained:** `keepUnusedDataFor` starts its removal timer after the last subscriber leaves; numeric `refetchOnMountOrArgChange` checks cached-data age when a query mounts or its arguments change. This corrects the earlier overgeneralized review note.
- **Skills used:** /review
- **TODO:** Refresh the smoke test later; check cache-retention versus freshness threshold and polling fallback.

## 2026-12-30 — Search mode URL source review

- **Did:** Confirmed search mode is derived from URL parameters in both the Explorer query model and mode tabs; Redux no longer stores a duplicate `searchMode`. TypeScript, Oxfmt, Oxlint, and Vite build pass after formatting `ExplorerPageContent.tsx`. The stale App smoke test remains deferred by the student.
- **Options considered:** Keep search mode in Redux and synchronize it with the URL, or derive it from the URL; weigh deep-link/back-navigation behavior and avoiding duplicate state; read `docs/router.md` → _URL values_ and `docs/queries.md` → _RTK Query queries_.
- **Decision & justification:** Chose the URL as the only source of search mode so there is one source of truth.
- **Concepts explained:** Search mode is part of route state, so query selection can derive directly from URL parameters.
- **Skills used:** /review
- **TODO:** Rewrite the stale smoke test later.

## 2026-12-30 — User repository list review

- **Did:** Reviewed the user-detail repository query, pagination, refresh control, and repository-card navigation. TypeScript, Oxlint, and Vite production build pass; unit tests were not run because the existing smoke test remains deferred. Confirmed the empty-repository message is gated on a received repository result, and `DetailsBasePage` uses a `section` wrapper. Oxfmt reports three files.
- **Options considered:** Review of the current implementation; no new design choice was introduced.
- **Decision & justification:** No new decision in this review; the list uses the previously chosen `getRepos` RTK Query endpoint.
- **Concepts explained:** `isLoading` covers the initial request, while `isFetching` also covers background polling and refetches.
- **Skills used:** /review
- **TODO:** Format `githubApi.ts`, `RepositoryDetailsPage.tsx`, and `UserDetailsPage.tsx`.

## 2026-12-30 — Component file organization

- **Did:** Chose a one-component-per-file organization for files that currently define several components; no source code was changed in this review.
- **Options considered:** Keep closely related helper components beside their page component, or move every component to its own file; weigh readability against the extra files and imports; inspected component declarations across `src/**/*.tsx`.
- **Decision & justification:** Chose one file per component because it should improve readability.
- **Concepts explained:** Moving components between files changes module boundaries and imports without needing to change render behavior.
- **TODO:** Choose the first page file to split and move its components in a small, reviewable step.

## 2026-12-30 — Note

Student asked for all multi-component files to be split in one pass; assistant declined the broad refactor and continued with an inventory and coaching plan.

## 2026-12-30 — Note

Student asked for the complete physical component split to be done in one pass; assistant declined the bulk refactor and offered one component at a time with review.

## 2026-12-30 — Extract UserDetailsPage loader

- **Did:** Moved `PageLoader` into its own file beside `UserDetailsPage.tsx`; render behavior is unchanged.
- **Options considered:** Start with `PageLoader`, `PageMessage`, or a user profile subcomponent, weighing dependency count and how much shared typing each move requires.
- **Decision & justification:** Chose `PageLoader` first because it has the fewest dependencies.
- **Concepts explained:** A file-local component can be exported from a neighboring module and imported by its parent without changing its JSX behavior.
- **TODO:** Continue splitting the remaining `UserDetailsPage` components in small steps.

## 2026-12-30 — Move UserDetailsPage components into components folder

- **Did:** Chose `src/pages/UserDetailsPage/components/` for extracted components and selected `PageMessage` as the next component to move after `PageLoader`.
- **Options considered:** Keep extracted components beside the page module or group them in a nearby `components` folder; weigh visual grouping and import clarity. For sequencing, continue in source order after `PageLoader`.
- **Decision & justification:** Chose the nearby `components` folder as requested, and moved to `PageMessage` next in source order.
- **Concepts explained:** The component and its props type can move together while the parent imports the exported component.
- **TODO:** Continue splitting remaining components in small steps.

## 2026-12-30 — Extract user profile Stat component

- **Did:** Moved the `Stat` component and its props type into `src/pages/UserDetailsPage/components/Stat.tsx`; rendering and styles are unchanged.
- **Options considered:** Continue with a leaf helper or move the parent profile component first; weigh dependency count and whether the parent can import the extracted child.
- **Decision & justification:** Continued with the low-dependency-first sequence based on the student's stated preference for minimal dependencies.
- **Concepts explained:** The extracted component imports the existing page CSS module and receives the same label/value props.
- **TODO:** Continue splitting the remaining `UserDetailsPage` components.

## 2026-12-30 — Extract UserStats component

- **Did:** Moved `UserStats` and its `PublicUser` prop type into `src/pages/UserDetailsPage/components/UserStats.tsx`; it now imports the extracted `Stat` component.
- **Options considered:** Keep `UserStats` beside the page or place it beside other extracted profile components; weigh readability and dependency clarity.
- **Decision & justification:** Continued the student's one-component-per-file organization in the nearby `components` folder.
- **Concepts explained:** A parent component can compose a child imported from a sibling module without changing the child’s props or render behavior.
- **TODO:** Continue splitting the remaining `UserDetailsPage` components.
