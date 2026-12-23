# Sellio

[English](README.md) | Español

SaaS multi-tenant que reemplaza las tarjetas de sellos de cartón en cafés, barberías y otros negocios pequeños: el cliente escanea un QR y tiene su tarjeta en el navegador, sin instalar nada.
Los datos de cada negocio se aíslan dentro de PostgreSQL con seguridad a nivel de fila (RLS), así que una consulta que olvide filtrar por negocio devuelve igual solo las filas de ese negocio.

![Página de inicio de Sellio, con un teléfono ilustrado que muestra una tarjeta con 7 de 10 sellos](docs/images/landing-hero.png)

*La página de inicio corriendo en local. El teléfono es una ilustración de la página, no la tarjeta de un cliente. El recorte deja fuera las estadísticas de abajo, que son texto de relleno.*

**Estado:** el MVP está en `main`. No hay demo pública; para usarlo hace falta un proyecto propio de Supabase.

## Qué hace

**Para el negocio**

- Registrarse con correo y contraseña, subir un logo y definir cuántos sellos (de 3 a 30) dan qué recompensa.
- Obtener un código QR para descargar en SVG o un afiche para imprimir.
- Agregar un sello, deshacerlo dentro de los cinco minutos y confirmar el canje al entregar el premio.
- Buscar, ordenar, filtrar, editar, eliminar y exportar clientes a CSV.
- Ver los sellos por día de la última semana, los clientes que vuelven y la tasa de canje, en la zona horaria del negocio.

**Para el cliente**

- Escanear el QR, confirmar su celular con un código por WhatsApp y ver su tarjeta. La sesión se mantiene, así que las siguientes visitas no piden código.
- Activar notificaciones del navegador para sellos nuevos, para la tarjeta completa o para ambos.
- Usar la tarjeta en español, inglés o portugués.

## Cómo funciona un sello

El QR identifica al negocio, no a la visita. Al escanearlo se abre la tarjeta del cliente, pero solo el negocio puede agregar un sello, desde su panel.

```mermaid
sequenceDiagram
    actor C as Cliente
    actor N as Negocio
    participant A as Sellio (Next.js)
    participant D as PostgreSQL (RLS)
    C->>A: Escanea el QR, abre /c/slug-del-negocio
    A->>C: Código de un solo uso por WhatsApp
    C->>A: Código
    A->>D: Vincula el celular verificado a un cliente y su tarjeta
    N->>A: "+1 sello" en el panel
    A->>D: Corre como el negocio: cooldown, tope, sello, auditoría
    D-->>A: Commit
    A-->>C: Web Push: sello nuevo o premio listo
```

Una tarjeta llena no se reinicia sola. Queda "lista" hasta que el negocio confirma que entregó el premio ([ADR-005](docs/adr/ADR-005-manual-redeem.md)). Las reglas son funciones puras en [`loyalty.ts`](src/lib/loyalty.ts); las transacciones que las usan están en [`clientes/actions.ts`](src/app/%28dashboard%29/dashboard/clientes/actions.ts).

## Notas de ingeniería

### Aislamiento entre negocios que sí se aplica

Drizzle se conecta como `postgres`, que es dueño de las tablas y por eso se salta la RLS. Agregar políticas, por sí solo, no habría protegido nada. [`withAuth()`](src/lib/drizzle/db.ts) abre una transacción, fija el id del usuario y baja al rol restringido antes de correr cualquier consulta:

```ts
await tx.execute(sql`select set_config('request.jwt.claims', ${claims}, true)`)
await tx.execute(sql`set local role authenticated`)
return fn(tx)
```

Ambos ajustes duran solo esa transacción, por lo que son seguros con el pooler de transacciones de Supabase. Las políticas están en [`0001`](supabase/migrations/0001_rls_policies.sql) (dueño del negocio) y [`0002`](supabase/migrations/0002_customer_rls.sql) (el cliente puede leer su propia tarjeta y nada más). El razonamiento está en [ADR-003](docs/adr/ADR-003-rls.md).

Algunas rutas conservan a propósito la conexión con privilegios: el registro del negocio, su página pública, la vinculación del celular ya verificado, el guardado de suscripciones push y el envío de notificaciones. La RLS no las protege, así que cada una acota sus consultas en el código.

### Varios países en un mismo despliegue

El país, la zona horaria y el idioma son columnas de cada negocio ([ADR-007](docs/adr/ADR-007-multipais.md)). Definen cómo un número local pasa a E.164 (con `libphonenumber-js`), a qué hora empieza el día en las métricas, qué aviso de privacidad se muestra y el idioma de las notificaciones. La [lista de países](src/lib/countries/countries.ts) tiene 194 entradas.

El idioma de la interfaz va en una cookie y no en la URL, para que los QR ya impresos sigan funcionando ([ADR-006](docs/adr/ADR-006-i18n.md)).

### Notificaciones detrás de una interfaz

Cada sello llama a [`notifyCustomer()`](src/lib/notifications/index.ts), que revisa las preferencias del cliente y envía a todos los canales registrados. Hoy el único canal es Web Push. Corre después del commit, así que una notificación fallida no puede deshacer un sello.

### Registros de decisiones

| Registro | Decisión |
|---|---|
| [001](docs/adr/ADR-001-auth.md) | Supabase Auth en lugar de Clerk |
| [002](docs/adr/ADR-002-orm.md) | Drizzle en lugar de Prisma |
| [003](docs/adr/ADR-003-rls.md) | Aplicar la RLS desde Drizzle con `withAuth` |
| [004](docs/adr/ADR-004-customer-otp.md) | Códigos por WhatsApp para los clientes |
| [005](docs/adr/ADR-005-manual-redeem.md) | Canje manual, cooldown y deshacer |
| [006](docs/adr/ADR-006-i18n.md) | Idioma en una cookie |
| [007](docs/adr/ADR-007-multipais.md) | País, zona horaria e idioma por negocio |
| [009](docs/adr/ADR-009-customer-card-delivery.md) | Formas de entregar la tarjeta; Web Push primero |

## Cómo correrlo

Hace falta Node.js 22+, pnpm 11+ y un proyecto de [Supabase](https://supabase.com).

```bash
pnpm install
cp .env.example .env.local   # completar con los valores de Supabase
pnpm dev                     # http://localhost:3000
```

Antes del primer registro hay que aplicar los archivos SQL y configurar la autenticación: ver la **[guía de configuración](docs/setup.es.md)**.

Las páginas de inicio, login y registro también se muestran con valores ficticios como los del [workflow de CI](.github/workflows/ci.yml); así se tomaron estas capturas.

<img src="docs/images/register-es.png" alt="Formulario de registro del negocio en español en una pantalla de celular, con controles de tema e idioma" width="260">

## Pruebas

```bash
pnpm lint
pnpm typecheck
pnpm test        # 94 pruebas unitarias en 7 archivos
pnpm build       # no necesita credenciales reales
```

El [CI](.github/workflows/ci.yml) corre las cuatro en cada pull request. Las pruebas unitarias cubren las reglas de sellos, los teléfonos, las métricas por zona horaria, el CSV, las fechas, los países y la validación de formularios.

Todavía no hay pruebas automáticas contra una base de datos. Las políticas de aislamiento se revisaron a mano en un Postgres vacío (PGlite, con sustitutos de los roles de Supabase y de `auth.uid()`): las consultas sin filtro devolvieron solo las filas del dueño, y escribir en la tarjeta de otro negocio no cambió nada.

## Limitaciones

- Los códigos por WhatsApp necesitan un remitente de Twilio conectado a Supabase. Para desarrollo alcanzan los números de prueba de Supabase.
- Una sola cuenta de dueño por negocio. No hay accesos para empleados.
- `addStamp` lee la tarjeta y luego la actualiza sin bloquear la fila, así que dos peticiones simultáneas para la misma tarjeta podrían pasar ambas el cooldown. Sale de leer el código; no se ha reproducido.
- El service worker solo guarda archivos estáticos. La tarjeta necesita conexión.
- Las estadísticas y los testimonios de las páginas de inicio y registro son texto de relleno, no clientes ni resultados reales.

**Planeado, sin construir:** cobros, varios programas por negocio, pases de Apple y Google Wallet, recordatorios de inactividad y una API pública. Google Wallet está en curso en [#24](https://github.com/santig005/Cards/pull/24). Las ideas están en la [lista de deseos](docs/lista-de-deseos.md).

## Estructura

```
src/app/(auth)         login y registro del negocio
src/app/(dashboard)    panel del negocio: clientes, QR, afiche, onboarding
src/app/(customer)     página pública del negocio y tarjeta del cliente
src/lib                reglas de dominio, base de datos, notificaciones, países
supabase/migrations    tablas, políticas RLS y storage, en SQL
messages               traducciones es, en y pt
docs                   guía de configuración, modelo de datos, decisiones
```

## Créditos

Hecho por [Santiago Gómez](https://github.com/santig005), con el rebranding de la página de inicio a cargo de [Victor J Villadiego](https://github.com/VictorJVA) ([#27](https://github.com/santig005/Cards/pull/27)). Buena parte del código se escribió con agentes de IA siguiendo las reglas de [`AGENTS.md`](AGENTS.md); esos commits llevan líneas `Co-Authored-By`.
