# Al-Deqqa Administration Dashboard

The dashboard is the Arabic, right-to-left administration interface for the Al-Deqqa booking platform. It provides operational views for bookings, entertainment groups, customers, users, event types, payments, and dashboard statistics.

## Technology

- React and TypeScript
- Vite
- TanStack Router, Query, and Table
- Tailwind CSS, Radix UI, and shadcn/ui components
- Zustand for client-side state

## Requirements

- Node.js and npm
- Access to the platform API

## Getting started

From this directory, install the locked dependencies:

```bash
npm ci
```

Copy `.env.example` to `.env` and set `VITE_API_BASE_URL`. The default `/api/v1` value is intended for local development; Vite proxies `/api` requests to `http://localhost:3000`. For deployments, set an absolute URL for the backend API.

Start the development server:

```bash
npm run dev
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Type-check the project and create a production build. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |
| `npm test` | Run the Vitest browser tests in headless mode. |
| `npm run test:coverage` | Run the test suite with coverage reporting. |

See `package.json` for additional test and formatting scripts.

## API client

The shared Axios client attaches access tokens to requests and handles unauthorized responses by refreshing the session and retrying failed requests. API error responses are converted to user-facing Arabic messages. See the [API client notes](./src/lib/api/README.md) for details.

## API contract

The dashboard API contract is available at [`docs/api-contract.yaml`](./docs/api-contract.yaml).

## Credits

This dashboard includes components based on [shadcn-admin](https://github.com/satnaing/shadcn-admin), an open-source project distributed under the MIT License. Some UI components have been adapted for this project, including right-to-left layout support.
