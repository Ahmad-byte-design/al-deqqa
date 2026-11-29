# Al-Deqqa (علدقة)

**Al-Deqqa** is an online booking platform for traditional Levantine entertainment troupes. It lets customers browse and book **Shami Arada (العراضة الشامية)** groups, **Dabke (الدبكة)** troupes, and live **music bands** for weddings, celebrations, and other events.

🌐 Live site: [al-deqqa.vercel.app](https://al-deqqa.vercel.app)

## Overview

The project is a monorepo made up of the following parts:

| Folder | Description |
|---|---|
| [`website`](./website) | The public-facing website where customers discover troupes and request bookings. |
| [`dashboard`](./dashboard) | The admin dashboard (Arabic, RTL) for managing bookings, troupes, customers, payments, and viewing statistics. |
| [`docs/openapi`](./docs/openapi) | OpenAPI documentation describing the backend REST API used by the website and the dashboard. |

## Key Features

- Browse troupes by type (Arada, Dabke, music bands), city, and price
- Online booking requests with date, venue, and event details
- Admin dashboard for managing bookings, troupes, customers, and payments
- Full Arabic interface with right-to-left (RTL) support
- REST API with documented endpoints

## Tech Stack

- **Dashboard:** React, Vite, TypeScript, shadcn/ui, Tailwind CSS, TanStack Router / Query / Table
- **API:** REST, documented with OpenAPI
- **Hosting:** Vercel

## Getting Started

Each app is installed and run from its own folder:

```bash
cd dashboard   # or: cd website
npm install
npm run dev
```

Create a `.env` file in the app folder and set the API base URL:

```
VITE_API_URL=https://your-backend.com/api
```

To create a production build:

```bash
npm run build
npm run preview
```

## Deployment

Each app is deployed to Vercel as a separate project. Set the **Root Directory** to the app folder (`website` or `dashboard`) and add the required environment variables in the Vercel project settings.

## Acknowledgements

The dashboard is built on top of the open-source [shadcn-admin](https://github.com/satnaing/shadcn-admin) template (MIT License).