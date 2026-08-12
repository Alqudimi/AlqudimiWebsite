# Project documentation

## System overview

AlqudimiWebsite is a TypeScript full-stack application. The browser client is built with React and Vite; the server is started from `server/index.ts`; shared schemas live under `shared/`; and the persistence layer is implemented in the `server/` storage and database modules.

## Development workflow

Run `npm install` once, then use `npm run dev` for local development. Use `npm run check` for TypeScript validation. Build with `npm run build` and start the generated server with `npm start`.

## Data and configuration

`shared/schema.ts` is the source of truth for shared data definitions. `drizzle.config.ts` and the files under `server/` describe database access. Keep database URLs, session secrets, email credentials, and third-party keys in environment variables.

## Operational checklist

Before deployment, confirm database migrations, session and authentication settings, CORS policy, email configuration, static asset serving, logging, and HTTPS termination. Do not use development storage or default secrets for a public deployment.
