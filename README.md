# Al-Deqqa (علدقة)

Al-Deqqa is a booking platform for traditional Levantine entertainment. Customers can discover Shami Arada (العراضة الشامية), Dabke (الدبكة), and music groups, then arrange entertainment for weddings, celebrations, and other events.

**Live website:** [al-deqqa.vercel.app](https://al-deqqa.vercel.app)

## Repository structure

| Path | Description |
| --- | --- |
| [`website`](./website) | Customer-facing website for discovering groups, creating bookings, and managing reservations. |
| [`dashboard`](./dashboard) | Arabic, right-to-left administration dashboard for managing platform activity. |
| [`docs/openapi`](./docs/openapi) | OpenAPI specification for the platform API. |
| [`dashboard/docs/api-contract.yaml`](./dashboard/docs/api-contract.yaml) | API contract used by the dashboard. |

The website and dashboard are separate frontend applications. Each has its own dependencies, environment configuration, development server, and production build.

## Technology

- **Frontend:** React, TypeScript, and Vite
- **Website:** React Router, TanStack Query, i18next, and Tailwind CSS
- **Dashboard:** TanStack Router, TanStack Query, TanStack Table, and Tailwind CSS
- **API:** REST, documented with OpenAPI
- **Deployment:** Vercel

## Requirements

- Node.js and npm
- Access to the backend API for application data and authentication

## Getting started

Choose an application and run these commands from its directory:

```bash
cd website
npm ci
```

Or:

```bash
cd dashboard
npm ci
```

Copy that application's `.env.example` to `.env`, then configure `VITE_API_BASE_URL`. The example value `/api/v1` uses the Vite development proxy, which forwards API requests to `http://localhost:3000`. For a deployed build, set the variable to the backend's absolute API URL.

Start the development server from the application directory:

```bash
npm run dev
```

## Build and verification

Run commands from either `website` or `dashboard`:

```bash
npm run build
npm run lint
npm test
```

The available scripts vary slightly by application. See its `package.json` for additional type-checking, coverage, browser, and preview commands. To serve a production build locally, run `npm run preview` after building.

## Deployment

Deploy the website and dashboard as separate Vercel projects. Set each project's root directory to `website` or `dashboard`, and configure `VITE_API_BASE_URL` in the project settings for the intended API environment.

## Acknowledgements

The dashboard is based on the open-source [shadcn-admin](https://github.com/satnaing/shadcn-admin) project, distributed under the MIT License.
