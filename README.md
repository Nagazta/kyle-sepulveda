# Kyle Sepulveda — portfolio

React 19 / Vite 7 portfolio with CSS Modules and a public GitHub project timeline.

## Development

Use Node.js 22.12+ (or Node 24).

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
```

The design and assets are retained. Public contact details are in `src/data/profile.js`; skills, projects and education/community experience are in `src/data`. The local rule-based assistant reads that information; it does not call an AI service.

## GitHub privacy and timeline

No GitHub credential is required or accepted by the browser. Remove any legacy `VITE_GITHUB_TOKEN` from hosting settings and revoke/rotate it if it was included in a published build. The timeline reads only public non-fork owned repositories (up to 300). Commit dots/counts are samples of up to 100 recent commits for the 12 most recently pushed repositories, not a complete contribution history. The primary language and repository dates are available for the remainder. Cached data stays in the visitor's browser for an hour; stale public data is usable on network failure. Deployment status is inferred from a listed demo/homepage or GitHub Pages metadata; it is not an uptime check.

## Verification

`npm test` runs dependency-free Node tests for assistant responses, safe URLs, public timeline requests, cache and error handling. Before merging, run lint/build and manually verify desktop/mobile hero, navigation, gallery, project dialogs, keyboard focus, timeline and chat. No résumé, credentials or employment details were added without confirmation.
