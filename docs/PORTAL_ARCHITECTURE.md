# Portal del Socio — Arquitectura de Referencia

> **Estado: DEMO de interfaz.** Este documento describe la arquitectura objetivo para producción.
> La implementación actual en este repositorio es una **demostración frontend con datos ficticios**.
> NO debe manejar información financiera real hasta completar el plan de seguridad (§10).

Cooperativa San Francisco Javier, INC. — Santiago de los Caballeros, R.D.

---

## 1. Arquitectura general

```
┌────────────────┐    HTTPS     ┌──────────────────────┐      ┌─────────────────────────┐
│  Sitio público │─────────────▶│   API Gateway        │      │ Core financiero de la   │
│  (React/Vite)  │              │  (auth, rate-limit,  │◀────▶│ cooperativa (fuente     │
├────────────────┤              │   WAF, CSRF, logs)   │      │ autorizada de balances) │
│  Portal del    │─────────────▶├──────────────────────┤      └─────────────────────────┘
│  Socio (SPA)   │   Cookies    │  Servicio de Portal  │◀────▶┌─────────────────────────┐
└────────────────┘   HttpOnly   │  (RBAC, auditoría,   │      │ BD del portal           │
                     Secure     │   sesiones, MFA)     │      │ (usuarios, sesiones,    │
                     SameSite   └──────────┬───────────┘      │  solicitudes, docs,     │
                                           │                  │  auditoría)            
                                ┌──────────▼───────────┐      └─────────────────────────┘
                                │ Almacenamiento de    │
                                │ documentos (privado, │
                                │ URLs firmadas)       │
                                └──────────────────────┘
```

**Principio clave:** el portal **no es la fuente oficial de balances**. Los saldos, préstamos y
movimientos se consultan al core financiero a través de una **capa de integración/API interna**
(adaptadores por sistema). Si la cooperativa cambia de core, solo cambia el adaptador.

Flujo de datos: `Frontend → API segura (sesión) → servicios/autorización → adaptador de integración → core financiero`.

## 2. Modelo de datos (resumen)

| Entidad | Campos principales | Relaciones / índices |
|---|---|---|
| `users` | id, username, password_hash (argon2id), mfa_secret, role_id, status | username UNIQUE |
| `members` | id, user_id, member_no, full_name, doc_type, doc_no (cifrado), phone, email, address | user_id FK UNIQUE; member_no UNIQUE |
| `accounts` | id, member_id, product_type, masked_number, currency | (member_id, product_type) índice |
| `savings` | account_id, available_balance, current_balance, last_movement_at | vía integración al core |
| `contributions` | member_id, total_amount, monthly_amount, history[] | member_id FK |
| `loans` | id, member_id, product_type, masked_number, original_amount, outstanding_balance, rate_pct, installment, next_due_date, term_months, installments_paid, installments_remaining, status | (member_id, status) índice |
| `loan_payments` | loan_id, seq, due_date, paid_at, amount, applied_interest, applied_principal | (loan_id, seq) UNIQUE |
| `transactions` | id, account_id, posted_at, description, debit, credit, running_balance | (account_id, posted_at) índice; paginación por cursor |
| `loan_applications` | id, member_id, product_type, amount, term, economic_info(jsonb), status, requested_at, decided_at, officer_id | (member_id, status) índice; status enum: `received, in_review, docs_required, approved, rejected` |
| `application_documents` | id, application_id, file_meta, storage_key, uploaded_by, malware_scan_status | application_id FK |
| `member_documents` | id, member_id, doc_type, title, issued_at, storage_key | (member_id, issued_at) |
| `notifications` | id, member_id, category, title, body, read_at, created_at | (member_id, read_at) índice |
| `sessions` | id, user_id, token_hash, device_info, ip_hash, created_at, expires_at, revoked_at, last_seen_at | (user_id, revoked_at) |
| `audit_logs` | id, actor_user_id, event_type, target_type, target_id, metadata(jsonb, sin secretos), ip_hash, created_at | (actor_user_id, created_at); retención según política |
| `roles` / `permissions` / `role_permissions` | RBAC clásico | mínimo privilegio |

**Políticas de acceso (DB):** toda consulta de datos de socios filtra por el `member_id` derivado de la
sesión **en el servidor**. Nunca se acepta un `memberId` enviado por el navegador (anti-IDOR/BOLA).

## 3. Flujo de autenticación

1. `POST /auth/login` {username, password} → validación + **argon2id** (nunca texto plano; nunca MD5/SHA1).
2. Rate limiting por IP+usuario; **bloqueo progresivo** (ej. 5 fallos → 5 min → 30 min → bloqueo manual).
3. Si MFA activo → `POST /auth/mfa` (TOTP RFC-6238 con app autenticadora; WebAuthn/passkeys como opción
   fuerte; OTP SMS/email solo como respaldo degradado).
4. Sesión: cookie `HttpOnly; Secure; SameSite=Strict` + registro en `sessions` (token hasheado).
5. Expiración absoluta (ej. 8 h) + **inactividad** (ej. 15 min) + revocación por el usuario o un admin.
6. Recuperación de contraseña: enlace de un solo uso, corto vencimiento, invalidado tras uso, notificación al correo.
7. **Step-up auth**: operaciones sensibles (cambio de datos, descarga de estados, solicitar préstamo)
   exigen re-verificación reciente (contraseña o MFA) verificada en servidor.

Estándares/librerías sugeridas (auditadas, no criptografía propia): argon2, `otplib` (TOTP),
`@simplewebauthn` (passkeys), cookies firmadas del framework, OWASP ASVS como referencia.

## 4. Modelo de autorización (RBAC)

| Rol | Alcance |
|---|---|
| `SOCIO` | Solo sus propios recursos (cuentas, préstamos, solicitudes, documentos). |
| `EMPLEADO` | Funciones operativas limitadas según su puesto (sin acceso global a socios). |
| `OFICIAL_CREDITO` | Gestión de solicitudes asignadas/autorizadas; decisiones registradas. |
| `ADMINISTRADOR` | Administración del sistema; acciones críticas requieren segundo aprobador (dual control). |

- Cada endpoint declara el permiso requerido (`require: ["loan:read:own"]`).
- Toda respuesta de datos de socio verifica **propiedad** (resource.owner == session.member).
- Principio de mínimo privilegio; revisiones trimestrales de accesos.

## 5. Threat model básico

| Amenaza | Mitigación |
|---|---|
| Credential stuffing / brute force | Rate limiting, bloqueo progresivo, MFA, alerta de intentos. |
| Secuestro de sesión (XSS/cookie theft) | Cookies HttpOnly+Secure+SameSite, CSP estricta, sanitización de salidas. |
| CSRF | Cookie SameSite=Strict + token anti-CSRF en mutaciones. |
| IDOR/BOLA | Autorización por propiedad en servidor para cada recurso. |
| SQL injection | Consultas parametrizadas/ORM; nunca concatenar SQL. |
| Archivos maliciosos en solicitudes | Allowlist de tipos, límite de tamaño, escaneo antivirus, almacenamiento privado sin ejecución. |
| Exposición de documentos | URLs firmadas de corta duración + verificación de propiedad; sin URLs públicas permanentes. |
| Fugas por logs | Logs sin contraseñas/tokens/OTP; hashes de IP; minimización de datos. |
| Suplantación (phishing) | Educación al socio; la cooperativa nunca pide claves por teléfono/WhatsApp. |

## 6. Arquitectura de API

- `POST /auth/login`, `POST /auth/mfa`, `POST /auth/refresh`, `POST /auth/logout`, `POST /auth/recovery/*`
- `GET /me`, `PATCH /me` (step-up), `POST /me/password`, `POST /me/mfa`, `GET /me/sessions`, `DELETE /me/sessions/:id`
- `GET /accounts`, `GET /accounts/:id/transactions?cursor=&filters=` (paginación por cursor, no offset)
- `GET /loans`, `GET /loans/:id/payments`
- `GET /statements?product=&year=&month=` → devuelve **URL firmada** (vencimiento ~5 min)
- `POST /loan-applications` (multipart para documentos), `GET /loan-applications`, `GET /loan-applications/:id`
- `GET /documents`, `GET /documents/:id/download` (URL firmada)
- `GET /notifications`, `POST /notifications/:id/read`

Convenciones: JSON, errores RFC-7807, versionado (`/v1`), idempotencia en mutaciones críticas,
auditoría automática en mutaciones.

## 7. Estructura del Portal (este repositorio)

```
src/portal/
  lib/auth.tsx        → estado de sesión (DEMO: sessionStorage; PROD: cookies HttpOnly del backend)
  data/mock.ts        → datos ficticios marcados DEMO (reemplazar por cliente de API)
  types.ts            → contrato de tipos espejo del modelo de datos
  components/         → shell (sidebar/bottom-nav), UI (skeletons, chips, modales, toasts)
  pages/              → Login, Dashboard, Productos, Movimientos, Estados,
                        Solicitudes (+ asistente), Documentos, Notificaciones, Perfil/Seguridad
```

Para producción: sustituir `data/mock.ts` por un **cliente de API** con los mismos tipos. Las páginas
no cambian.

## 8. Plan de integración con el sistema financiero

1. Levantar adaptador `CoreAdapter` (interfaz): `getBalances`, `getTransactions`, `getLoans`,
   `getPayments`, `getStatement`, `submitApplication`.
2. Implementar adaptador concreto para el core actual de la cooperativa (API/SQL/archivo plano).
3. Caché corta + revalidación para datos de solo lectura; escrituras siempre contra el core.
4. Conciliación nocturna y alertas de discrepancia.
5. El portal nunca persiste saldos como verdad; solo muestra lo devuelto por el adaptador.

## 9. Estrategia de logs y auditoría

Eventos auditados: login/logout, intentos fallidos, cambio de contraseña/MFA, descargas de documentos,
cambios de datos personales, ciclo de vida de solicitudes, acciones administrativas.
Formato: `{ts, actor, event, target, ip_hash, device, outcome}` — **sin secretos**.
Almacenamiento inmutable (append-only), retención según política regulatoria, SIEM/alertas ante patrones anómalos.

## 10. Plan de despliegue seguro y criterios de salida de DEMO

**Requisitos antes de manejar datos reales:**
- [ ] Backend real con autenticación argon2id + sesiones seguras + MFA.
- [ ] RBAC + autorización por propiedad en cada endpoint (pruebas IDOR).
- [ ] Rate limiting y bloqueo progresivo funcionales.
- [ ] HTTPS obligatorio + cabeceras (CSP estricta, HSTS, X-Content-Type-Options, Referrer-Policy, X-Frame-Options).
- [ ] Auditoría de seguridad externa + pruebas de penetración.
- [ ] Escaneo de dependencias (npm audit / SCA) y SAST en CI.
- [ ] Plan de respuesta a incidentes y backups cifrados.
- [ ] Revisión legal (privacidad, tratamiento de datos, R.D.).
- [ ] Integración verificada con el core financiero en ambiente de pruebas.

**Lo que NO debe publicarse con datos reales sin completar lo anterior: TODO el portal transaccional.**
La demo puede mostrarse internamente con credenciales ficticias, nunca conectada al core.
