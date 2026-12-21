# Md Abid Hasan — Portfolio

A single full-stack Next.js App Router application for Md Abid Hasan’s portfolio. The frontend, reusable UI components, Route Handlers, Prisma database access, and server-side contact logic live in this one project and deploy as one application.

## Technology stack

- Next.js App Router, React, and TypeScript
- Tailwind CSS 4 and Lucide React
- MongoDB with Prisma ORM 6
- Zod validation and Nodemailer SMTP notifications
- Vitest for contact API handler tests

## Installation and development

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Set the environment values in `.env` before submitting contact messages. On Windows PowerShell, create it from the committed template with:

```powershell
Copy-Item .env.example .env
```

Then fill in the values described below. `DATABASE_URL` comes from your MongoDB Atlas cluster connection string; `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASSWORD` come from your SMTP provider; `CONTACT_RECEIVER_EMAIL` is the inbox where messages should arrive; and `NEXT_PUBLIC_SITE_URL` is the confirmed public site URL you configure in Vercel. Keep actual credentials only in ignored `.env` locally and Vercel environment settings. `npm install` and `npm run build` generate Prisma Client from `prisma/schema.prisma`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | MongoDB connection string, including the database name |
| `SMTP_HOST` | SMTP server host |
| `SMTP_PORT` | SMTP port; port 465 uses TLS, other ports use SMTP STARTTLS behavior |
| `SMTP_USER` | SMTP username and sender address |
| `SMTP_PASSWORD` | SMTP password or provider app password |
| `CONTACT_RECEIVER_EMAIL` | Inbox that receives portfolio messages |

Copy `.env.example` to `.env.local` and replace each placeholder. Keep credentials in local environment files or deployment secret settings. Never add them to `NEXT_PUBLIC_*` variables or commit them.

## MongoDB Atlas and Prisma

1. Create a MongoDB Atlas cluster and database user with access only to the portfolio database.
2. Allow the application host in Atlas network access settings.
3. Copy the cluster connection string into `DATABASE_URL`, replace credentials, and include the database name after the host. URL-encode special characters in the database username/password.
4. MongoDB Atlas clusters are replica sets, which is needed for Prisma operations that use transactions.
5. Generate the Prisma Client with `npm run db:generate`.
6. Review `prisma/schema.prisma`, the selected database, and the effect of applying the schema before running `npm run db:push` manually.

This project does not run `prisma db push` automatically. Prisma’s MongoDB connector uses `db push` rather than SQL migrations. The command can create or adjust collections and indexes; inspect the target database and take a backup before applying schema changes. No database commands have been run by this project setup.

## SMTP setup

Configure an SMTP provider and set all four `SMTP_*` / `CONTACT_RECEIVER_EMAIL` variables. Use the provider’s recommended host, port, TLS mode, and app password. The application saves a contact before attempting email. If SMTP is unavailable or misconfigured, the record remains saved and the API returns `202` with `notificationSent: false`.

## Contact API

### `POST /api/contact`

Send JSON with all fields:

```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "subject": "Project enquiry",
  "message": "I would like to discuss a website project."
}
```

Limits: name 2–80 characters, email up to 254 characters and valid format, subject 3–120 characters, message 10–3000 characters. The request body limit is 8 KiB. Unknown fields are rejected.

Success after database save and email delivery returns `201`:

```json
{ "ok": true, "data": { "saved": true, "notificationSent": true } }
```

When the record is saved but SMTP delivery fails, the API returns `202` with `saved: true`, `notificationSent: false`, and a safe message. Validation errors return `400` with field messages. Other responses include `413` for an oversized body, `415` for non-JSON input, `429` for rate limiting, and `503` when saving fails. Responses are not cached.

## Rate limiting and deployment security

The endpoint applies a process-local limit of five requests per 15 minutes per hashed client address, plus an entry cap to limit memory use. This is a basic safeguard only: counters reset on restart and are not shared across serverless instances. Before a multi-instance or public production deployment, configure a shared rate limiter (for example, the hosting provider’s edge/WAF rate limiting or a managed KV-backed limiter) and ensure forwarded client IP headers are supplied only by trusted proxies. The project does not claim production-grade abuse prevention until that shared control is configured.

The API validates all input server-side, limits streamed request bytes, returns generic database errors, logs notification failures using only the saved message ID, and keeps credentials server-only. SMTP, MongoDB, and deployment access have not been verified without your credentials.

## Commands

```bash
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
npm run db:generate
npm run db:push
```

`db:push` is intentionally a manual command. Review its target and schema impact before using it.

## Deployment preparation

- Configure all six environment variables in the deployment platform’s secret manager.
- Ensure MongoDB Atlas network access permits the deployment and the user is scoped to the intended database.
- Configure a shared rate limit at the edge or through managed storage for multi-instance deployment.
- Confirm SMTP delivery and receiver settings with a test message.
- Review the schema and manually apply `prisma db push` to the intended database if appropriate.
- Run typecheck, lint, test, and build in CI before deployment.
"# my-portfolio" 
