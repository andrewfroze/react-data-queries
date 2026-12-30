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
- **TODO:** Continue with the UI search and pagination behavior in Feature 3.
