# Al-Deqqa Website

The Al-Deqqa website is the customer-facing application for discovering traditional Levantine entertainment groups and arranging event bookings. It supports Arabic and English content, with Arabic as the default locale.

## Features

- Browse entertainment groups and packages
- Review group details, availability, and customer reviews
- Create and manage bookings and reservations
- Access account, favorites, and payment flows
- Use the interface in Arabic or English

## Technology

- React and TypeScript
- Vite
- React Router and TanStack Query
- i18next for localization
- Tailwind CSS
- Vitest and Playwright for testing

## Requirements

- Node.js and npm
- Access to the platform API

## Getting started

From this directory, install the locked dependencies:

```bash
npm ci
```

Copy `.env.example` to `.env`. The local configuration uses `/api/v1`; Vite proxies API requests to `http://localhost:3000`. For a deployed build, set `VITE_API_BASE_URL` to the backend API's absolute URL.

The environment file also supports:

| Variable | Purpose | Default |
| --- | --- | --- |
| `VITE_API_BASE_URL` | API base URL or root-relative path | Required |
| `VITE_APP_NAME` | Application name | `Al-Daqqa` |
| `VITE_APP_ENV` | Application environment (`development`, `test`, `staging`, or `production`) | `development` |
| `VITE_DEFAULT_LOCALE` | Default locale (`ar` or `en`) | `ar` |

Only frontend-safe values belong in `VITE_` variables. Do not put private API keys, payment credentials, or other secrets in the website environment.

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
| `npm run typecheck` | Run the TypeScript project checks. |
| `npm test` | Run the Vitest test suite. |
| `npm run test:e2e` | Run the Playwright end-to-end tests. |

Coverage and watch-mode scripts are also available in `package.json`.

## Deployment

The website can be deployed independently from the dashboard. When configuring a hosting project, use this directory as its root and set `VITE_API_BASE_URL` to the API endpoint for the target environment.
