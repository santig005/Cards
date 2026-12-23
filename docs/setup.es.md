# Guía de configuración

[English](setup.md) | Español | [Volver al README](../README.es.md)

## 1. Variables de entorno

```bash
cp .env.example .env.local
```

| Variable | Para qué se usa |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Autenticación |
| `SUPABASE_SERVICE_ROLE_KEY` | Subir logos. Solo en el servidor; nunca exponerla |
| `DATABASE_URL` | Todas las consultas. Usar el pooler de transacciones (puerto 6543) |
| `DATABASE_URL_DIRECT` | `psql` y los scripts `db:*` (puerto 5432) |
| `NEXT_PUBLIC_APP_URL` | La dirección que va en los QR y las notificaciones |
| `VAPID_*`, `NEXT_PUBLIC_VAPID_PUBLIC_KEY` | Web Push. Opcional: sin las claves no se envía nada |

Las claves de Web Push se generan con `pnpm dlx web-push generate-vapid-keys`.

## 2. Base de datos

El SQL de [`supabase/migrations/`](../supabase/migrations/) se aplica a mano. Pegar cada archivo en el SQL Editor de Supabase, o correr `psql "$DATABASE_URL_DIRECT" -f <archivo>`, en este orden:

| Archivo | Qué hace |
|---|---|
| `0000_base_tables.sql` | Crea el enum y las cinco tablas originales. Solo hace falta en una base vacía |
| `0001_rls_policies.sql` | Habilita la RLS y agrega las políticas del dueño del negocio |
| `0002_customer_rls.sql` | Permite al cliente leer su propia ficha y su tarjeta |
| `0003_storage_logos.sql` | Crea el bucket público `logos` |
| `0004_tenant_multipais.sql` | Agrega país, zona horaria e idioma a `tenants` ([ADR-007](adr/ADR-007-multipais.md)) |
| `0005_push_subscriptions.sql` | Agrega `push_subscriptions` con su política, y las preferencias de notificación en `customers` |

Correr `0001` inmediatamente después de `0000`: hasta entonces las tablas no tienen RLS. Todos los archivos se pueden volver a correr sin errores.

## 3. Checklist de Supabase

1. **Auth → Providers → Email:** habilitarlo. Lo usan los negocios para registrarse y entrar.
2. **Auth → Providers → Phone:** habilitarlo. Lo usan los clientes para los códigos de un solo uso.
   - Desarrollo: agregar un número de prueba con código fijo en *Auth → Phone → Test OTP*. No se envía ningún mensaje.
   - Producción: conectar **Twilio** con el canal **WhatsApp**.
3. **Storage:** verificar que el bucket `logos` que crea `0003` sea público.

## 4. Cambiar el schema

> [!WARNING]
> No correr `pnpm db:push` en una base que ya tiene las políticas. `schema.ts` no las declara, así que drizzle-kit las trata como sobrantes: borra las diez políticas y deshabilita la RLS en todas las tablas. El script ahora muestra el SQL y pide confirmación antes de aplicarlo. Si alguna vez se aplicó, volver a correr de `0001` a `0005`.

1. Editar [`schema.ts`](../src/lib/drizzle/schema.ts).
2. Escribir el cambio como el siguiente archivo SQL numerado, con RLS y una política para cada tabla nueva.
3. Aplicarlo como en el paso 2 de arriba.

| Script | Notas |
|---|---|
| `pnpm db:studio` | Abre Drizzle Studio para explorar los datos |
| `pnpm db:generate` | Escribe SQL a partir de `schema.ts`. Como el repo no guarda historial de migraciones, la primera corrida escribe el schema completo; usarlo como referencia |
| `pnpm db:migrate` | No se usa: necesita el historial de migraciones de drizzle-kit, que este repo no guarda |
| `pnpm db:push` | Ver la advertencia |

Si el panel aparece vacío en un proyecto nuevo, verificar que el rol `postgres` pueda hacer `set role authenticated` ([ADR-003](adr/ADR-003-rls.md)).
