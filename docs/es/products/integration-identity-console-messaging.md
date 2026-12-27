# YESODE — PLAN DE INTEGRACIÓN: IDENTITY ↔ CONSOLE ↔ MESSAGING

**Versión:** 1.0 (Ejecutable)  
**Fecha:** 25 de diciembre de 2026  
**Base Documental:** [YESODE-IDENTITY-MASTER-PLAN.md](file:///c:/Repos/Me/YESODE-IDENTITY-MASTER-PLAN.md) · [YESODE-MESSAGING-MASTER-PLAN.md](file:///c:/Repos/Me/YESODE-MESSAGING-MASTER-PLAN.md) · [YESODE-MASTER-PLAN.md](file:///c:/Repos/Me/YESODE-MASTER-PLAN.md)  
**Repositorios Objetivo:** `YesodeDF/identity` (`a460c6c`) · `YesodeDF/Yesode` (`origin/main: 31612bd`) · `YesodeDF/messaging` (`b43c89e`)  
**Orden Oficial de Go-Live:** `Security Center` → `Console` → `Messaging (Fase 1)`

---

## 1. Objetivo y Alcance

Conectar en producción, de extremo a extremo y sin brechas de seguridad:
1. **Yesode Console ↔ Yesode Identity (Admin Realm):** Login administrativo vía OIDC + PKCE (`S256`) + Passkey resistente a phishing (`amr=hwk`), callback BFF (`/api/auth/callback`), sesión cifrada AES-256-GCM y vínculo explícito 1:1 (`CONSOLE_ADMIN_BINDINGS_JSON`), compatible también con **Yesode Shield (Gateway / Phantom Token)**.
2. **Yesode Identity ↔ Yesode Messaging (S2S):** Envío real de correos transaccionales de Identity (confirmación, recuperación de contraseña, invitación administrativa, alertas de seguridad, recuperación de passkey) vía Outbox → `Identity.Worker` → JWT S2S (`ES256`, `aud=api://yesode-messaging`, `realm_id`) → `messaging-api` (Rust) → `messaging-worker` → Resend Free (cuotas 80+20/día, 3.000/mes) + webhooks Svix.
3. **Fuera del alcance bloqueante de hoy (Ola 2):** Migración de los correos directos de Console (Observatory e invitaciones de reunión) a `messaging-api`, logout back-channel distribuido y Messaging Fase 2 (Stalwart/Webmail).

---

## 2. Arquitectura y Flujos de Extremo a Extremo

### Flujo A — Login & Callback OIDC (Console ↔ Identity Admin Realm)

```mermaid
sequenceDiagram
    autonumber
    participant Browser as "Navegador (Admin)"
    participant Console as "Console BFF (Vercel)"
    participant IdAdmin as "Identity Server Admin (OCI)"
    participant DBConsole as "Neon Postgres (console_auth)"

    Browser->>Console: "GET /api/auth/login?returnTo=/"
    Console->>DBConsole: "INSERT oidc_transactions (txHash, state, nonce, codeVerifier)"
    Console-->>Browser: "302 /connect/authorize + cookie __Host-yesode_console_tx"
    Browser->>IdAdmin: "GET /connect/authorize (PKCE S256, scope=console.*)"
    IdAdmin-->>Browser: "302 /Account/AdminLogin?ReturnUrl=/connect/authorize?..."
    Browser->>IdAdmin: "WebAuthn Passkey (POST /auth/admin/passkey/options + /verify)"
    IdAdmin-->>Browser: "Cookie __Host-yesode-login (realm=admin, amr=hwk) + redirect ReturnUrl"
    Browser->>IdAdmin: "GET /connect/authorize (autenticado)"
    IdAdmin-->>Browser: "302 https://console.yesode.com/api/auth/callback?code=...&state=..."
    Browser->>Console: "GET /api/auth/callback"
    Console->>DBConsole: "DELETE ... RETURNING oidc_transactions (atómico)"
    Console->>IdAdmin: "POST /connect/token (Basic auth, SIN client_id en body, code_verifier)"
    IdAdmin-->>Console: "access_token (opaco) + refresh_token + id_token (ES256)"
    Console->>IdAdmin: "GET /.well-known/jwks.json"
    Console->>Console: "Valida ES256, iss, aud, nonce, realm=admin, amr=hwk + CONSOLE_ADMIN_BINDINGS_JSON"
    Console->>DBConsole: "INSERT oidc_sessions (AES-256-GCM, AAD=sessionIdHash)"
    Console-->>Browser: "302 / + cookie __Host-yesode_console_session"
```

### Flujo B — Envío Transaccional S2S (Identity ↔ Messaging ↔ Resend)

```mermaid
sequenceDiagram
    autonumber
    participant IdCore as "Identity Server / Admin API"
    participant Outbox as "Postgres (messaging.outbox_messages)"
    participant Worker as "Identity.Worker (OCI)"
    participant IdToken as "Identity Token / Shield"
    participant MsgAPI as "messaging-api (Rust)"
    participant MsgWorker as "messaging-worker (Rust)"
    participant Resend as "Resend API / Webhooks"

    IdCore->>Outbox: "Encola evento transaccional en la misma transacción"
    Worker->>Outbox: "Lee lote pendiente"
    Worker->>IdToken: "Obtiene JWT S2S (client=yesode-identity-outbox, aud=api://yesode-messaging, realm_id, scope=messaging.send)"
    Worker->>MsgAPI: "POST /api/v1/messages (Authorization: Bearer <JWT>)"
    MsgAPI->>IdToken: "Valida firma ES256 vía IDENTITY_JWKS_URL + iss/aud/realm_id/scope"
    MsgAPI->>MsgAPI: "Cifra payload AES-256-GCM (AAD=realm_id:message_id) + verifica cuotas (80+20/día)"
    MsgAPI-->>Worker: "202 Accepted"
    MsgWorker->>Resend: "POST /emails (HTTPS egress exclusivo)"
    Resend-->>MsgAPI: "POST /api/v1/webhooks/resend (HMAC Svix vía Cloudflare Tunnel)"
    MsgAPI->>MsgAPI: "Deduplica webhook + actualiza estado + redacta payload terminal"
```

---

## 3. Matriz de Contratos Técnicos (Alineación Obligatoria)

| Contrato | Emisor / Cliente | Receptor / Validador | Alineación Exigida |
| :--- | :--- | :--- | :--- |
| **Issuer Admin** | `identity-server-admin` | `Console BFF` & `GatewayJwtVerifier` | `https://admin-id.yesode.com` (sin `/` final) |
| **Issuer Customer** | `identity-server-customer` | `messaging-api` (`IDENTITY_ISSUER`) | `https://identity.yesode.com` (sin `/` final) |
| **Client Console** | `Identity.Migrator` (`yesode-console-bff`) | `Console BFF` (`IDENTITY_CONSOLE_CLIENT_ID`) | Confidential + PKCE S256 · `redirect_uri`: `https://console.yesode.com/api/auth/callback` |
| **Auth `/connect/token`** | `Console BFF` (`authBffHandlers.ts`) | OpenIddict (`Identity.Server`) | Usar **solamente** `Authorization: Basic` cuando exista `clientSecret` (**eliminar** `client_id` del form body — RFC 6749 §2.3) |
| **Claims ID Token (Console)** | `ProtocolEndpoints.cs` | `OidcCryptoVerifier.ts` | `alg=ES256`, `iss`, `aud=yesode-console-bff`, `sub`, `nonce`, `realm="admin"`, `amr=["hwk"]`, `sid` |
| **Claims Phantom JWT (Console)** | `PhantomTokenExchangeValidator.cs` | `GatewayJwtVerifier.ts` | `typ="at+jwt"`, `alg=ES256`, `aud="yesode-console-api"`, `realm="admin"`, **`amr="hwk"`**, `scope` conteniendo `console.access` |
| **Claims JWT S2S (Messaging)** | `Identity.Server` / `Shield` | `messaging/crates/infrastructure/src/auth.rs` | `typ="at+jwt"` o `"JWT"`, `alg=ES256`, `iss="https://identity.yesode.com"`, **`aud="api://yesode-messaging"`**, **`realm_id="<UUID>"`**, `scope` conteniendo `messaging.send` |
| **JWKS Endpoint** | `Identity.Server` | `Console BFF` & `messaging-api` | Exponer claves activas OCI HSM en `/.well-known/jwks.json` (y alinear `SetJsonWebKeySetEndpointUris` en OpenIddict para consistencia con discovery) |
| **Templates `v1`** | `Identity.Worker` | `messaging/crates/domain/src/templates` | `email-confirmation`, `password-recovery`, `admin-invite`, `security-alert`, `passkey-recovery` |

---

## 4. Plan de Ejecución por Fase

### Fase 0 — Sincronización y Baseline de Workspace
1. **Actualizar repositorio `Yesode` a `main`:**
   - Hoy `c:\Repos\Me\Yesode` está en `feat/labs-utility-first` (`da53e7a`), detrás de `origin/main` (`31612bd`, PRs #31–#34).
   - Ejecutar `git checkout main && git pull --ff-only origin main` antes de editar cualquier archivo de Console.
2. **Confirmar clean baseline:**
   - `identity`: `a460c6c` (`main`)
   - `messaging`: `b43c89e` (`main`)
   - `Yesode`: `31612bd` (`main`)

---

### Fase 1 — Correcciones P0 en `YesodeDF/identity`

| # | Tarea | Archivos Objetivo | Cambio Concreto |
| :-: | :--- | :--- | :--- |
| **1.1** | **Pantalla de Login Passkey en el Admin Realm (resuelve `404`)** | `src/Hosts/Identity.Server/Endpoints/CustomerLoginEndpoints.cs`<br>`src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs`<br>`apps/account-ui` (o página dedicada en `wwwroot/admin-login/`) | Cuando `ActiveRealm == "admin"`, servir página de login Passkey en `/Account/Login` (validando `ReturnUrl` estricto hacia `/connect/authorize?...`) que ejecute `POST /auth/admin/passkey/options` → `navigator.credentials.get(...)` → `POST /auth/admin/passkey/verify` y redirija mediante `window.location.assign(ReturnUrl)`. |
| **1.2** | **Resolver Resources (`aud`) en OpenIddict** | `src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs` | En `HandleAuthorizeAsync` y `HandleTokenAsync` (`client_credentials`, `authorization_code`, `refresh_token`), consultar `IOpenIddictScopeManager.ListResourcesAsync(identity.GetScopes())` y llamar `identity.SetResources(resources)` para completar `aud` (`yesode-console-api`, `api://yesode-messaging`, `api://yesode-portal`). |
| **1.3** | **Propagar `amr` y `realm_id` en el Phantom JWT** | `src/Hosts/Identity.Server/Endpoints/PhantomTokenExchangeValidator.cs`<br>`src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs` | Incluir `amr` (ej.: `"hwk"` en el realm `admin`) y `realm_id` (UUID) en los metadados validados y en la lista de claims del `at+jwt` emitido por `BuildSignedInternalJwtAsync`. |
| **1.4** | **Alinear JWKS en Discovery** | `src/Hosts/Identity.Server/Program.cs` | Configurar `options.SetJsonWebKeySetEndpointUris("/.well-known/jwks.json")` (o alinear el handler personalizado) garantizando que discovery y endpoint directo apunten a la misma clave OCI HSM. |
| **1.5** | **Alinear scopes de Security Center & Bootstrap de Clientes** | `src/Hosts/Identity.Migrator/Program.cs`<br>`infrastructure/production/scripts/migrate.sh` | Sembrar todos los scopes granulares `admin.*` en `yesode-security-center-bff`; actualizar `migrate.sh` para soportar `--bootstrap-internal-clients=true` con lectura segura de `Clients:*Secret` vía `/run/secrets`. |
| **1.6** | **Corregir `Identity.Worker` → Messaging S2S** | `src/Hosts/Identity.Worker/Program.cs`<br>`src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs`<br>`infrastructure/production/compose.yaml` | (a) Emitir `realm_id` (UUID del customer realm) y `aud=api://yesode-messaging` para el client `yesode-identity-outbox` (vía JWT firmado en `client_credentials` o intercambio por Gateway interno); (b) Implementar adquisición y caché de token OAuth2 en `Identity.Worker` (reemplazando `Messaging:BearerToken` estático); (c) Conectar `identity-worker` en la red `yesode_messaging_identity` y configurar `Messaging:BaseUrl=http://messaging-api:8090`. |
| **1.7** | **Hardening de Producción en Compose** | `infrastructure/production/compose.yaml`<br>`src/Hosts/Identity.Admin.Api/Program.cs` | Montar `appsettings.Production.json` en los contenedores; agregar `UseForwardedHeaders()` y `AddDataProtection()` persistente en `Identity.Admin.Api`; configurar `PhantomTokens:ExchangeEndpointUrl` (soportando enrutamiento por realm `customer`/`admin`) y rutas YARP en `identity-gateway`. |
| **1.8** | **Pruebas de Contrato** | `tests/Yesode.Identity.SecurityTests` / `IntegrationTests` | Cubrir: (a) flujo `authorization_code` + PKCE de `yesode-console-bff` emitiendo `aud`, `realm=admin`, `amr=hwk`; (b) Phantom Exchange devolviendo `aud=yesode-console-api` + `amr=hwk`; (c) token S2S de `yesode-identity-outbox` con `aud=api://yesode-messaging`, `realm_id` UUID y `scope=messaging.send`. |

---

### Fase 2 — Correcciones P0 en `YesodeDF/Yesode` (Console)

| # | Tarea | Archivos Objetivo | Cambio Concreto |
| :-: | :--- | :--- | :--- |
| **2.1** | **Corregir envío duplicado de `client_id` en `/connect/token`** | `apps/console/src/auth/bff/authBffHandlers.ts` | En `handleOidcCallback` y `handleOidcRefresh`: cuando `cfg.clientSecret` esté definido, autenticar **únicamente** vía `Authorization: Basic` y **no** incluir `client_id` en `URLSearchParams` del body (incluir `client_id` en el body solo si `clientSecret` está vacío). |
| **2.2** | **Validar Admin Binding y scope ya en Callback y Session** | `apps/console/src/auth/bff/authBffHandlers.ts` | En `handleOidcCallback`, `handleOidcSession` y `handleOidcRefresh`: verificar `scopes.includes('console.access')`, `resolveAdminBinding(issuer, subject)` y `storage.getActiveAdminById(adminId)` — rechazando con `403 admin_not_bound` antes de crear/devolver sesión autenticada (elimina bucle de `401`). |
| **2.3** | **Activar Sliding Idle Timeout y Preservar Absolute Timeout** | `apps/console/src/auth/bff/authBffHandlers.ts`<br>`apps/console/src/observatory/infrastructure/security/AdminCookieSessionManager.ts` | Llamar `store.touchIdle(sessionIdHash)` en peticiones autenticadas válidas y **no** extender `expires_at` (absoluto de 8h) durante `/api/auth/refresh` (actualizar solo `idle_expires_at`). |
| **2.4** | **Fallback de Connection String** | `apps/console/src/auth/bff/authBffHandlers.ts` | Aceptar `process.env.DATABASE_URL \|\| process.env.OBSERVATORY_DATABASE_URL \|\| process.env.POSTGRES_URL` para evitar `500` en Vercel. |
| **2.5** | **Cerrar brechas del modo legado (`410 OIDC_ONLY_MODE`)** | `apps/console/src/observatory/infrastructure/http/adminHandler.ts` | Reemplazar el typo `totp-setup` por los nombres reales `setup-2fa`, `verify-2fa`, `disable-2fa`, y bloquear también `reset-admin-password`, `create-admin` y `refresh` legado cuando `YESODE_OIDC_ENABLED=true`. |
| **2.6** | **Regenerar Bundles + Ejecutar Pruebas Completas** | `scripts/bundle-api.ts`<br>`apps/console/generated/auth/*.js`<br>`apps/console/api/*.js`<br>`package.json` | Ejecutar `pnpm --filter @yesode/console run build` (actualizando los bundles que aún están con `adminId: 1`), incluir `tests/integration/console-auth-router.test.mjs` en el script `test` y validar `console-oidc-bff.test.ts`, `console-admin-binding.test.ts` y `console-auth-router.test.mjs`. |

---

### Fase 3 — Correcciones P0 en `YesodeDF/messaging`

| # | Tarea | Archivos Objetivo | Cambio Concreto |
| :-: | :--- | :--- | :--- |
| **3.1** | **Roles Least-Privilege + `FORCE ROW LEVEL SECURITY`** | `migrations/0001_initial_schema.sql` (o nueva migración `0002_rls_and_roles.sql`)<br>`infrastructure/production/scripts/provision-infra.sh` | Crear script SQL idempotente para roles `yesode_messaging_api`, `yesode_messaging_worker`, `yesode_messaging_migrator` con grants mínimos; agregar `FORCE ROW LEVEL SECURITY` en las tablas multi-realm; completar `provision-infra.sh` para generar/validar los 8 archivos de `/etc/yesode/messaging/secrets/` y `/etc/yesode/messaging/production.env`. |
| **3.2** | **Graceful Shutdown (`SIGTERM`)** | `crates/messaging-api/src/main.rs`<br>`crates/messaging-worker/src/main.rs` | Escuchar `tokio::signal::unix::SignalKind::terminate()` (además de `ctrl_c()`) en builds Unix para cerrar peticiones y batches sin `SIGKILL`. |
| **3.3** | **Configuración Interna de JWKS y Cuotas** | `infrastructure/production/.env.example`<br>`crates/infrastructure/src/auth.rs` | Documentar y definir `IDENTITY_JWKS_URL=http://identity-server-customer:8080/.well-known/jwks.json` (con `IDENTITY_ISSUER=https://identity.yesode.com`, `IDENTITY_AUDIENCE=api://yesode-messaging`), agregar `.error_for_status()` en la consulta de JWKS y garantizar los límites Resend Free (`80` no crítico + `20` reserva Identity/día, `3000`/mes). |
| **3.4** | **Corregir `restore.sh` y `correlate_provider_event`** | `infrastructure/production/scripts/restore.sh`<br>`crates/infrastructure/src/postgres.rs` | Pasar `--env-file /opt/yesode/releases/messaging/release.env` en el `docker compose up -d` de `restore.sh`; no registrar eventos de éxito (`email.sent`/`email.delivered`) en la columna `last_error_code`. |
| **3.5** | **Publicar Ingress Seguro para Webhooks Resend** | Configuración Cloudflare Tunnel (`yesode-prod-01`) | Exponer **solamente** `POST https://messaging.yesode.com/api/v1/webhooks/resend` → `http://127.0.0.1:8090/api/v1/webhooks/resend`; bloquear `/openapi.json`, `/health/*` y `/api/v1/messages` en el borde público. |

---

### Fase 4 — Build ARM64, Deploy Coordinado y Validación End-to-End

1. **Build & Firma (VM Hyper-V `yesode-ci-local-01`):**
   - Ejecutar `manual-arm64-release.sh` para `YesodeDF/identity` (6 imágenes `linux/arm64` + SBOM + Trivy + Cosign + `release.env`).
   - Ejecutar `manual-arm64-release.sh` para `YesodeDF/messaging` (3 imágenes `linux/arm64` + SBOM + Trivy + Cosign + `release.env`).
2. **Deploy en la VPS (`yesode-identity-01`):**
   - Garantizar que la red compartida `yesode_messaging_identity` esté creada.
   - Levantar `messaging` (`verify-release.sh` → `deploy.sh`, validando `/health/ready`).
   - Ejecutar `migrate.sh` de `identity` en las 3 bases con `--bootstrap-internal-clients=true` (registrando `yesode-security-center-bff`, `yesode-console-bff`, `yesode-portal-bff`, `yesode-identity-outbox`).
   - Levantar los 6 contenedores de `identity` y validar conectividad interna `identity-worker` → `http://messaging-api:8090/health/ready` y `messaging-api` → `IDENTITY_JWKS_URL`.
3. **Bootstrap del Primer Admin & Binding de Console:**
   - Ejecutar ceremonia de bootstrap de Passkey en `admin-id.yesode.com` y validar login en `security.yesode.com`.
   - Capturar el `sub` del usuario admin en `admin-id.yesode.com` y el `id` activo correspondiente en `public.observatory_admin_users` en la base de datos de Console.
   - Configurar `CONSOLE_ADMIN_BINDINGS_JSON` y demás variables en Vercel y desplegar `main` de `Yesode`.

---

## 5. Checklist de Variables de Entorno y Secretos (Sanitizado)

### A. Console en Vercel (`console.yesode.com`)
- `YESODE_OIDC_ENABLED=true`
- `DATABASE_URL` (Postgres de Console con permiso `CREATE SCHEMA` para `console_auth`)
- `CONSOLE_SESSION_KEY_B64` (32 bytes aleatorios en Base64)
- `CONSOLE_SESSION_KEY_ID=v1`
- `IDENTITY_ADMIN_ISSUER=https://admin-id.yesode.com`
- `IDENTITY_CONSOLE_CLIENT_ID=yesode-console-bff`
- `IDENTITY_CONSOLE_CLIENT_SECRET` (mismo secreto aprovisionado en `Identity.Migrator`)
- `CONSOLE_PUBLIC_ORIGIN=https://console.yesode.com`
- `CONSOLE_API_AUDIENCE=yesode-console-api`
- `CONSOLE_ADMIN_BINDINGS_JSON=[{"issuer":"https://admin-id.yesode.com","subject":"<SUB_ADMIN>","adminId":<ID_ATIVO>}]`
- `OBSERVATORY_ENFORCE_CONSOLE_HOST=true`

### B. Identity en la VPS (`yesode-identity-01`)
- `/etc/yesode/identity/production.env`: `REALMS__CUSTOMERISSUER=https://identity.yesode.com`, `REALMS__ADMINISSUER=https://admin-id.yesode.com`, `KMS__PROVIDER=OciVault`, `KMS__REGION=sa-saopaulo-1`, endpoints OCI Crypto/Management, `Messaging__BaseUrl=http://messaging-api:8090`.
- `/etc/yesode/secrets/*` (modo `0400`): connection strings de las 3 bases + Valkey, claves OCI HSM, certificados mTLS internos, `Clients__ConsoleSecret`, `Clients__SecurityCenterSecret`, `Clients__IdentityOutboxSecret`.

### C. Messaging en la VPS (`yesode-identity-01`)
- `/etc/yesode/messaging/production.env`: `IDENTITY_ISSUER=https://identity.yesode.com`, `IDENTITY_AUDIENCE=api://yesode-messaging`, `IDENTITY_JWKS_URL=http://identity-server-customer:8080/.well-known/jwks.json`.
- `/etc/yesode/messaging/secrets/*`: `postgres_password`, `encryption_key_b64`, `api_database_url`, `worker_database_url`, `migrator_database_url`, `resend_api_key`, `resend_webhook_secret`, `cosign.pub`.

---

## 6. Criterios de Aceptación (Definition of Done)

### 1. Console ↔ Identity
- [ ] Acceder a `https://console.yesode.com` sin sesión redirige a `/api/auth/login` → `https://admin-id.yesode.com/connect/authorize` → pantalla Passkey (sin `404`).
- [ ] La autenticación con Passkey devuelve `302` hacia `https://console.yesode.com/api/auth/callback?code=...&state=...`, intercambia el código en `/connect/token` con `200`, guarda sesión cifrada en `console_auth.oidc_sessions` y abre el panel autenticado.
- [ ] Un usuario de `admin-id.yesode.com` **sin** entrada en `CONSOLE_ADMIN_BINDINGS_JSON` es bloqueado con `403` en el callback (sin bucle de dashboard).
- [ ] Las llamadas protegidas (`/api/observatory/admin`, `/api/internal/os`, `/api/seo`) funcionan con sesión BFF y con Bearer Phantom JWT emitido por `Identity.Gateway` (`aud=yesode-console-api`, `amr=hwk`).
- [ ] Los endpoints legados de contraseña/2FA en Console devuelven `410 OIDC_ONLY_MODE`.

### 2. Identity ↔ Messaging
- [ ] Disparar un flujo real de Identity (ej.: invitación administrativa o recuperación) crea un registro en `messaging.outbox_messages`.
- [ ] `Identity.Worker` obtiene un JWT S2S válido (`ES256`, `aud=api://yesode-messaging`, `realm_id` UUID, `scope=messaging.send`) y recibe `202 Accepted` de `POST /api/v1/messages`.
- [ ] `messaging-worker` entrega el correo real vía Resend; el webhook Svix en `POST https://messaging.yesode.com/api/v1/webhooks/resend` devuelve `200`, actualiza el estado sin contaminar `last_error_code` y redacta el payload sensible.
- [ ] `https://messaging.yesode.com/openapi.json` y `/api/v1/messages` son inaccesibles desde internet público; el contenedor responde a `SIGTERM` con shutdown limpio.

---

## 7. Plan de Rollback Seguro

- **Console:** En caso de fallo en el login OIDC tras el cambio, definir `YESODE_OIDC_ENABLED=false` en Vercel restaura inmediatamente el flujo anterior sin pérdida de datos (las tablas `console_auth.*` son aditivas).
- **Identity & Messaging:** Mantener `release.env` anterior guardado en `/opt/yesode/releases/<servicio>/release.env.prev`; el rollback consiste en restaurar `release.env.prev` y reejecutar `deploy.sh` (las migraciones siguen ADR-014 aditivo).
- **Siguiente etapa post-estabilización (Ola 2):** Crear endpoint/adapter S2S para que Console envíe alertas de Observatory e invitaciones de reunión vía `Yesode Messaging`, retirando el uso directo de Resend en Console.
