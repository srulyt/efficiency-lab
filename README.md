# The Agentic Efficiency Challenge

**FlowDesk** is a local project and task workspace for small engineering teams.
The application works; its agentic development environment has accumulated debt.
Your challenge is to improve that environment and deliver a new feature with less
AI consumption and elapsed time.

All company history, engineering records, incidents, personas and reviews in this
repository are **synthetic workshop material**, not claims about real people,
customers or production events.

## Run locally

Install **Node.js 24.x** (including npm), then run:

```text
npm ci
npm run dev
```

Open the Vite URL printed in the terminal (normally http://localhost:5173).
The API listens on http://127.0.0.1:3001. No accounts, network services or API keys
are needed after dependencies are installed. Stop development with Ctrl+C.

For the production build:

```text
npm run build
npm start
```

Open http://127.0.0.1:3001. Express serves both the API and built frontend.

## Data and ordinary checks

The first server start creates and seeds `data/flowdesk.sqlite`. The seed has
five projects, forty tasks and six owners, with predictable `project-001` and
`task-001` identifiers. This is disposable fictional data.

```text
npm run db:reset -- --force
npm test
npm run typecheck
```

Stop the server before resetting. Reset destroys the configured local database;
never point it at data you want to keep. Tests use independent databases.

Configuration is through environment variables, set using your operating
system's normal environment mechanism:

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `3001` | API and production frontend port |
| `HOST` | `127.0.0.1` | Local listening interface |
| `DB_PATH` | `data/flowdesk.sqlite` | SQLite file; parent created automatically |
| `FLOWDESK_NOW` | Real current time | ISO timestamp override for reproducible checks |

Development Vite proxies `/api` to port 3001. If changing the development API port,
also adjust `vite.config.ts`. Production needs no separate web server.

## Workshop

Begin at [challenge/START_HERE.md](challenge/START_HERE.md).
The authoritative request is [Bulk Task Status Management](challenge/FEATURE_SPEC.md).
The starter deliberately does **not** implement that feature.

Application source lives in `src/frontend`, `src/backend` and `src/shared`.
Ordinary tests live in `tests`. Agent configuration and historical documentation
are removable: the runtime does not depend on them. The independent instructor
evaluator and reference control are deliberately **not distributed here**.