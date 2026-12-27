# YESODE — PLAN MAESTRO GENERAL DE LA EMPRESA

**Versión:** 1.0 (Consolidado Definitivo)  
**Fecha:** 25 de diciembre de 2026  
**Liderazgo:** Filipe Nogueira · Davi Ribeiro  
**Alcance:** Visión institucional, Manifiesto de Ingeniería (v0.2.0 + perfil Systems), Arquitectura del Ecosistema de Productos, Infraestructura Oficial, Gobernanza de Seguridad, Modelo Financiero y Hoja de Ruta Consolidada.

---

## 1. Identidad Institucional y Filosofía

**Yesode** es una empresa de ingeniería de software orientada a la construcción de **productos propietarios de alta confiabilidad** y **soluciones a medida para clientes**, sustentada por infraestructura propia de identidad, seguridad, comunicación y observabilidad.

> **Filosofía Central de Yesode:**  
> *Orientada al negocio. Gobernada por la arquitectura. Comprobada por pruebas. Mejorada por métricas. Comprometida con la seguridad, el rendimiento y la simplicidad.*

### Principio Estructural del Ecosistema
**Gobernanza centralizada, protección distribuida y autonomía de dominio.**  
Cada producto mantiene su propia base de datos, reglas de negocio y ciclo de entrega. **Identity** centraliza personas, credenciales y vínculos; **Shield** aplica políticas en la frontera de las APIs; **Console** administra organizaciones y operación; **Observatory** monitorea la salud de forma independiente. Una indisponibilidad de Identity **nunca** puede derribar el sitio institucional, las herramientas públicas de Labs ni los flujos públicos de Fluxo.

---

## 2. Yesode Engineering Manifesto (Consolidado)

Consolidado a partir de las **62 decisiones de ingeniería** alineadas entre Filipe Nogueira y Davi Ribeiro (v0.2.0, con evolución hacia el perfil *Yesode Systems*).

### Los 10 Principios Fundamentales
1. **El negocio va antes que la tecnología:** La arquitectura representa el problema resuelto, no el framework adoptado.
2. **El dominio protege sus propias reglas:** Los comportamientos y las invariantes viven en el modelo responsable de ellos.
3. **La infraestructura es un detalle:** Las reglas de negocio en el Core no dependen de la persistencia, el transporte ni los proveedores.
4. **La simplicidad es intencional:** Ninguna abstracción existe sin una responsabilidad real y verificable.
5. **Las dependencias respetan fronteras:** Los módulos son cohesivos, desacoplados y se comunican mediante contratos explícitos.
6. **La seguridad nace con el código:** La seguridad y la privacidad son requisitos nativos, nunca etapas posteriores.
7. **Las pruebas forman parte de la arquitectura:** Los comportamientos críticos deben ser reproducibles y verificables.
8. **El código es comunicación:** Inglés en el código, claridad en la nomenclatura y documentación interna en portugués.
9. **El software necesita ser operable:** Observable, mantenible, con respaldo probado y recuperable según el riesgo.
10. **La calidad no depende del autor:** Humanos y agentes de IA obedecen exactamente los mismos criterios y Quality Gates.

### Los Tres Perfiles Arquitectónicos Oficiales

| Perfil | Cuándo Usar | Pilares Técnicos | Ejemplos en Yesode |
| :--- | :--- | :--- | :--- |
| **Yesode Core** | Dominios complejos o **cualquier riesgo crítico** (identidad, seguridad, dinero) | DDD estratégico/táctico, Clean Architecture, Ports & Adapters, Aggregate Roots, Value Objects, Domain Events, pruebas de arquitectura | `Yesode Identity`, futuro `Payments` |
| **Yesode Lean** | Productos de negocio pragmáticos, CRUDs, MVPs y entrega rápida | Vertical Slices por caso de uso, persistencia directa, validaciones explícitas, Clean Code, SOLID, pruebas de integración/E2E | `Console`, `Portal`, `Labs`, `Site`, `Fluxo` |
| **Yesode Systems** | Componentes técnicos especializados de alta eficiencia y latencia predecible | Rust (Tokio, Axum, Tower, SQLx, Rustls, Tracing), cero `unsafe`, decisión orientada por benchmarks (p50/p95/p99, RAM, CPU, costo/millón) | `Yesode Messaging`, agentes/daemons críticos |

> **Regla de decisión Core vs. Lean:** Un único factor de riesgo crítico (movimiento financiero o gestión de identidad/acceso) ya justifica **Yesode Core**, incluso con pocos casos de uso. Además, los Vertical Slices en la capa `Application` del Core están permitidos.

---

## 3. Portafolio y Arquitectura del Ecosistema Yesode

| Producto / Componente | Rol en el Ecosistema | Dominio / Acceso | Stack & Hosting | Estado Actual |
| :--- | :--- | :--- | :--- | :--- |
| **Yesode Identity** | Personas, SSO, Passkeys/MFA, sesiones, organizaciones, HSM, gobernanza | `identity.yesode.com` · `admin-id.yesode.com` · `security.yesode.com` | .NET 10 + OpenIddict + React 19 · OCI ARM64 (Docker) | Código avanzado (112/112 pruebas locales); P0s de login Admin, `SetResources` y validación live pendientes |
| **Yesode Shield** | API Gateway, Phantom Tokens (≤ 60s), políticas de borde, revocación | `shield.yesode.com` | .NET 10 + YARP + Valkey · OCI ARM64 | Implementado; pendiente config YARP/mTLS y validación live |
| **Yesode Messaging** | Correo transaccional S2S (Fase 1) y correo corporativo privado (Fase 2) | `messaging.yesode.com` (futuro `mail.yesode.com`) | Rust (Axum/Tokio/SQLx) + Postgres 17 + Resend · OCI ARM64 | Core Rust listo; pendiente roles SQL/RLS, `SIGTERM`, ingress webhook y S2S live |
| **Yesode Console** | Administración empresarial, Observatory, CRM, Internal OS, SEO | `console.yesode.com` | React/Vite + Vercel Functions + Neon/Postgres | PRs #31–#34 fusionados en `origin/main` (OIDC BFF + Admin Binding); pendiente fixes P0 y rebuild de bundles |
| **Yesode Portal** | Área de clientes y gestión de proyectos contratados | `portal.yesode.com` | Monorepo `Yesode` (Vercel) | Esperando finalización de Identity/Console para integración OIDC |
| **Yesode Site & Labs** | Sitio institucional y herramientas públicas gratuitas | `yesode.com` · `labs.yesode.com` | Monorepo `Yesode` (Vercel) | En producción; mantienen operación pública independiente de Identity |
| **Fluxo by Yesode** | Gestión operativa y agendamientos | `fluxo.yesode.com` | Cloudflare Tunnel + Turnstile | Ruta y DNS configurados; integración con Identity en la ola 5 |
| **Yesode Release Agent** | Validación independiente, SBOM, Trivy, Cosign y promoción de releases | VPS dedicada (`yesode-release-agent-01`) | Contenedorizado + GitHub App | Retoma planificada para **enero**; hasta entonces, release manual vía VM Hyper-V |
| **Proyectos de Clientes** | `Moven` (`somosmoven.org`), `See You`, `Awake Decor`, etc. | Dominios de los clientes | Aislados por cliente | `Moven` y `See You` tienen correcciones de seguridad locales priorizadas antes de cualquier migración |

---

## 4. Infraestructura Oficial, Redes y Seguridad

La infraestructura de Yesode está diseñada desde el día 1 para ser **cloud-agnostic y portable** (Docker Compose, PostgreSQL, Cloudflare Tunnel, Restic, GHCR ARM64/AMD64, OpenTelemetry).

### Inventario de Infraestructura Actual

| Recurso | Especificación | Función |
| :--- | :--- | :--- |
| **VPS Principal (`yesode-identity-01`)** | Oracle Cloud (OCI) São Paulo · ARM64 · 2 OCPUs · 12 GB RAM · 50 GB SSD · Ubuntu 24.04 LTS | Aloja Identity (6 contenedores), PostgreSQL 16 (3 bases), Valkey 8 y Messaging Fase 1 |
| **VPS Release Agent (`yesode-release-agent-01`)** | OCI · acceso privado vía Bastion (`YesodeReleaseBastion`) | Validación independiente y promoción de releases (retoma en enero) |
| **VM Local de CI (`yesode-ci-local-01`)** | Hyper-V (Windows 11 Pro) · Ubuntu Server 24.04 LTS · 16 vCPUs disponibles / 6–12 vCPUs · 12 GB RAM · 80 GB | Build, pruebas x64, cross-build ARM64, SBOM, Trivy y firma Cosign sin depender de minutos de GitHub Actions |
| **Borde, DNS & Acceso** | Cloudflare DNS, WAF, TLS, Turnstile, Zero Trust & Cloudflare Tunnel (`yesode-prod-01`) | Cero puertos públicos expuestos en la VPS; SSH administrativo privado |
| **HSM & Secretos** | OCI Vault (`sa-saopaulo-1`) + `/run/secrets` (`0400`, non-root) + bloqueo de IMDS (`169.254.0.0/16`) | Claves de firma P-256 no exportables y sobres AES-256 |
| **Respaldos & DR** | Restic cifrado → OCI Object Storage (`yesode-production-backups`) | Respaldo diario validado; meta de restauración mensual de las 3 bases + roles globales |
| **Front-end & BFF Web** | Vercel (Console, Site, Portal, Labs) + Neon PostgreSQL | CDN global y funciones serverless dentro del presupuesto Hobby/Pro |

### Controles Obligatorios de Seguridad
- Usuarios administrativos individuales (`filipe`, `davi`), SSH exclusivamente por clave, firewall restrictivo, AppArmor activo y actualizaciones automáticas.
- Contenedores **non-root**, `read_only: true`, `cap_drop: [ALL]`, `no-new-privileges`, límites de CPU/RAM/PIDs e imágenes fijadas por **SHA-256 digest** en GHCR.
- Aislamiento estricto de redes Docker (`--internal` para bases/Valkey, redes dedicadas por frontera S2S y egress controlado).

---

## 5. Gobernanza Financiera y Continuidad Operacional

### Política de Costos
- **Fase actual (Go-Live):** **Costo adicional R$ 0/mes**, utilizando OCI Always Free (ARM64), Cloudflare Free/Zero Trust Free, Resend Free (con hard-caps internos 80+20/día y 3.000/mes), Vercel y VM local Hyper-V para CI.
- **Tope aprobado para evolución:** **Hasta R$ 250/mes** cuando el tráfico, la redundancia o la comercialización exijan expansión (ej.: upgrade de VPS paga, base gestionada dedicada o servidor exclusivo para Messaging Fase 2).
- **Riesgo monitoreado:** Política de Oracle Cloud de recuperación de instancias Always Free inactivas por 7 días — mitigada por monitoreo activo (Observatory) y plan de migración cloud-agnostic listo.

### Objetivos Iniciales de Continuidad (SLOs de Ingeniería)
- **Disponibilidad (SLO):** `99,5%`
- **RPO (pérdida máxima de datos):** `1 hora` *(exige respaldos incrementales/WAL archiving además del dump diario)*
- **RTO (tiempo máximo de recuperación):** `4 horas`
- **Validación:** Metas sujetas a comprobación práctica en ensayo de restauración aislada (3 bases PostgreSQL + roles + RLS + secretos).

---

## 6. Hoja de Ruta Estratégica Consolidada

### Ola 0 — Seguridad de Emergencia y Desbloqueo de Producción (Ahora)
1. Cerrar vulnerabilidades locales priorizadas en proyectos de clientes (`Moven` BFLA en endpoints admin; revisión de secretos en `See You`).
2. Resolver los bloqueadores P0 de integración **Identity ↔ Console ↔ Messaging**:
   - Pantalla WebAuthn/Passkey en el Admin Realm de Identity;
   - `SetResources(...)` + propagación de `amr`/`realm_id` en el Phantom JWT;
   - Corrección de `/connect/token` (`Basic` vs `client_id`), binding en el callback y rebuild de bundles en Console (`Yesode@main`);
   - Token S2S en `Identity.Worker` + roles SQL (`FORCE RLS`), `SIGTERM` e ingress de webhooks en Messaging.
3. Ejecutar release manual ARM64 completo (pruebas, SBOM, Trivy, Cosign) y levantar **Security Center + Identity + Console + Messaging Fase 1**.

### Ola 1 — Consolidación del Ecosistema Interno (Corto Plazo)
1. **Orden oficial de integraciones:** `Security Center` → `Console` → `Messaging` → `Portal` → `Fluxo`.
2. Migrar el envío de correos de Console (Observatory e invitaciones) desde Resend directo hacia `Yesode Messaging`.
3. Validar ensayo completo de Disaster Recovery (RPO ≤ 1h, RTO ≤ 4h) y auditoría de aislamiento entre `Fluxo` e `Identity`.

### Ola 2 — Automatización, Estándares y Escala (A Partir de Enero)
1. Retomar y homologar **Yesode Release Agent** en la VPS dedicada, eliminando la promoción manual.
2. Ratificar el **Yesode Engineering Manifesto** con Davi Ribeiro, crear `YesodeDF/engineering-standards` (plantillas, Quality Gates, políticas ejecutables) y publicar `docs.yesode.com`.
3. Iniciar **Yesode Messaging Fase 2** (Stalwart Community + Trusted Sender Network + Webmail `mail.yesode.com`) y preparación comercial multi-tenant de **Yesode Identity** (SaaS + opción dedicada).
