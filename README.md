# Kyle Sepulveda — portfolio

React 19 / Vite 7 portfolio with CSS Modules and curated project galleries.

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

## Project galleries

Featured work comes first in src/data/projects.js. Each screenshot pairs a WebP file in public/projects with a caption. The older projects appear in a disclosure below the galleries. Only add links that visitors can open publicly.

BisaQuest and MotoLakbay were captured from local frontends. TechnoServe uses its landing template and static assets. Testigo uses the mock workspace and planning screenshots from its website.
Gymora screenshots show the public website and its interactive attendance demo. Sukli POS screenshots show the public checkout preview and the app welcome screen.

## QA Lab and case studies

The ordered studies in src/data/studies.js reference project IDs. Each study uses a query URL such as /?case=testigo so links open on static hosts. The lab displays a recorded comparison from Testigo d8cf34e. No live services are contacted by the lab.

For reproduction, run npm run build and npm run test:mock in a local Testigo checkout with Chromium installed. With npm run dev running in Testigo, import public/lab/booking.postman_collection.json, then run k6 run public/lab/quote.k6.js from this repository. Only use the included local mock targets. The stored k6 numbers describe one local run.
