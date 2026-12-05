# Alqudimi Technology Website

A full-stack personal technology portfolio built with React, Vite, TypeScript, Express, and Drizzle ORM. The application combines a responsive frontend with a Node.js server, shared schemas, optional database-backed content, authentication-related utilities, and email-oriented integrations.

## Features

The project provides a portfolio-style web interface, server-side routing, reusable UI components, shared type/schema definitions, and a storage layer that can work with database or in-memory implementations. The repository also contains configuration for Tailwind CSS, Vite, TypeScript, and Drizzle.

## Requirements

Node.js 18 or newer and npm are recommended. If database-backed features are enabled, configure the database connection expected by the server and Drizzle configuration before running database commands.

## Development

```bash
npm install
npm run dev
```

The development server is started by `server/index.ts`. Use the URL printed by Vite/Node in the terminal.

## Production build

```bash
npm run check
npm run build
npm start
```

## Database

```bash
npm run db:push
```

Review `drizzle.config.ts`, `server/db.ts`, `server/db-improved.ts`, and `shared/schema.ts` before applying schema changes to a real database. Keep credentials in environment variables and never commit `.env` files.

## First administrator setup

The application does not create a default administrator or expose a default password. On a fresh deployment, send a single request to `/api/init-admin` with operator-selected credentials, for example:

```bash
curl -X POST http://localhost:5000/api/init-admin \\
  -H 'Content-Type: application/json' \\
  -d '{"username":"site-owner","password":"use-a-unique-password","email":"owner@example.com"}'
```

Passwords must contain at least 12 characters. Once an administrator exists, the endpoint returns `409` and administrators must use `/api/admin/login`; do not place real credentials in shell history, documentation, or source control.

## Repository layout

| Path | Responsibility |
| --- | --- |
| `client/` | Frontend entry point and browser assets |
| `server/` | Express/Node server, routes, storage, and development integration |
| `shared/` | Shared schemas and types |
| `package.json` | Development, build, type-check, and database scripts |
| `.env.example` | Example environment configuration |

## License

The package metadata declares the MIT license. Verify the repository license file and deployment requirements before redistribution.
