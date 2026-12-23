# Sellio

English | [Español](README.es.md)

A multi-tenant SaaS that replaces paper stamp cards for cafés, barbershops and other small shops: the customer scans a QR code and keeps the card in the browser, with no app to install.
Each shop's data is isolated inside PostgreSQL with row-level security, so a query that forgets its tenant filter still returns only that shop's rows.

![Sellio landing page, with an illustrated phone showing a stamp card at 7 of 10](docs/images/landing-hero.png)

*The landing page running locally. The phone is an illustration drawn in the page, not a customer's card. The crop leaves out the statistics below it, which are placeholder copy.*

**Status:** the MVP is on `main`. There is no public demo; running it needs your own Supabase project.

## What it does

**For the shop**

- Sign up with email and password, upload a logo, and choose how many stamps (3 to 30) earn which reward.
- Get a QR code to download as SVG, or a printable poster.
- Add a stamp, undo it within five minutes, and confirm a redemption when the reward is handed over.
- Search, sort, filter, edit, delete and export customers to CSV.
- See stamps per day for the last week, returning customers and redemption rate, in the shop's own time zone.

**For the customer**

- Scan the QR code, confirm a phone number with a WhatsApp code, and see the card. The session persists, so later visits skip the code.
- Opt in to browser notifications for new stamps, for a completed card, or both.
- Use the card in Spanish, English or Portuguese.

## How a stamp works

The QR code identifies the shop, not the visit. Scanning it opens the customer's card, but only the shop can add a stamp, from its own dashboard.

```mermaid
sequenceDiagram
    actor C as Customer
    actor S as Shop
    participant A as Sellio (Next.js)
    participant D as PostgreSQL (RLS)
    C->>A: Scans the QR, opens /c/shop-slug
    A->>C: One-time code over WhatsApp
    C->>A: Code
    A->>D: Link the verified phone to a customer and card
    S->>A: "+1 stamp" on the dashboard
    A->>D: Run as the shop: cooldown, limit, update, audit event
    D-->>A: Commit
    A-->>C: Web Push: new stamp, or reward ready
```

A full card does not reset itself. It stays "ready" until the shop confirms that it handed over the reward ([ADR-005](docs/adr/ADR-005-manual-redeem.md)). The rules are pure functions in [`loyalty.ts`](src/lib/loyalty.ts); the transactions around them are in [`clientes/actions.ts`](src/app/%28dashboard%29/dashboard/clientes/actions.ts).

## Engineering notes

### Tenant isolation that actually applies

Drizzle connects as `postgres`, which owns the tables and therefore bypasses row-level security. Adding policies alone would have protected nothing. [`withAuth()`](src/lib/drizzle/db.ts) opens a transaction, sets the user's id, and drops to the restricted role before running any query:

```ts
await tx.execute(sql`select set_config('request.jwt.claims', ${claims}, true)`)
await tx.execute(sql`set local role authenticated`)
return fn(tx)
```

Both settings last only for that transaction, which makes them safe with Supabase's transaction pooler. The policies are in [`0001`](supabase/migrations/0001_rls_policies.sql) (shop owner) and [`0002`](supabase/migrations/0002_customer_rls.sql) (a customer can read their own card and nothing else). The reasoning is in [ADR-003](docs/adr/ADR-003-rls.md).

Some paths deliberately keep the privileged connection: shop sign-up, the public shop page, linking a phone after its code is verified, saving push subscriptions, and sending notifications. RLS does not protect those, so each one limits its queries in code.

### Several countries in one deployment

Country, time zone and language are columns on each shop ([ADR-007](docs/adr/ADR-007-multipais.md)). They decide how a local phone number becomes E.164 (through `libphonenumber-js`), where a day starts in the analytics, which privacy notice appears, and the language of push messages. The [country list](src/lib/countries/countries.ts) has 194 entries.

The interface language is a cookie, not a URL prefix, so QR codes that are already printed keep working ([ADR-006](docs/adr/ADR-006-i18n.md)).

### Notifications behind an interface

A stamp calls [`notifyCustomer()`](src/lib/notifications/index.ts), which checks the customer's preferences and sends to every registered channel. Web Push is the only channel today. It runs after the transaction commits, so a failed notification cannot undo a stamp.

### Decision records

The decision records are written in Spanish.

| Record | Decision |
|---|---|
| [001](docs/adr/ADR-001-auth.md) | Supabase Auth instead of Clerk |
| [002](docs/adr/ADR-002-orm.md) | Drizzle instead of Prisma |
| [003](docs/adr/ADR-003-rls.md) | Enforce RLS from Drizzle with `withAuth` |
| [004](docs/adr/ADR-004-customer-otp.md) | WhatsApp one-time codes for customers |
| [005](docs/adr/ADR-005-manual-redeem.md) | Manual redemption, cooldown and undo |
| [006](docs/adr/ADR-006-i18n.md) | Language in a cookie |
| [007](docs/adr/ADR-007-multipais.md) | Country, time zone and language per shop |
| [009](docs/adr/ADR-009-customer-card-delivery.md) | Ways to deliver the card; Web Push first |

## Run it

You need Node.js 22+, pnpm 11+ and a [Supabase](https://supabase.com) project.

```bash
pnpm install
cp .env.example .env.local   # fill in your Supabase values
pnpm dev                     # http://localhost:3000
```

Before the first sign-up, apply the SQL files and configure authentication: see the **[setup guide](docs/setup.md)**.

The landing, login and sign-up pages also render with dummy values like those in the [CI workflow](.github/workflows/ci.yml), which is how these screenshots were taken.

<img src="docs/images/register-en.png" alt="Shop sign-up form in English on a phone-sized screen, with theme and language controls" width="260">

## Tests

```bash
pnpm lint
pnpm typecheck
pnpm test        # 94 unit tests in 7 files
pnpm build       # needs no real credentials
```

[CI](.github/workflows/ci.yml) runs all four on every pull request. The unit tests cover the stamp rules, phone numbers, analytics by time zone, CSV, dates, countries and form validation.

There are no automated tests against a database yet. The isolation policies were checked by hand on an empty Postgres (PGlite, with stand-ins for Supabase's roles and `auth.uid()`): queries with no filter returned only the owner's rows, and writes to another shop's card changed nothing.

## Limitations

- WhatsApp codes need a Twilio sender connected to Supabase. For development, Supabase's test numbers work without one.
- One owner account per shop. There are no staff logins.
- `addStamp` reads a card and then updates it without locking the row, so two simultaneous requests for one card could both pass the cooldown. This comes from reading the code; it has not been reproduced.
- The service worker caches static files only. The card needs a connection.
- The statistics and testimonials on the landing and sign-up pages are placeholder copy, not real customers or results.

**Planned, not built:** billing, several programs per shop, Apple and Google Wallet passes, inactivity reminders and a public API. Google Wallet is in progress in [#24](https://github.com/santig005/Cards/pull/24). Ideas are in the [backlog](docs/lista-de-deseos.md) (Spanish).

## Project layout

```
src/app/(auth)         shop login and sign-up
src/app/(dashboard)    shop dashboard: customers, QR, poster, onboarding
src/app/(customer)     public shop page and the customer's card
src/lib                domain rules, database access, notifications, countries
supabase/migrations    tables, RLS policies and storage, as plain SQL
messages               es, en and pt translations
docs                   setup guide, data model, decision records
```

## Credits

Built by [Santiago Gómez](https://github.com/santig005), with the landing page rebranding by [Victor J Villadiego](https://github.com/VictorJVA) ([#27](https://github.com/santig005/Cards/pull/27)). Much of the code was written with AI coding agents under the rules in [`AGENTS.md`](AGENTS.md); those commits carry `Co-Authored-By` lines.
