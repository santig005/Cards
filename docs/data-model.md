# Data Model — Sellio

## Diagrama de relaciones

Las relaciones son lógicas: el schema no declara claves foráneas, así que la app borra
en orden (ver `deleteCustomer`) y donde abajo dice "ref →" no hay un constraint en la base.

```
auth.users (Supabase managed)
    │
    ├─── tenants (owner_id → auth.users)
    │        │
    │        ├─── loyalty_programs (tenantId)
    │        │
    │        ├─── customers (tenantId)
    │        │        │
    │        │        └─── loyalty_cards (tenantId, customerId, programId)
    │        │                   │
    │        │                   └─── stamp_events (tenantId, cardId, customerId)
    │        │        │
    │        │        └─── push_subscriptions (tenantId, customerId)
    │        │
    │        └─── stamp_events.registeredById → auth.users (quien dio el sello; hoy, el dueño)
```

## Tablas

### `tenants`
Representa un negocio suscrito a Sellio.

| Columna | Tipo | Descripción |
|---------|------|-------------|
| id | uuid PK | Identificador único |
| name | text | Nombre del negocio |
| slug | text UNIQUE | URL-friendly: `/c/[slug]` |
| logo_url | text? | URL del logo |
| owner_id | uuid | ref → auth.users (dueño del negocio) |
| collect_customer_data | boolean | Reservada: ningún código la lee todavía |
| country_code | char(2) | ISO 3166-1 alpha-2 del negocio (default `CO`); ancla normalización de teléfono a E.164 (ADR-007) |
| timezone | text | Zona horaria IANA (default `America/Bogota`); agrupa analytics por día local |
| locale | text | Idioma del negocio: es \| en \| pt (default `es`) |
| created_at | timestamp | |
| updated_at | timestamp | |

### `loyalty_programs`
Configuración del programa de fidelización (una por tenant en MVP).

| Columna | Tipo | Descripción |
|---------|------|-------------|
| id | uuid PK | |
| tenant_id | uuid | ref → tenants (RLS anchor) |
| stamps_required | integer | Sellos necesarios para canjear |
| reward_type | enum | free_product / discount_percent / two_for_one / custom |
| reward_description | text | Descripción libre de la recompensa |
| is_active | boolean | Si el programa está activo |

### `customers`
Cliente final de un negocio. Identificado por celular.

| Columna | Tipo | Descripción |
|---------|------|-------------|
| id | uuid PK | |
| tenant_id | uuid | ref → tenants (RLS anchor) |
| phone | text | Número de celular (identificador primario) |
| name | text? | Opcional; lo edita el negocio desde el panel |
| email | text? | Opcional |
| auth_user_id | uuid? | ref → auth.users (se asigna tras primer OTP) |
| notify_reward | boolean | Avisar cuando la recompensa está lista (default true) |
| notify_new_stamp | boolean | Avisar cuando suma un sello (default true) |

### `loyalty_cards`
Tarjeta digital de un cliente en un programa específico.

| Columna | Tipo | Descripción |
|---------|------|-------------|
| id | uuid PK | |
| tenant_id | uuid | ref → tenants (RLS anchor) |
| customer_id | uuid | ref → customers |
| program_id | uuid | ref → loyalty_programs |
| current_stamps | integer | Sellos activos en el ciclo actual |
| total_redeemed | integer | Total de recompensas canjeadas |

### `stamp_events`
Auditoría de cada sello dado o canje realizado. Un evento se borra solo al deshacer un sello
(ventana de 5 minutos, [ADR-005](adr/ADR-005-manual-redeem.md)) o al eliminar al cliente.

| Columna | Tipo | Descripción |
|---------|------|-------------|
| id | uuid PK | |
| tenant_id | uuid | ref → tenants (RLS anchor) |
| card_id | uuid | ref → loyalty_cards |
| customer_id | uuid | ref → customers |
| registered_by_id | uuid | ref → auth.users (quien lo registró) |
| event_type | text | stamp / redeem (validado en TypeScript, no en la base) |
| created_at | timestamp | |

### `push_subscriptions`
Suscripciones Web Push del navegador del cliente (una por navegador).

| Columna | Tipo | Descripción |
|---------|------|-------------|
| id | uuid PK | |
| tenant_id | uuid | ref → tenants (RLS anchor) |
| customer_id | uuid | ref → customers |
| endpoint | text UNIQUE | URL del servicio push del navegador |
| p256dh | text | Clave pública de la suscripción |
| auth | text | Secreto de la suscripción |
| created_at | timestamp | |

## RLS — Regla de oro

Toda tabla tiene RLS habilitada. Las políticas se anclan en `auth.uid()`, no en un claim
`tenant_id` del JWT:

- **Dueño del negocio:** ve y modifica las filas cuyo `tenant_id` pertenece a un tenant con
  `owner_id = auth.uid()` (`0001_rls_policies.sql`).
- **Cliente final:** solo lee su ficha (`auth_user_id = auth.uid()`) y sus tarjetas
  (`0002_customer_rls.sql`), y gestiona sus suscripciones push (`0005_push_subscriptions.sql`).

Las políticas solo se aplican a las consultas que corren dentro de `withAuth()`; la conexión
directa usa el rol dueño de las tablas y se las salta. Ver [ADR-003](adr/ADR-003-rls.md).
