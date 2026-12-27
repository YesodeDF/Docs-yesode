# YESODE MESSAGING — PLAN MAESTRO

**Versión:** 1.0 (Consolidado Definitivo)  
**Fecha:** 25 de diciembre de 2026  
**Responsables:** Filipe Nogueira · Davi Ribeiro  
**Repositorio:** `YesodeDF/messaging` (commit auditado: `b43c89e`)  
**Perfil Arquitectónico:** **Yesode Systems** (Rust 2024 — baja latencia, eficiencia extrema de memoria/CPU, seguridad de memoria sin `unsafe`).

---

## 1. Visión de Producto y Posicionamiento

**Yesode Messaging** es un producto independiente del ecosistema Yesode, concebido como una **plataforma de comunicación transaccional y correo corporativo privado, seguro y administrado por Yesode**.

En lugar de crear dependencia permanente de proveedores externos, la plataforma adopta una arquitectura hexagonal (Ports & Adapters) en la cual los proveedores externos (como Resend) son **adaptadores sustituibles**, evolucionando en **dos fases claras**:

1. **Fase 1 — Internal Edition (Inmediata · Costo adicional R$ 0/mes):** Motor transaccional en Rust alojado en la VPS actual (`yesode-identity-01`) atendiendo a Identity y productos internos dentro de la cuota gratuita de Resend (3 dominios, 100 correos/día, 3.000/mes) + recepción vía Cloudflare Email Routing.
2. **Fase 2 — Private Mail Platform (Evolución Comercial):** Plataforma completa de correo corporativo privado para organizaciones clientes, con motor SMTP/IMAP/JMAP propio (candidato principal: **Stalwart Community**, licencia AGPL-3.0, sin fork), **Trusted Sender Network** (correo privado por defecto), webmail premium en React + TypeScript y gestión multi-organización mediante Yesode Console.

---

## 2. Arquitectura Técnica (Yesode Systems — Rust)

### Principios Obligatorios
- **Screaming Architecture & DDD:** Separación explícita por frontera de dominio (`messages`, `templates`, `delivery`, `governance`, `suppressions`, `webhooks`).
- **Seguridad de Memoria y Rigor Estático:** `unsafe_code = "forbid"`, `clippy::unwrap_used = "deny"`, `clippy::expect_used = "deny"` en todo el workspace Cargo.
- **Criptografía en Reposo:** Payload sensible (`recipient_email` y `variables`) cifrado con **AES-256-GCM** usando AAD vinculado (`"{realm_id}:{message_id}"`) antes de persistir en PostgreSQL, con redacción automática a `[REDACTED_AFTER_COMPLETION]` en estados terminales.
- **Sin Redis/broker adicional:** Cola persistente transaccional en el propio PostgreSQL con `FOR UPDATE SKIP LOCKED` + recuperación de leases expirados (`ADR-001`).

### Estructura del Workspace (`YesodeDF/messaging`)

| Crate | Rol | Estado Actual |
| :--- | :--- | :--- |
| `contracts` | DTOs HTTP, esquemas OpenAPI (Utoipa) y contratos de petición/respuesta | Activo |
| `domain` | Entidades, invariantes, templates (`v1`), estados de entrega y reglas de supresión | Activo |
| `application` | Casos de uso (`EnqueueMessageUseCase`, `GetMessageStatusUseCase`, etc.) y traits/ports | Activo |
| `infrastructure` | `PgMessagingStore` (SQLx), `Aes256GcmPayloadCipher`, `IdentityJwtVerifier`, `ResendEmailProvider`, `SvixSignatureVerifier` | Activo |
| `messaging-api` | API HTTP (Axum + Tower), límite `256 KiB`, timeout `15s`, distroless non-root | Activo |
| `messaging-worker` | Worker asíncrono (Tokio) de procesamiento de cola y envío HTTPS vía Resend | Activo |
| `messaging-migrator` | Ejecutor dedicado de migraciones SQLx antes de iniciar API/worker | Activo |
| `mailboxes`, `quotas`, `receiving` | Bibliotecas preparatorias de recepción/buzones (Cloudflare Worker) | Estacionadas (Fase 1.5 / Fase 2) |

---

## 3. Contratos de Seguridad, Integración y Endpoints

### Endpoints HTTP Expuestos (`messaging-api`, bind `127.0.0.1:8090`)
- `GET /health/live` — Liveness probe (no autenticado).
- `GET /health/ready` — Readiness probe con `SELECT 1` en PostgreSQL (no autenticado).
- `GET /openapi.json` — Especificación OpenAPI (debe permanecer interno, fuera del ingress público).
- `POST /api/v1/messages` — Encola correo transaccional (`202 Accepted`). Exige Bearer JWT con scope `messaging.send` y acceso al `realm_id`.
- `GET /api/v1/messages/{id}` — Consulta estado de entrega. Exige Bearer JWT con `messaging.send` o `messages.read`.
- `POST /api/v1/webhooks/resend` — Recibe eventos de entrega/bounce/reclamo con validación HMAC Svix (`svix-id`, `svix-timestamp`, `svix-signature`) y deduplicación en `webhooks.webhook_receipts`.

### Contrato de Autenticación con Yesode Identity
Messaging actúa exclusivamente como **Resource Server S2S** (no posee login OIDC ni callback OIDC):
- **Algoritmos aceptados:** `ES256` y `RS256` exclusivamente (rechaza `HS256` y `none`).
- **Tipo de token (`typ`):** `"at+jwt"`, `"JWT"` o `"application/at+jwt"`.
- **Claims obligatorias:**
  - `iss`: debe coincidir con `IDENTITY_ISSUER` (`https://identity.yesode.com`).
  - `aud`: debe coincidir con `IDENTITY_AUDIENCE` (`api://yesode-messaging`).
  - `sub`: sujeto autenticado.
  - `realm_id`: **UUID obligatorio** (ausencia devuelve `403 Forbidden`).
  - `scope` / `scp`: `messaging.send` (envío) o `messages.read` (consulta).
- **Protección contra realm admin:** Tokens con `realm == "admin"` se rechazan con `403`, excepto cuando incluyen `delegated_realms` no vacío.
- **Templates `v1` integrados para Identity:** `email-confirmation`, `password-recovery`, `admin-invite`, `security-alert`, `passkey-recovery`.

### Direcciones Planificadas en el Ecosistema

| Dirección | Finalidad | Fase |
| :--- | :--- | :-: |
| `messaging.yesode.com` | API de comunicación y webhooks públicos (`/api/v1/webhooks/resend`) | Fase 1 |
| `mail.yesode.com` | Webmail exclusivo de Yesode (React + TypeScript) | Fase 1.5 / 2 |
| `mx.yesode.com` | Recepción SMTP directa | Fase 2 |
| `smtp.yesode.com` | Envío SMTP autenticado | Fase 2 |

---

## 4. Aislamiento de Redes, Costos y Control de Cuotas (Fase 1)

### Topología de Redes Docker (`infrastructure/production/compose.yaml`)
- `yesode_messaging_internal` (`--internal`): PostgreSQL 17 Alpine + API + Worker + Migrator (sin acceso a internet).
- `yesode_messaging_identity`: Comunicación S2S restringida entre Identity (`identity-worker` / `identity-gateway`) y `messaging-api`.
- `yesode_messaging_egress`: Salida HTTPS exclusiva de `messaging-worker` hacia `api.resend.com` (con bloqueo de IMDS `169.254.0.0/16`).

### Gobernanza de Cuotas Resend Free (Meta: R$ 0/mes)

| Control | Límite Definido | Objetivo |
| :--- | :---: | :--- |
| Envío diario no crítico | **80 / día** | Evitar que notificaciones comunes agoten la cuota |
| Reserva diaria obligatoria para Identity | **20 / día** | Garantizar correos críticos (MFA, recuperación, invitaciones) |
| Alerta preventiva mensual | **2.400 / mes** | Aviso anticipado antes del tope gratuito (80%) |
| Tope mensual rígido | **3.000 / mes** | Respetar el plan gratuito de Resend |
| Upgrade automático de plan | **Deshabilitado** | Costo adicional cero garantizado |

---

## 5. Estado Actual Auditado y Bloqueadores P0 para Producción

### Lo que ya está sólido en el repositorio (`b43c89e`)
- Imágenes multi-stage distroless non-root (`UID 65532`), `read_only: true`, `cap_drop: [ALL]`, `pids_limit: 128`, límites estrictos de CPU/RAM (`0.50/256m` API, `0.25/192m` worker).
- Pipeline de release manual ARM64 (`manual-arm64-release.sh`) con SBOM CycloneDX, gate Trivy (`HIGH/CRITICAL`) y firma Cosign, además de `verify-release.sh`, `deploy.sh` y `backup.sh` (Restic).
- Criptografía AES-256-GCM con AAD, redacción post-entrega y verificación Svix implementadas.

### Bloqueadores P0 Identificados en la Auditoría Real

1. **Roles SQL y secretos incompletos:** `provision-infra.sh` genera solo 2 de los 8 secretos exigidos por `compose.yaml`/`deploy.sh` y **no existe script SQL creando los roles `api`, `worker` y `migrator`**. Además, `0001_initial_schema.sql` usa `ENABLE ROW LEVEL SECURITY` sin `FORCE ROW LEVEL SECURITY` (riesgo de bypass si corre como owner).
2. **Alineación S2S con Identity:** `Identity.Worker` necesita emitir/obtener un JWT firmado con `aud=api://yesode-messaging` y `realm_id` (UUID); `messaging-api` necesita documentar y configurar `IDENTITY_JWKS_URL` apuntando al endpoint interno de Identity en caso de no tener salida directa a internet.
3. **Ausencia de `SIGTERM` graceful shutdown:** `messaging-api` y `messaging-worker` escuchan solo `ctrl_c()` (`SIGINT`), provocando `SIGKILL` en deploys Docker.
4. **Ingress público de webhooks:** Falta configuración de Cloudflare Tunnel / reverse proxy exponiendo **exclusivamente** `POST /api/v1/webhooks/resend` (manteniendo `/openapi.json` y `/health/*` privados).
5. **Bug en el script de restauración (`restore.sh`):** Invoca `docker compose up -d` sin `--env-file /opt/yesode/releases/messaging/release.env`, dejando los digests de las imágenes vacíos.
6. **Brechas de hardening (P1 inmediato):**
   - Rotación de clave de cifrado (`add_legacy_key`) implementada en la biblioteca pero no conectada en los binarios.
   - Carreras de concurrencia en idempotencia (`500` en lugar de replay `202`/`409`) y cuota global bajo `READ COMMITTED`.
   - `GetMessageStatusUseCase` ignora `delegated_realms`.
   - `correlate_provider_event` registra eventos de éxito (`email.sent`/`email.delivered`) en la columna `last_error_code`.
   - Cero pruebas automatizadas contra PostgreSQL real / `IdentityJwtVerifier` real (CI se dispara solo manualmente vía `workflow_dispatch`).

---

## 6. Visión de la Fase 2 — Private Mail Platform & Trusted Sender Network

Tras estabilizar la Fase 1 en producción, Messaging evoluciona hacia correo corporativo privado multi-organización (`yesode.com`, `somosmoven.org`, dominios de clientes):

### Diferencial Competitivo: Trusted Sender Network
Cinco modos configurables por buzón (predeterminado: **Private**), siempre combinados con validación criptográfica real de **SPF, DKIM y DMARC**:
- **Private (predeterminado):** Recibe únicamente de remitentes previamente autorizados.
- **Organization:** Miembros de la misma organización + remitentes externos autorizados.
- **Partner:** Organizaciones y dominios socios autorizados.
- **Controlled:** Remitentes desconocidos van a cuarentena a la espera de aprobación.
- **Public:** Recibe correos externos normalmente con protección antispam.

### Restricción Crítica de Infraestructura (Oracle Cloud)
Oracle Cloud bloquea por defecto el **puerto 25 de salida (SMTP)** en tenancies creadas después de junio/2021. La transición a servidor SMTP propio (Stalwart Community en infraestructura dedicada) solo ocurrirá después de:
1. Aprobación de excepción de puerto 25 o adopción de VPS/relay dedicado con rDNS limpio;
2. Comprobación de reputación de IP y entregabilidad real en Gmail y Outlook;
3. Implementación de rutas administrativas + CORS/BFF para gestión de dominios, buzones, aliases, cuotas y auditoría desde **Yesode Console**.
