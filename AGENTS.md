AGENTS

Build/lint/test

- Install: npm ci
- Dev server: npm run dev
- Build: npm run build; Start: npm run start
- Lint: npm run lint (ESLint flat config: next/core-web-vitals + next/typescript)
- Format: npm run fmt (Prettier 3). No comments should be added by agents unless asked.
- Tests: No test framework configured. If adding tests, prefer Vitest + React Testing Library; expose scripts: "test", "test:watch", and support -t for a single test.

Code style

- Language: TypeScript (strict). Prefer explicit types at module boundaries; infer locally.
- Modules: ES modules. Absolute imports from app/, components/, hooks/, lib/, stores/ if tsconfig paths are added; otherwise use relative paths.
- React/Next: App Router. Use Server Components by default; mark Client Components with "use client" at top. Use async server functions for data; colocate route handlers under app/.
- State: Use zustand for client state, @tanstack/react-query for async client fetching; avoid global singletons.
- Styling: Tailwind CSS. Prefer utility classes; keep className ordering consistent; use clsx and tailwind-merge already present.
- UI: Reuse components in components/ui and dashboard; follow existing props patterns; keep components pure and small.
- Naming: kebab-case files; PascalCase React components; camelCase variables/functions; UPPER_SNAKE_CASE env keys.
- Errors: Never swallow errors. On server, throw or return NextResponse with appropriate status; on client, show toasts via components/ui/sonner and boundary components.
- API calls: Centralize via lib/api.ts; avoid duplicating fetch logic; do not log secrets.
- Formatting: Prettier default width/semicolons; import order: external, then internal, then relative; group and keep unused imports removed.
- Commits/PRs: Small, focused changes. Run lint and build before opening PRs.

Assistant notes

- No Cursor/Copilot rules found. If added later (.cursor/rules or .github/copilot-instructions.md), mirror them here.
- If you add tests, also document how to run a single test (e.g., npm test -- -t "name").
