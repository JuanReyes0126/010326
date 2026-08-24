# Diseño del Backend — Plataforma Cooperativa San Francisco Javier

> **ESTADO: PROPUESTA — pendiente de aprobación.** No se ha implementado nada de este documento.
> Versión 0.1 · Monolito modular · React (existente) + NestJS + PostgreSQL.

---

## 1. Stack recomendado y justificación

| Capa | Elección | Por qué | Alternativa descartada y motivo |
|---|---|---|---|
| Backend | **NestJS 10 (TypeScript, Node 22 LTS)** | Mismo lenguaje y tipos que el frontend (contratos compartidos); guards/interceptors nativos para RBAC y auditoría; validación con `class-validator`; estructura modular que permite crecer sin reescribir; maduro y auditable. | Express puro (menos estructura, RBAC/auditoría DIY) · Hono (excelente pero menos convenciones para un sistema con roles y auditoría). |
| ORM/DB access | **Drizzle ORM** | SQL visible y tipado (sin magia), migraciones versionadas, rendimiento predecible para finanzas. | Prisma (abstracción mayor, queries opacas) · TypeORM (mantenimiento irregular). |
| Base de datos | **PostgreSQL 16** gestionada (Neon o Fly Postgres), **en red privada** | ACID (dinero), Row-Level Security como 2ª barrera anti-IDOR, `pgcrypto`, madurez. | MySQL (sin RLS nativo equivalente). |
| Contraseñas | **Argon2id** (`argon2`, parámetros OWASP: m=19 MiB, t=2, p=1) | Estándar requerido; resistente a GPU/ASIC. | bcrypt (aceptable pero Argon2id es el estado del arte). |
| Sesiones | **Access token (15 min) + Refresh token rotatorio (14 d) en cookie `HttpOnly; Secure; SameSite=Lax`**, hash del refresh en tabla `sessions` con detección de reuso | §6 completo: rotación, revocación, sin tokens en JS. | JWT-only en localStorage (robable por XSS). |
| MFA | TOTP: `otpauth`; Passkeys (fase 2b): `@simplewebauthn/server` | Estándares RFC 6238 / WebAuthn; sin criptografía propia. | — |
| Rate limiting | **Upstash Redis** (compatible serverless) llave `usuario+IP+endpoint` con retroceso progresivo | §15; no bloquea IPs completas. | Memoria del proceso (no sobrevive deploys/escalado). |
| Auditoría | Tabla `audit_logs` append-only + export a log service (Axiom) | §13; inmutabilidad a nivel de rol de DB. | Logs solo en stdout. |
| Perímetro | **Cloudflare** (WAF/anti-DDoS/bots) + origen Vercel con verification | §16. | — |
| Despliegue backend | **Fly.io** (contenedor NestJS, región `mia`/`iad` cercana a RD) o Railway | Postgres privado + contenedor persistente para jobs (caducidad de sesiones, reconciliación); Vercel Functions no corre bien NestJS completo. | Vercel Functions (fricción con NestJS; viable solo con Hono). |

**Filosofía (§26):** monolito modular. Un solo despliegue, módulos con fronteras internas claras. La división en servicios se hace después, solo si el crecimiento lo exige.

---

## 2. Estructura propuesta de `/server`

```
/server
├── src/
│   ├── main.ts                     # bootstrap: helmet, CORS estricto, pipes globales
│   ├── app.module.ts               # composición de módulos
│   ├── common/
│   │   ├── guards/                 # AuthGuard (sesión), RolesGuard, PermissionsGuard, OwnershipGuard
│   │   ├── decorators/             # @CurrentUser(), @RequirePermission("account.read.own")
│   │   ├── interceptors/           # AuditInterceptor (WHO/WHAT/WHEN/RESOURCE/RESULT)
│   │   ├── filters/                # AllExceptionsFilter → errores genéricos, NUNCA stack traces
│   │   ├── pipes/                  # ValidationPipe global (whitelist: true → anti mass-assignment)
│   │   └── rate-limit/             # Throttles por endpoint (login 5/15min, OTP 3/10min, API 300/min)
│   ├── config/                     # env validado con zod (fail-fast si falta un secreto)
│   ├── db/
│   │   ├── schema/                 # Drizzle: una archivo por dominio
│   │   ├── migrations/             # SQL versionado
│   │   └── seed/                   # SOLO datos ficticios, SOLO dev/staging (bloqueo en prod)
│   └── modules/
│       ├── auth/                   # login, logout, refresh, recovery, step-up, bloqueo
│       ├── mfa/                    # TOTP (QR, verificación, códigos de respaldo), passkeys (2b)
│       ├── sessions/               # dispositivos, revocación remota, "cerrar todo"
│       ├── users/                  # credenciales/identidad digital (NO es el socio)
│       ├── members/                # socios (entidad de negocio del core financiero)
│       ├── accounts/               # cuentas de ahorro + aportaciones
│       ├── transactions/           # movimientos (paginación por cursor)
│       ├── loans/                  # préstamos, cuotas, historial de pagos
│       ├── loan-applications/      # solicitudes + flujo maker-checker
│       ├── statements/             # generación de PDF + URLs firmadas (5 min)
│       ├── documents/              # almacenamiento privado (S3 privado / Fly volumes)
│       ├── notifications/          # inbox interno; email/SMS vía proveedor (resiliente a fallos)
│       ├── rbac/                   # roles, permisos, asignaciones
│       ├── admin/                  # operaciones administrativas (MFA obligatorio, step-up)
│       └── audit/                  # append-only; solo lectura para roles autorizados
├── test/
│   ├── authorization-matrix/       # LA prueba reina: rol × recurso × propio/ajeno → 403
│   └── e2e/
├── drizzle.config.ts
├── Dockerfile                      # imagen mínima (node:22-alpine, non-root, read-only fs)
└── fly.toml                        # o equivalente del proveedor elegido
```

El frontend (`src/`) **no se mueve**. `src/portal/lib/auth.tsx` y `src/portal/data/mock.ts` se sustituirán en la Fase 2 por un cliente HTTP con las mismas interfaces → cero cambios visuales.

---

## 3. Separación Users ↔ Members (clave del modelo)

**Un `user` NO es un `member`.**

- **`members`** = socios de la cooperativa (entidad de negocio). Existen en el core financiero desde antes de la web. Un socio puede no tener acceso digital jamás.
- **`users`** = identidades digitales (credenciales). Un `user` pertenece a un `member` (socio) **o** es staff (empleado sin vínculo de socio).
- Relación **1:1** entre user y member para socios (un socio, un acceso), pero el modelo permite 0..1 users por member.
- El **alta del acceso digital** se hace contra un socio ya verificado en oficina (cédula + validación humana), no por auto-registro abierto. Esto mitiga cuentas falsas y suplantación.

**Identificadores:** toda PK es `UUIDv7` (`gen_random_uuid`/app). Los números internos de socio/cuenta/préstamo del core se guardan como datos (`member_no`, `account_no`), **enmascarados en toda respuesta** (`maskMemberNo`) y **jamás participan en la autorización**: el permiso se verifica contra el `user.id` autenticado y la propiedad del recurso (`accounts.member_id = usuario.member_id`), nunca contra el número visible. Conocer el UUID o el número de otro socio no otorga nada: cada query filtra por el owner resuelto en el servidor.

---

## 4. Esquema PostgreSQL inicial

Convención: PKs `uuid` v7; `created_at/updated_at` timestamptz; datos sensibles cifrados con `pgcrypto` (pgp_sym_encrypt) usando clave fuera de la DB; hashes NUNCA reversibles.

### 4.1 Identidad y acceso

| Tabla | Propósito | PK | FKs / Relaciones | Campos principales | Sensible | Índices | Restricciones |
|---|---|---|---|---|---|---|---|
| `users` | Identidad digital (login) | `id uuid` | `member_id → members` (nullable: staff no tiene member) | `username` único, `password_hash` (Argon2id), `status` (activo/bloqueado/pendiente), `mfa_required bool`, `failed_attempts`, `locked_until` | password_hash (solo hash) | UNIQUE(username); WHERE status='activo' | CHECK status IN (...); trigger: failed_attempts=0 al cambiar password |
| `members` | Socio (entidad de negocio) | `id uuid` | — | `member_no` (interno, UNIQUE), `full_name`, `doc_number` **cifrado**, `phone` **cifrado**, `email` **cifrado**, `address` **cifrado**, `member_since`, `status` | doc_number, phone, email, address → **cifrado en reposo** + enmascarado en API | Índice funcional sobre hash de doc_number (búsqueda exacta sin desencriptar) | member_no NO es PK ni mecanismo de autorización |
| `sessions` | Sesiones/refresh tokens | `id uuid` | `user_id → users` | `refresh_hash` (sha256 del token), `device_info`, `ip_hash`, `created_at`, `expires_at`, `revoked_at`, `last_seen_at`, `replaced_by` (rotación) | refresh_hash | (user_id, revoked_at NULL); (expires_at) para limpieza | Una sesión revocada no se reactiva; reuso de token ya rotado → revocar familia completa (detección de robo) |
| `mfa_methods` | Factores registrados | `id uuid` | `user_id → users` | `type` ('totp'\|'passkey'), `totp_secret` **cifrado**, `passkey_credential` JSON, `backup_codes_hash`, `verified_at`, `revoked_at` | totp_secret, backup codes | (user_id) WHERE revoked_at IS NULL | Mínimo 1 método verificado si `users.mfa_required` |
| `password_resets` | Recuperación segura | `id uuid` | `user_id → users` | `token_hash`, `expires_at` (15 min), `used_at`, `ip_hash` | token_hash | (user_id, used_at NULL) | Un solo uso; invalida sesiones previas al consumirse |

### 4.2 Dominio financiero (integración con el core)

> Estas tablas son el **modelo interno** del portal. En producción se alimentan desde el core financiero de la cooperativa vía capa de integración (síncronización programada o API del core), **no** son la fuente oficial de balances (ver §8).

| Tabla | Propósito | PK | FKs | Campos principales | Sensible | Índices | Restricciones |
|---|---|---|---|---|---|---|---|
| `accounts` | Cuentas (ahorro, programado, aportaciones) | `id uuid` | `member_id → members` | `account_no` interno (UNIQUE), `type`, `product_name`, `available_balance numeric(15,2)`, `current_balance numeric(15,2)`, `status`, `last_movement_at` | balances (solo lectura autorizada) | (member_id, status); UNIQUE(account_no) | CHECK balances >= 0 salvo tipos que permitan descubierto explícito |
| `transactions` | Movimientos | `id uuid` | `account_id → accounts` | `posted_at`, `description`, `kind` (ENTRADA/SALIDA), `amount numeric(15,2)`, `running_balance numeric NULL`, `core_ref` (id del core, UNIQUE) | — | **(account_id, posted_at DESC)** ← consulta principal paginada; UNIQUE(core_ref) idempotencia de sync | CHECK amount > 0; `kind` enum |
| `loans` | Préstamos | `id uuid` | `member_id → members` | `loan_no` interno, `type`, `original_amount`, `outstanding_balance`, `rate_pct numeric(6,3)`, `installment`, `next_due_date`, `term_months`, `installments_paid`, `status` (VIGENTE/EN_MORA/PAGADO) | tasa/balances | (member_id, status); (next_due_date) para recordatorios | CHECK outstanding <= original |
| `loan_payments` | Cuotas/historial | `id uuid` | `loan_id → loans` | `seq`, `due_date`, `paid_at`, `amount` | — | (loan_id, seq) UNIQUE | CHECK seq > 0 |
| `loan_applications` | Solicitudes | `id uuid` | `user_id → users`, `member_id → members` | `public_ref` (número legible `SOL-2026-XXXXX` derivado, NO la PK), `product_type`, `amount`, `term_months`, `purpose`, `status` (RECIBIDA→EN_REVISION→DOCS_REQUERIDOS→APROBADA/RECHAZADA), `requested_at`, `decided_by → users`, `decided_at` | propósito/economía | (member_id, status); (status) para cola del oficial | Máquina de estados en DB (transiciones válidas only); **maker-checker**: `decided_by != user_id` forzado |
| `statements` | Estados de cuenta | `id uuid` | `account_id → accounts`, `requested_by → users` | `period` (YYYY-MM), `storage_key` (ruta privada), `generated_at`, `checksum` | storage_key NUNCA en API (solo URL firmada) | (account_id, period) UNIQUE | Generación asíncrona + cola |
| `documents` | Documentos del socio | `id uuid` | `member_id → members` | `doc_type`, `title`, `storage_key`, `size_bytes`, `mime`, `issued_at` | storage_key privado | (member_id, doc_type) | mime en allowlist (pdf/jpg/png); validación de contenido (magic bytes), no solo extensión |

### 4.3 Seguridad transversal

| Tabla | Propósito | PK | FKs | Campos principales | Índices / Restricciones |
|---|---|---|---|---|---|
| `roles` | Roles del sistema | `id uuid` | — | `code` UNIQUE (SOCIO, EMPLEADO, SERVICIO_AL_CLIENTE, OFICIAL_CREDITO, SUPERVISOR, ADMIN, SUPERADMIN), `description` | code UNIQUE; rol SUPERADMIN con seed protegido |
| `permissions` | Permisos granulares | `id uuid` | — | `code` UNIQUE (`account.read.own`, `statement.read.own`, `loan.read.own`, `loan.request`, `member.read`, `loan.review`, `loan.approve`, `user.manage`, `audit.read`, …) | — |
| `user_roles` | Asignación usuario↔rol | `(user_id, role_id)` | → users, → roles | `granted_by`, `granted_at` | Cambio de rol ⇒ evento de auditoría obligatorio |
| `role_permissions` | Rol↔permiso | `(role_id, permission_id)` | → roles, → permissions | — | Seed por defecto mínimo-privilegio |
| `audit_logs` | Trazabilidad inmutable | `id uuid` (v7, orden temporal) | `actor_user_id → users` (nullable para anónimos), `subject_*` | `event`, `resource_type`, `resource_id`, `result` (ALLOW/DENY), `ip_hash`, `user_agent_hash`, `metadata jsonb` (SIN secretos/tokens) | **(actor_user_id, created_at DESC)**; partición mensual si crece | Rol de app con **solo INSERT/SELECT**: sin UPDATE/DELETE (append-only real a nivel de DB) |
| `notifications` | Inbox del socio | `id uuid` | `user_id → users` | `category`, `title`, `body` (sin datos sensibles completos), `read_at`, `created_at` | (user_id, read_at) | body nunca contiene balances completos ni números completos |

**Cifrado:** clave maestra en KMS/secret manager (nunca en Git ni en la DB); columnas PII con `pgp_sym_encrypt`; búsqueda por cédula vía columna `doc_hash` (HMAC). TLS obligatorio cliente→DB (modo `require`/`verify-full`). Backups cifrados, retenidos 90+ días, en bucket separado con versionado, **restauración probada trimestralmente**.

---

## 5. Autenticación — flujos y dónde se verifica cada cosa

**Regla de oro (§2): el frontend solo renderiza estados; toda decisión la toma el API.**

### 5.1 Login
```
Frontend → POST /api/v1/auth/login {username, password}
API → RateLimit(login: 5 intentos/15 min por usuario+IP, retroceso progresivo)
API → Auth Service: busca user por username (respuesta de tiempo constante, mismo error exista o no → anti-enumeración)
API → argon2.verify(password_hash)
      ├─ fallo: failed_attempts++, auditoría, bloqueo progresivo (30s→2m→15m)
      └─ ok:   si mfa_required → crea `pending_mfa` efímero (10 min, 3 intentos) y responde {mfa_required:true}
               si no → emite tokens
API → crea session (refresh hash en DB) + Set-Cookie: refresh (HttpOnly;Secure;SameSite=Lax;Path=/api/v1/auth/refresh)
      responde {access_token} en memoria del navegador (NO localStorage) + {user: {id, roles[], permissions[]}}
Auditoría: login.ok / login.failed / login.locked (WHO=ip_hash+username, RESULT)
```
MFA: `POST /api/v1/auth/mfa/verify {pending_ref, code}` → TOTP valida ventana ±1 → continúa emisión de tokens. Recovery: `POST /api/v1/auth/recovery/request {username}` → **siempre** responde igual (anti-enumeración); si existe, email con token de un solo uso (15 min) → `POST .../recovery/confirm` exige token + **nueva** password + **revoca todas las sesiones** + notifica al socio.

### 5.2 Refresh / Logout / Dispositivos
- **Refresh:** `POST /auth/refresh` (cookie) → valida hash en `sessions` → **rotación**: invalida el anterior (`replaced_by`), emite nuevo par. Si llega un token ya rotado → **robo probable → revoca toda la familia de sesiones** y notifica.
- **Logout:** `POST /auth/logout` → revoca sesión actual. **`POST /auth/logout-all`** → step-up (re-password + TOTP) → revoca todas menos la actual.
- **Dispositivos:** `GET /sessions` (lista propia, device/IP aproximada/última actividad) y `DELETE /sessions/:id` → cada una verifica `session.user_id = usuario autenticado` en el servidor.
- **Step-up:** operaciones sensibles (cambio de datos, cambio de password, solicitar préstamo, descargar estado) exigen `POST /auth/step-up` que devuelve un token de propósito limitado (5 min, alcance declarado) que el endpoint sensible requiere además del access token.

### 5.3 Passkeys (fase 2b)
WebAuthn: registro → `credentials` en `mfa_methods`; login sin contraseña como primer factor; el servidor valida firma y origen (never trust client).

### 5.4 Frontend → API → Auth Service → DB (responsabilidades)
| Capa | Hace | NUNCA hace |
|---|---|---|
| Frontend | Captura credenciales, guarda access token en memoria, reenvía en `Authorization: Bearer`, renderiza | Decidir si algo es válido, almacenar refresh, autorizar |
| API (NestJS) | Valida formato (DTO), aplica rate limit, enruta | Contener secretos de prod en código |
| Auth Service | Verifica hash, MFA, emite/rota/revoca tokens, escribe auditoría | Confiar en `user_id` enviado por el cliente (se deriva del token firmado) |
| DB | Guarda solo hashes/cifrados; RLS como 2ª barrera | Aceptar conexiones públicas; guardar secretos en claro |

---

## 6. Autorización — RBAC + permisos + ownership (anti-IDOR)

Tres capas, todas en el servidor:

1. **AuthN** (`AuthGuard`): ¿quién eres? → deriva `user`, `member_id`, `roles[]`, `permissions[]` **del token firmado**, no del body/query.
2. **RBAC** (`@RequirePermission("loan.read.own")`): ¿tu rol tiene este permiso? (tabla `role_permissions`).
3. **Ownership** (`OwnershipGuard` / cláusulas en el repositorio): ¿este recurso es tuyo? → **toda consulta de dominio lleva el filtro del owner inyectado por el servidor**:

```ts
// EJEMPLO: leer cuenta por UUID — el UUID conocido NO basta
// repositorio (la única vía de acceso a datos):
const account = await db.query.accounts.findFirst({
  where: and(
    eq(accounts.id, requestedUuid),
    eq(accounts.member_id, ctx.user.memberId)   // ← inyectado por el servidor
  ),
});
if (!account) throw new NotFoundException();    // 404, no 403: no revela existencia
```

Un SOCIO con `account.read.own` que pida `GET /accounts/<uuid-de-otro-socio>` recibe **404** (no 403, para no enumerar) porque el `WHERE member_id = <el-suyo>` excluye el registro. Lo mismo para préstamos, movimientos, statements y documentos.

- **Escalación de privilegios:** los roles se asignan solo vía `user_roles` (endpoint admin con `user.manage` + step-up + auditoría). Los DTOs del frontend usan `whitelist: true` → un `{"role":"ADMIN"}` en el body se descarta (anti mass-assignment).
- **BOLA en acciones:** cada verbo tiene permiso propio (`loan.request` ≠ `loan.approve`).
- **Maker-checker (§8):** `loan.approve` exige `decided_by != solicitante` y rol ≥ SUPERVISOR para montos sobre umbral; la DB lo fuerza.
- **Prueba reina:** `test/authorization-matrix/` — por cada (rol × endpoint × recurso propio/ajeno/inexistente) se verifica el status esperado. Corre en CI; nada llega a staging si falla.

---

## 7. Auditoría y monitoreo

- `AuditInterceptor` escribe en cada operación sensible: **WHO** (user_id + ip_hash + device_hash), **WHAT** (evento+recurso), **WHEN** (timestamptz), **RESULT** (ALLOW/DENY), sin tokens/passwords/PII completa.
- Tabla append-only por privilegios de DB (el usuario de la app no tiene UPDATE/DELETE sobre `audit_logs`).
- Alertas: login fallido repetido, DENY de autorización repetido, cambio de roles/permisos, cambio de datos de contacto de un socio (→ notificación inmediata al socio), operaciones admin fuera de horario.
- Métricas: disponibilidad, p95 de endpoints, cola de statements. (Sentry para errores; nunca PII en los eventos.)

---

## 8. Integración con el core financiero

```
Frontend → API segura → services/integration → core financiero / DB autorizada
```
- El portal **NO es la fuente oficial de balances**. `modules/integration/` sincroniza (pull programado o webhook del core) hacia las tablas de §4.2, con `core_ref` único para idempotencia y registro de cada sincronización.
- Cuando exista el conector real, solo cambia `integration/`; el resto del portal y el frontend permanecen iguales.
- Futuras transferencias/pagos (§19 del brief): módulo `payments/` separado con step-up + MFA, idempotency keys, límites, registro inmutable y maker-checker — fase posterior, diseño aparte.

---

## 9. Ambientes: Development → Staging → Production

| | **DEVELOPMENT** | **STAGING** | **PRODUCTION** |
|---|---|---|---|
| **Dónde corre** | Local (`npm run dev` + `/server` en localhost) | Fly.io (o Railway) — misma topología que prod, escala mínima | Fly.io — región cercana a RD, réplica de DB, detrás de Cloudflare |
| **Base de datos** | Postgres local/Docker con seed ficticio | Postgres gestionada **dedicada**, seed sintético, RLS y cifrado activos | Postgres gestionada **dedicada y separada**, red privada, backups cifrados |
| **Variables/secrets** | `.env.development` local (Git-ignorado); credenciales de demo explícitas | Secret manager de Vercel/Fly: `DATABASE_URL`, `SESSION_SECRET`, `KMS_KEY`, tokens TOTP de prueba | Secret manager **independiente**, rotación programada, acceso solo vía deploy pipeline |
| **Datos permitidos** | 100% ficticios | Ficticios/sintéticos/anonimizados; **nunca** PII real | **Único** ambiente con datos reales de socios |
| **Quién accede** | Desarrolladores | Desarrolladores + QA + administración (pruebas UAT) | Sistema + operaciones autorizadas; **el acceso al código NO da acceso a prod** (secretos separados, IAM mínimo, sesiones JIT) |
| **Cómo llega un cambio** | Commit → CI (typecheck, tests, audit, gitleaks) | Merge a `main` → deploy automático a staging + smoke tests + DAST (ZAP) | Tag/release → aprobación manual (maker-checker del deploy) → pipeline → canary → rollback automático si fallan health checks |
| **MFA admin** | Opcional | Recomendado | **Obligatorio** para todo rol ≥ EMPLEADO |

**Regla dura:** ningún secreto de prod existe en dev/staging ni en Git (gitleaks en CI + Dependabot + `npm audit` bloqueante). Un desarrollador con el repo no puede tocar prod sin credenciales que no posee.

---

## 10. Hoja de ruta (resumen de fases ya auditadas)

| Fase | Contenido | Comprobación |
|---|---|---|
| 1. Fundamentos | `/server` vacío + healthcheck, 3 ambientes, CI con secret/dep scanning, threat model | CI verde; staging desplegado |
| 2. Auth & Identity | Argon2id, sesiones rotatorias, TOTP, recovery, dispositivos, step-up | e2e: bloqueo, rotación, reuso→revocación familiar |
| 3. RBAC | Roles/permisos/ownership + **matriz de autorización** | matriz verde en CI (anti-IDOR demostrado) |
| 4. API & datos | DTOs, rate limits, paginación, uploads seguros, PDF firmado, RLS | fuzzing + OWASP API Top 10 checklist |
| 5. Auditoría/monitoreo | append-only, alertas, Sentry | cada acción §13 genera log; no se pueden borrar logs |
| 6. Infra | Cloudflare + origen protegido, backups + **prueba de restauración**, DR runbook | restauración ejecutada |
| 7. Testing | Vitest/Playwright completos, ZAP en staging | reporte sin High/Critical |
| 8. Pentest externo | Profesional independiente, antes de datos reales | carta de remediación |

---

## 11. Decisiones que necesita la cooperativa (antes de la Fase 2)

1. **Alta de acceso digital:** ¿solo en oficina (recomendado) o pre-registro online con validación posterior?
2. **Core financiero:** ¿qué sistema usa hoy la cooperativa? (define el conector de §8).
3. **Proveedor de infra:** Fly.io/Railway (recomendado) vs. otro; y Cloudflare para el dominio oficial.
4. **Política de MFA:** ¿obligatorio para todos los socios o solo operaciones sensibles?

---

*Aprobación pendiente. No se construirá nada de este documento hasta recibir autorización explícita.*
