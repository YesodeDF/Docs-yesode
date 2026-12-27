# YESODE MESSAGING — MASTER PLAN

**Versão:** 1.0 (Consolidado Definitivo)  
**Data:** 25 de dezembro de 2026  
**Responsáveis:** Filipe Nogueira · Davi Ribeiro  
**Repositório:** `YesodeDF/messaging` (commit auditado: `b43c89e`)  
**Perfil Arquitetural:** **Yesode Systems** (Rust 2024 — baixa latência, eficiência extrema de memória/CPU, segurança de memória sem `unsafe`).

---

## 1. Visão de Produto e Posicionamento

O **Yesode Messaging** é um produto independente do ecossistema Yesode, concebido como uma **plataforma de comunicação transacional e e-mail corporativo privado, seguro e administrado pela Yesode**.

Em vez de criar dependência permanente de provedores terceiros, a plataforma adota uma arquitetura hexagonal (Ports & Adapters) na qual provedores externos (como a Resend) são **adaptadores substituíveis**, evoluindo em **duas fases claras**:

1. **Fase 1 — Internal Edition (Imediata · Custo adicional R$ 0/mês):** Motor transacional em Rust hospedado na VPS atual (`yesode-identity-01`) atendendo Identity e produtos internos dentro da cota gratuita da Resend (3 domínios, 100 e-mails/dia, 3.000/mês) + recebimento via Cloudflare Email Routing.
2. **Fase 2 — Private Mail Platform (Evolução Comercial):** Plataforma completa de e-mail corporativo privado para organizações clientes, com motor SMTP/IMAP/JMAP próprio (candidato principal: **Stalwart Community**, licença AGPL-3.0, sem fork), **Trusted Sender Network** (e-mail privado por padrão), webmail premium em React + TypeScript e gestão multi-organização pelo Yesode Console.

---

## 2. Arquitetura Técnica (Yesode Systems — Rust)

### Princípios Obrigatórios
- **Screaming Architecture & DDD:** Separação explícita por fronteira de domínio (`messages`, `templates`, `delivery`, `governance`, `suppressions`, `webhooks`).
- **Segurança de Memória e Rigor Estático:** `unsafe_code = "forbid"`, `clippy::unwrap_used = "deny"`, `clippy::expect_used = "deny"` em todo o workspace Cargo.
- **Criptografia em Repouso:** Payload sensível (`recipient_email` e `variables`) cifrado com **AES-256-GCM** usando AAD vinculado (`"{realm_id}:{message_id}"`) antes da persistência no PostgreSQL, com redação automática para `[REDACTED_AFTER_COMPLETION]` em estados terminais.
- **Sem Redis/broker extra:** Fila persistente transacional no próprio PostgreSQL com `FOR UPDATE SKIP LOCKED` + recuperação de leases expirados (`ADR-001`).

### Estrutura do Workspace (`YesodeDF/messaging`)

| Crate | Papel | Status Atual |
| :--- | :--- | :--- |
| `contracts` | DTOs HTTP, schemas OpenAPI (Utoipa) e contratos de requisição/resposta | Ativo |
| `domain` | Entidades, invariantes, templates (`v1`), estados de entrega e regras de supressão | Ativo |
| `application` | Casos de uso (`EnqueueMessageUseCase`, `GetMessageStatusUseCase`, etc.) e traits/ports | Ativo |
| `infrastructure` | `PgMessagingStore` (SQLx), `Aes256GcmPayloadCipher`, `IdentityJwtVerifier`, `ResendEmailProvider`, `SvixSignatureVerifier` | Ativo |
| `messaging-api` | API HTTP (Axum + Tower), limite `256 KiB`, timeout `15s`, distroless non-root | Ativo |
| `messaging-worker` | Worker assíncrono (Tokio) de processamento da fila e envio HTTPS via Resend | Ativo |
| `messaging-migrator` | Executor dedicado de migrations SQLx antes do start de API/worker | Ativo |
| `mailboxes`, `quotas`, `receiving` | Bibliotecas preparatórias de recebimento/caixas postais (Cloudflare Worker) | Estacionadas (Fase 1.5 / Fase 2) |

---

## 3. Contratos de Segurança, Integração e Endpoints

### Endpoints HTTP Expostos (`messaging-api`, bind `127.0.0.1:8090`)
- `GET /health/live` — Liveness probe (não autenticado).
- `GET /health/ready` — Readiness probe com `SELECT 1` no PostgreSQL (não autenticado).
- `GET /openapi.json` — Especificação OpenAPI (deve permanecer interno, fora do ingress público).
- `POST /api/v1/messages` — Enfileira e-mail transacional (`202 Accepted`). Exige Bearer JWT com escopo `messaging.send` e acesso ao `realm_id`.
- `GET /api/v1/messages/{id}` — Consulta status da entrega. Exige Bearer JWT com `messaging.send` ou `messages.read`.
- `POST /api/v1/webhooks/resend` — Recebe eventos de entrega/bounce/reclamação com validação HMAC Svix (`svix-id`, `svix-timestamp`, `svix-signature`) e deduplicação em `webhooks.webhook_receipts`.

### Contrato de Autenticação com o Yesode Identity
O Messaging atua exclusivamente como **Resource Server S2S** (não possui login OIDC nem callback OIDC):
- **Algoritmos aceitos:** `ES256` e `RS256` exclusivamente (rejeita `HS256` e `none`).
- **Tipo de token (`typ`):** `"at+jwt"`, `"JWT"` ou `"application/at+jwt"`.
- **Claims obrigatórias:**
  - `iss`: deve coincidir com `IDENTITY_ISSUER` (`https://identity.yesode.com`).
  - `aud`: deve coincidir com `IDENTITY_AUDIENCE` (`api://yesode-messaging`).
  - `sub`: sujeito autenticado.
  - `realm_id`: **UUID obrigatório** (ausência retorna `403 Forbidden`).
  - `scope` / `scp`: `messaging.send` (envio) ou `messages.read` (consulta).
- **Proteção contra realm admin:** Tokens com `realm == "admin"` são rejeitados com `403`, exceto quando carregam `delegated_realms` não vazio.
- **Templates `v1` embutidos para o Identity:** `email-confirmation`, `password-recovery`, `admin-invite`, `security-alert`, `passkey-recovery`.

### Endereços Planejados no Ecossistema

| Endereço | Finalidade | Fase |
| :--- | :--- | :-: |
| `messaging.yesode.com` | API de comunicação e webhooks públicos (`/api/v1/webhooks/resend`) | Fase 1 |
| `mail.yesode.com` | Webmail exclusivo da Yesode (React + TypeScript) | Fase 1.5 / 2 |
| `mx.yesode.com` | Recebimento SMTP direto | Fase 2 |
| `smtp.yesode.com` | Submissão SMTP autenticada | Fase 2 |

---

## 4. Isolamento de Redes, Custos e Controle de Cotas (Fase 1)

### Topologia de Redes Docker (`infrastructure/production/compose.yaml`)
- `yesode_messaging_internal` (`--internal`): PostgreSQL 17 Alpine + API + Worker + Migrator (sem acesso à internet).
- `yesode_messaging_identity`: Comunicação S2S restrita entre Identity (`identity-worker` / `identity-gateway`) e `messaging-api`.
- `yesode_messaging_egress`: Saída HTTPS exclusiva do `messaging-worker` para `api.resend.com` (com bloqueio de IMDS `169.254.0.0/16`).

### Governança de Cotas Resend Free (Meta: R$ 0/mês)

| Controle | Limite Definido | Objetivo |
| :--- | :---: | :--- |
| Envio diário não crítico | **80 / dia** | Impedir que notificações comuns esgotem a cota |
| Reserva diária obrigatória para Identity | **20 / dia** | Garantir e-mails críticos (MFA, recuperação, convites) |
| Alerta preventivo mensal | **2.400 / mês** | Aviso antecipado antes do teto gratuito (80%) |
| Teto mensal rígido | **3.000 / mês** | Respeitar plano gratuito da Resend |
| Upgrade automático de plano | **Desabilitado** | Custo adicional zero garantido |

---

## 5. Estado Atual Auditado e Bloqueadores P0 para Produção

### O que já está sólido no repositório (`b43c89e`)
- Imagens multi-stage distroless non-root (`UID 65532`), `read_only: true`, `cap_drop: [ALL]`, `pids_limit: 128`, limites estritos de CPU/RAM (`0.50/256m` API, `0.25/192m` worker).
- Pipeline de release manual ARM64 (`manual-arm64-release.sh`) com SBOM CycloneDX, gate Trivy (`HIGH/CRITICAL`) e assinatura Cosign, além de `verify-release.sh`, `deploy.sh` e `backup.sh` (Restic).
- Criptografia AES-256-GCM com AAD, redação pós-entrega e verificação Svix implementadas.

### Bloqueadores P0 Identificados na Auditoria Real

1. **Roles SQL e segredos incompletos:** `provision-infra.sh` gera apenas 2 dos 8 segredos exigidos pelo `compose.yaml`/`deploy.sh` e **não existe script SQL criando as roles `api`, `worker` e `migrator`**. Além disso, `0001_initial_schema.sql` usa `ENABLE ROW LEVEL SECURITY` sem `FORCE ROW LEVEL SECURITY` (risco de bypass se rodar como owner).
2. **Alinhamento S2S com o Identity:** `Identity.Worker` precisa emitir/obter JWT assinado com `aud=api://yesode-messaging` e `realm_id` (UUID); `messaging-api` precisa documentar e configurar `IDENTITY_JWKS_URL` apontando para o endpoint interno do Identity caso não tenha saída direta à internet.
3. **Ausência de `SIGTERM` graceful shutdown:** `messaging-api` e `messaging-worker` escutam apenas `ctrl_c()` (`SIGINT`), causando `SIGKILL` em deploys Docker.
4. **Ingress público de webhooks:** Falta configuração de Cloudflare Tunnel / reverse proxy expondo **exclusivamente** `POST /api/v1/webhooks/resend` (mantendo `/openapi.json` e `/health/*` privados).
5. **Bug no script de restauração (`restore.sh`):** Invoca `docker compose up -d` sem `--env-file /opt/yesode/releases/messaging/release.env`, deixando os digests das imagens vazios.
6. **Lacunas de hardening (P1 imediato):**
   - Rotação de chave de criptografia (`add_legacy_key`) implementada na biblioteca mas não conectada nos binários.
   - Corridas de concorrência em idempotência (`500` em vez de replay `202`/`409`) e cota global sob `READ COMMITTED`.
   - `GetMessageStatusUseCase` ignora `delegated_realms`.
   - `correlate_provider_event` grava eventos de sucesso (`email.sent`/`email.delivered`) na coluna `last_error_code`.
   - Zero testes automatizados contra PostgreSQL real / `IdentityJwtVerifier` real (CI dispara apenas manualmente via `workflow_dispatch`).

---

## 6. Visão da Fase 2 — Private Mail Platform & Trusted Sender Network

Após estabilizar a Fase 1 em produção, o Messaging evolui para e-mail corporativo privado multi-organização (`yesode.com`, `somosmoven.org`, domínios de clientes):

### Diferencial Competitivo: Trusted Sender Network
Cinco modos configuráveis por caixa postal (padrão: **Private**), sempre combinados com validação criptográfica real de **SPF, DKIM e DMARC**:
- **Private (padrão):** Recebe apenas de remetentes previamente autorizados.
- **Organization:** Membros da mesma organização + remetentes externos autorizados.
- **Partner:** Organizações e domínios parceiros autorizados.
- **Controlled:** Remetentes desconhecidos vão para quarentena aguardando aprovação.
- **Public:** Recebe e-mails externos normalmente com proteção antispam.

### Restrição Crítica de Infraestrutura (Oracle Cloud)
A Oracle Cloud bloqueia por padrão a **porta 25 de saída (SMTP)** em tenancies criadas após junho/2021. A transição para servidor SMTP próprio (Stalwart Community em infraestrutura dedicada) só ocorrerá após:
1. Aprovação de exceção de porta 25 ou adoção de VPS/relay dedicado com rDNS limpo;
2. Comprovação de reputação de IP e entregabilidade real em Gmail e Outlook;
3. Implementação de rotas administrativas + CORS/BFF para gestão de domínios, caixas, aliases, cotas e auditoria pelo **Yesode Console**.
