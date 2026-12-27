# YESODE IDENTITY — PLAN MAESTRO

**Versión:** 1.0 (Consolidado Definitivo)  
**Fecha:** 25 de diciembre de 2026  
**Responsables:** Filipe Nogueira · Davi Ribeiro  
**Repositorio:** `YesodeDF/identity` (commit auditado: `a460c6c`)  
**Estado:** Fuente única de verdad — consolida las 6 decisiones ejecutivas finales, el Manifiesto de Ingeniería de Yesode, los ADRs 001–017 y la auditoría real del código fuente.

---

## 1. Visión Ejecutiva y Decisiones Cerradas

**Yesode Identity** es la plataforma de **Identidad y Confianza Digital (Identity & Digital Trust Platform)** de Yesode. Dejó atrás la fase de concepción y entra en la fase de **homologación integrada y salida a producción**, preservando el principio de gobernanza centralizada con autonomía de dominio de los productos.

### Las 6 Decisiones Ejecutivas Definitivas (25/12/2026)

| # | Tema | Decisión Oficial |
| :-: | :--- | :--- |
| 1 | **Posicionamiento comercial** | **Uso interno primero, comercialización futura.** |
| 2 | **Orden de integraciones** | **Security Center → Console → Messaging → Portal → Fluxo.** |
| 3 | **Modelo de entrega comercial futuro** | **SaaS multi-tenant con opción de instancia dedicada.** |
| 4 | **Infraestructura inicial** | **OCI actual (`yesode-identity-01`), costo adicional R$ 0, tope de R$ 250/mes para evolución.** |
| 5 | **Release Agent** | **Retomar en enero; desarrollar y validar localmente (VM Hyper-V) hasta entonces.** |
| 6 | **Objetivos iniciales de continuidad** | **SLO 99,5% · RPO 1 hora · RTO 4 horas** *(metas de ingeniería sujetas a validación práctica).* |

> **Independencia tecnológica:** Yesode Identity es 100% independiente y autoral de Yesode, sin incorporación de código ni detalles propietarios de terceros o empleadores.

---

## 2. Arquitectura de Producto — Los Cuatro Pilares + Security Center

El producto está organizado en cuatro pilares técnicos bajo el perfil arquitectónico **Yesode Core** (DDD estratégico/táctico, Clean Architecture, Ports & Adapters, dominios ricos, `TreatWarningsAsErrors=true`), operados por **Security Center**:

1. **Core:** Identidades humanas y de servicio, credenciales, Passkeys/WebAuthn, MFA (TOTP + códigos de recuperación), organizaciones, multi-tenancy, invitaciones, autenticación OAuth 2.1 / OpenID Connect y ciclo de vida de sesiones.
2. **Shield (`Identity.Gateway`):** API Gateway (YARP), **Phantom Token Pattern (ADR-017)**, intercambio mTLS interno de tokens opacos por `at+jwt` de corta duración (≤ 60s), autorización en el borde, revocación en tiempo real vía Valkey Pub/Sub y protección contra abuso.
3. **Trust:** Gestión criptográfica con **OCI Vault / HSM** (claves P-256 no exportables vía `OciRemoteEcdsa`), sobre AES-256 para OpenIddict, mTLS interno con CA privada ECDSA P-256 e identidad de servicios (S2S).
4. **Governance:** Auditoría inmutable con cadena SHA-256 verificable, políticas RBAC/ABAC determinísticas (deny-by-default), elevación temporal de privilegios (JIT), gestión de incidentes, privacidad y cumplimiento.
5. **Security Center (`apps/security-center`):** Panel administrativo dedicado en `security.yesode.com` para operar los cuatro pilares con sesión BFF host-only y protección CSRF.

---

## 3. Stack Tecnológico y Topología de Servicios

- **Backend:** `.NET 10`, OpenIddict `7.10.1`, ASP.NET Core Identity `10.0.16`, YARP `2.3.0`, EF Core (`Yesode.Identity.sln` — 25 proyectos).
- **Frontends:** React 19 + Vite 6 (`apps/account-ui` embebido en `Identity.Server/wwwroot/account/`, `apps/security-center` servido por Nginx).
- **Datos y Caché:** PostgreSQL `16.16` con **3 bases aisladas** (`yesode_identity`, `yesode_identity_auth_customer`, `yesode_identity_auth_admin`), `FORCE ROW LEVEL SECURITY` y matriz de 10 roles least-privilege; Valkey `8.1.13` con ACL.
- **KMS / HSM:** OCI Vault (`sa-saopaulo-1`) con bloqueo de IMDS (`169.254.0.0/16`) y credenciales explícitas montadas solo en los contenedores que requieren acceso.

### Servicios y Exposición en Producción (`yesode-identity-01` — OCI ARM64)

| Contenedor | Bind Local | Dominio Público (Cloudflare Tunnel) | Responsabilidad |
| :--- | :--- | :--- | :--- |
| `identity-server-customer` | `127.0.0.1:8081` | `https://identity.yesode.com` | Realm `customer` (OIDC/OAuth2 + Account UI) |
| `identity-server-admin` | `127.0.0.1:8082` | `https://admin-id.yesode.com` | Realm `admin` (OIDC/OAuth2 Passkey `amr=hwk`) |
| `security-center` | `127.0.0.1:8083` | `https://security.yesode.com/` | SPA administrativa (Nginx) |
| `identity-admin-api` | `127.0.0.1:8084` | `https://security.yesode.com/api/admin/*` | BFF + API administrativa y gobernanza |
| `identity-gateway` | `127.0.0.1:8085` | `https://shield.yesode.com` | Yesode Shield (YARP + Phantom Token Exchange) |
| `identity-worker` | Interno (sin puerto) | — | Outbox transaccional → Yesode Messaging |
| `identity-migrator` | Job efímero | — | Migraciones EF Core + RLS + bootstrap de clientes |

---

## 4. Aislamiento de Realms, Protocolos y Contratos de Token

### Realms Oficiales (ADR-003)
- **Customer Realm (`https://identity.yesode.com`):** Base `yesode_identity_auth_customer`. Clientes previstos: `yesode-portal-bff`, `yesode-identity-outbox`, `yesode-messaging-s2s`. Autenticación humana con MFA (`amr=mfa`, `acr=PasswordPlusTotp` / Passkey).
- **Admin Realm (`https://admin-id.yesode.com`):** Base `yesode_identity_auth_admin`. Clientes previstos: `yesode-security-center-bff`, `yesode-console-bff`. Exige Passkey resistente a phishing (`amr=hwk`, `acr=PhishingResistantPasskey`). Grant `client_credentials` bloqueado en este realm.

### Modelo de Tokens (ADR-005 y ADR-017)
- **Access Token externo:** Reference token opaco (TTL 300s) almacenado exclusivamente en el BFF del cliente (nunca expuesto al navegador).
- **Refresh Token externo:** Reference token opaco (TTL 7 días) con rotación.
- **ID Token:** JWT firmado vía OCI HSM (`ES256`, `kid` = versión activa en OCI Vault).
- **Phantom Token interno (`at+jwt`):** Emitido solo vía canal mTLS interno (`POST :8443/internal/phantom-token/exchange`), TTL máximo de 60s, restringido a la audiencia (`aud`) y alcances efectivos de la ruta en Shield.

### Clientes OAuth/OIDC del Ecosistema

| Client ID | Realm | Tipo / Grant | Redirect URI Oficial | Scopes Principales |
| :--- | :--- | :--- | :--- | :--- |
| `yesode-security-center-bff` | `admin` | Confidential + PKCE (`authorization_code`, `refresh_token`) | `https://security.yesode.com/api/admin/auth/callback` | `openid profile email offline_access` + scopes granulares `admin.*` |
| `yesode-console-bff` | `admin` | Confidential + PKCE (`authorization_code`, `refresh_token`) | `https://console.yesode.com/api/auth/callback` | `openid profile email offline_access console.access console.observatory.* console.crm.* console.internal.os.* console.seo.* console.audit.read` |
| `yesode-portal-bff` | `customer` | Confidential + PKCE (`authorization_code`, `refresh_token`) | `https://portal.yesode.com/api/auth/callback` | `openid profile email offline_access projects.read` |
| `yesode-identity-outbox` | `customer` | Confidential (`client_credentials`) | — | `messaging.send` (`aud: api://yesode-messaging`) |
| `yesode-messaging-s2s` | `customer` | Confidential (`client_credentials`) | — | `messaging.send` (`aud: api://yesode-messaging`) |

---

## 5. Estado Actual Auditado y Brechas P0 para Producción

### Evidencias Verificadas Localmente (`a460c6c`)
- **Build .NET Release:** 25/25 proyectos compilados (`0 warnings`, `0 errors`).
- **Pruebas .NET (locales/in-memory):** 112/112 aprobadas (`UnitTests` 26, `SecurityTests` 75, `IntegrationTests` 6, `ArchitectureTests` 2, `ConformanceTests` 2, `EndToEndTests` 1).
- **Frontends:** `account-ui` (3/3 pruebas + build) y `security-center` (3/3 pruebas + build) aprobados.
- **Infraestructura OCI:** VPS `yesode-identity-01` aprovisionada, 3 bases PostgreSQL + Valkey activos, OCI Vault/HSM validado (7/7 pruebas reales), respaldo Restic + Object Storage probado.

### Bloqueadores P0 Identificados en la Auditoría Real del Código (Obligatorios Antes del Go-Live)

1. **Login interactivo del Admin Realm devuelve `404`:**
   - `ProtocolEndpoints.cs` desafía `/Account/Login`, pero `CustomerLoginEndpoints.cs` devuelve `404` cuando `ActiveRealm != "customer"`, y no existe interfaz WebAuthn (`navigator.credentials`) en `account-ui` ni en `security-center` para completar el login Passkey y volver a `/connect/authorize`.
2. **`SetResources(...)` ausente en `ProtocolEndpoints.cs`:**
   - Los scopes concedidos no se están mapeando a resources (`aud`), dejando `Audiences` vacío y haciendo que `PhantomTokenExchangeValidator` rechace los intercambios con `403 audience_not_authorized`.
3. **Claims ausentes en el Phantom JWT (`PhantomTokenExchangeValidator.cs`):**
   - No propaga `amr` (exigido por `GatewayJwtVerifier` de Console: `amr=hwk`) ni `realm_id` (exigido obligatoriamente por `messaging-api`).
4. **Incompatibilidad de token en `Identity.Worker` → Messaging:**
   - `Identity.Worker` usa `Messaging:BearerToken` estático sin adquirir token vía `client_credentials`, está aislado en la red `--internal` sin acceso a la red `yesode_messaging_identity`, y `/connect/token` emite un token opaco mientras que Messaging exige un JWT firmado con `aud` y `realm_id`.
5. **Desalineación de scopes y config de producción:**
   - `Identity.Migrator` siembra `admin`/`audit.read` para `yesode-security-center-bff`, mientras que `AdminBffAuthEndpoints` exige scopes granulares `admin.*`.
   - `migrate.sh` no ejecuta `--bootstrap-internal-clients=true` ni inyecta `Clients:*Secret`.
   - `appsettings.Production.json` no se monta/copia en los contenedores de `compose.yaml`.
   - `identity-admin-api` carece de `UseForwardedHeaders()`, `AddDataProtection()` persistente, `AdminBff:ClientSecret`/`RedirectUri` y acceso controlado a los stores OpenIddict de ambos realms.
   - `identity-gateway` carece de `PhantomTokens:ExchangeEndpointUrl` (enrutando `customer` y `admin`) y rutas YARP configuradas.
6. **Onboarding Customer y protocolos auxiliares:**
   - Dependencia circular de TOTP (el login exige `TwoFactorEnabled=true`, pero `/auth/customer/mfa/totp/enroll` exige sesión autenticada).
   - `/connect/userinfo` falla en el realm `admin` (consulta `CustomerSessionStore`).
   - `GET /connect/logout` devuelve `400 logout_confirmation_required` sin página de confirmación.

---

## 6. Hoja de Ruta de Entrega y Criterios de Aceptación

### Etapa 1 — Cierre de P0s y Validación Local/ARM64 (Inmediata)
- [ ] Implementar página de autenticación Passkey (WebAuthn) para el Admin Realm con retorno a `ReturnUrl`.
- [ ] Resolver `identity.SetResources(...)` en `ProtocolEndpoints.cs` y propagar `amr` + `realm_id` en el Phantom JWT.
- [ ] Alinear scopes granulares `admin.*` entre `Identity.Migrator` y `Identity.Admin.Api`, corregir `DataProtection`, `ForwardedHeaders` y `appsettings.Production.json` en `compose.yaml`.
- [ ] Corregir onboarding TOTP de Customer y `/connect/userinfo` en el Admin Realm.
- [ ] Implementar adquisición de token S2S en `Identity.Worker` y conectar a la red `yesode_messaging_identity`.
- [ ] Ejecutar `manual-arm64-release.sh` en la VM Hyper-V (`yesode-ci-local-01`): pruebas x64, build de las 6 imágenes `linux/arm64`, SBOM CycloneDX, Trivy (`HIGH/CRITICAL`), firma Cosign y pruebas nativas ARM64.

### Etapa 2 — Go-Live en Producción (Orden Oficial)
1. **Security Center:** Deploy de las 6 imágenes firmadas en `yesode-identity-01`, migraciones en las 3 bases + `--bootstrap-internal-clients=true`, validación completa en navegador (bootstrap Passkey → Security Center → revocación vía Valkey).
2. **Console:** Activar `YESODE_OIDC_ENABLED=true` tras corregir `client_id` duplicado en `/connect/token` y regenerar los bundles de Console.
3. **Messaging:** Validar envío real de correos de confirmación, invitación, recuperación y alertas de seguridad vía Outbox → `messaging-api` → Resend.
4. **Portal & Fluxo:** Integrar `yesode-portal-bff` y `Fluxo` manteniendo los flujos públicos independientes de una indisponibilidad de Identity.

### Etapa 3 — Evolución (A Partir de Enero)
- Retomar homologación de **Yesode Release Agent** (reemplazando la promoción manual).
- Ensayo periódico de Disaster Recovery (restauración de las 3 bases + roles globales + RLS en ambiente aislado validando RPO ≤ 1h y RTO ≤ 4h).
- Preparación comercial multi-tenant (onboarding automatizado de clientes externos, dominios personalizados, SLA comercial).

---

## 7. Registro Consolidado de ADRs

| ADR | Decisión Arquitectónica |
| :--- | :--- |
| ADR-001 / 002 | Modular Monolith (`Yesode Core`) + posesión de protocolo con OpenIddict |
| ADR-003 / 004 | Aislamiento físico de Realms/Issuers y 3 bases PostgreSQL con `FORCE RLS` |
| ADR-005 / 017 | Sesiones BFF host-only + Phantom Token Pattern vía mTLS interno (≤ 60s) |
| ADR-006 / 012 | OCI Vault HSM para firma/sobres + agilidad criptográfica (PQ-ready) |
| ADR-007 / 008 | Autorización determinística RBAC/ABAC + revocación distribuida vía Valkey |
| ADR-009 / 010 | Auditoría inmutable encadenada (SHA-256) + Outbox transaccional + LGPD/retención |
| ADR-011 / 014 | Modelo de costo cero inicial / SLO 99,5% + migraciones aditivas y rollback seguro |
| ADR-013 / 015 / 016 | Delegación de workloads/agentes + evidencias de cumplimiento + distribución de SDKs |
