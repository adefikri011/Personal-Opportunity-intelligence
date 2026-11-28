# ORVANTA

ORVANTA is a personal workspace for discovering and managing opportunities.

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and set both Neon connection URLs plus
   `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL`. Keep `.env.local` private.
3. Review the generated Drizzle migrations. When ready, apply them to the
   intended Neon branch with `npm run db:migrate`.
4. Create the initial owner after the auth migration is applied:

   ```bash
   npm run auth:bootstrap
   ```

   This is a local interactive command, not a public sign-up route. It refuses
   to run if an account already exists, serializes concurrent attempts with a
   PostgreSQL advisory lock, and does not echo the password.

5. Start the development server with `npm run dev`, then open
   [http://localhost:3000/login](http://localhost:3000/login).

Public account registration is disabled. Authentication requires the generated
auth tables and database-backed rate-limit table to be migrated first.
