# Setup guide

English | [Español](setup.es.md) | [Back to the README](../README.md)

## 1. Environment variables

```bash
cp .env.example .env.local
```

| Variable | Needed for |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Authentication |
| `SUPABASE_SERVICE_ROLE_KEY` | Uploading logos. Server only; never expose it |
| `DATABASE_URL` | All queries. Use the transaction pooler (port 6543) |
| `DATABASE_URL_DIRECT` | `psql` and the `db:*` scripts (port 5432) |
| `NEXT_PUBLIC_APP_URL` | The address inside QR codes and notifications |
| `VAPID_*`, `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | Web Push. Optional: without the keys, nothing is sent |

Generate the Web Push keys with `pnpm dlx web-push generate-vapid-keys`.

## 2. Database

The SQL in [`supabase/migrations/`](../supabase/migrations/) is applied by hand. Paste each file into the Supabase SQL Editor, or run `psql "$DATABASE_URL_DIRECT" -f <file>`, in this order:

| File | What it does |
|---|---|
| `0000_base_tables.sql` | Creates the enum and the five original tables. Only an empty database needs it |
| `0001_rls_policies.sql` | Enables RLS and adds the policies for the shop owner |
| `0002_customer_rls.sql` | Lets a customer read their own record and card |
| `0003_storage_logos.sql` | Creates the public `logos` bucket |
| `0004_tenant_multipais.sql` | Adds country, time zone and language to `tenants` ([ADR-007](adr/ADR-007-multipais.md)) |
| `0005_push_subscriptions.sql` | Adds `push_subscriptions` with its policy, and the notification preferences in `customers` |

Run `0001` immediately after `0000`: the tables have no RLS until then. Every file can be run again without errors.

## 3. Supabase checklist

1. **Auth → Providers → Email:** enable it. Shops use it to sign up and log in.
2. **Auth → Providers → Phone:** enable it. Customers use it for one-time codes.
   - Development: add a test number with a fixed code under *Auth → Phone → Test OTP*. No message is sent.
   - Production: connect **Twilio** with the **WhatsApp** channel.
3. **Storage:** check that the `logos` bucket created by `0003` is public.

## 4. Changing the schema

> [!WARNING]
> Do not run `pnpm db:push` on a database that already has the policies. `schema.ts` does not declare them, so drizzle-kit treats them as leftovers: it drops all ten policies and disables RLS on every table. The script now prints the SQL and asks before applying it. If it was ever applied, run `0001` to `0005` again.

1. Edit [`schema.ts`](../src/lib/drizzle/schema.ts).
2. Write the change as the next numbered SQL file, with RLS and a policy for any new table.
3. Apply it as in step 2 above.

| Script | Notes |
|---|---|
| `pnpm db:studio` | Opens Drizzle Studio to browse the data |
| `pnpm db:generate` | Writes SQL from `schema.ts`. With no migration history in the repo, the first run writes the whole schema; use it as a reference |
| `pnpm db:migrate` | Not used: it needs drizzle-kit's migration history, which this repo does not keep |
| `pnpm db:push` | See the warning |

If the dashboard comes back empty in a new project, check that the `postgres` role is allowed to `set role authenticated` ([ADR-003](adr/ADR-003-rls.md)).
