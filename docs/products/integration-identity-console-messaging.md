# YESODE — PLANO DE INTEGRAÇÃO: IDENTITY ↔ CONSOLE ↔ MESSAGING

**Versão:** 1.0 (Executável)  
**Data:** 25 de dezembro de 2026  
**Base Documental:** [YESODE-IDENTITY-MASTER-PLAN.md](file:///c:/Repos/Me/YESODE-IDENTITY-MASTER-PLAN.md) · [YESODE-MESSAGING-MASTER-PLAN.md](file:///c:/Repos/Me/YESODE-MESSAGING-MASTER-PLAN.md) · [YESODE-MASTER-PLAN.md](file:///c:/Repos/Me/YESODE-MASTER-PLAN.md)  
**Repositórios Alvo:** `YesodeDF/identity` (`a460c6c`) · `YesodeDF/Yesode` (`origin/main: 31612bd`) · `YesodeDF/messaging` (`b43c89e`)  
**Ordem Oficial de Go-Live:** `Security Center` → `Console` → `Messaging (Fase 1)`

---

## 1. Objetivo e Escopo

Conectar em produção, de ponta a ponta e sem lacunas de segurança:
1. **Yesode Console ↔ Yesode Identity (Admin Realm):** Login administrativo via OIDC + PKCE (`S256`) + Passkey resistente a phishing (`amr=hwk`), callback BFF (`/api/auth/callback`), sessão criptografada AES-256-GCM e vínculo explícito 1:1 (`CONSOLE_ADMIN_BINDINGS_JSON`), compatível também com o **Yesode Shield (Gateway / Phantom Token)**.
2. **Yesode Identity ↔ Yesode Messaging (S2S):** Envio real de e-mails transacionais do Identity (confirmação, recuperação de senha, convite administrativo, alertas de segurança, recuperação de passkey) via Outbox → `Identity.Worker` → JWT S2S (`ES256`, `aud=api://yesode-messaging`, `realm_id`) → `messaging-api` (Rust) → `messaging-worker` → Resend Free (cotas 80+20/dia, 3.000/mês) + webhooks Svix.
3. **Fora do escopo bloqueante de hoje (Onda 2):** Migração dos e-mails diretos do Console (Observatory e convites de reunião) para `messaging-api`, logout back-channel distribuído e Messaging Fase 2 (Stalwart/Webmail).

---

## 2. Arquitetura e Fluxos Ponta a Ponta

### Fluxo A — Login & Callback OIDC (Console ↔ Identity Admin Realm)

```mermaid
sequenceDiagram
    autonumber
    participant Browser as Navegador (Admin)
    participant Console as Console BFF (Vercel)<br/>console.yesode.com
    participant IdAdmin as Identity Server Admin (OCI)<br/>admin-id.yesode.com
    participant DBConsole as Neon Postgres<br/>(console_auth)

    Browser->>Console: GET /api/auth/login?returnTo=/
    Console->>DBConsole: INSERT oidc_transactions (txHash, state, nonce, codeVerifier)
    Console-->>Browser: 302 /connect/authorize + cookie __Host-yesode_console_tx
    Browser->>IdAdmin: GET /connect/authorize (PKCE S256, scope=console.*)
    IdAdmin-->>Browser: 302 /Account/AdminLogin?ReturnUrl=/connect/authorize?...
    Browser->>IdAdmin: WebAuthn Passkey (POST /auth/admin/passkey/options + /verify)
    IdAdmin-->>Browser: Cookie __Host-yesode-login (realm=admin, amr=hwk) + redirect ReturnUrl
    Browser->>IdAdmin: GET /connect/authorize (autenticado)
    IdAdmin-->>Browser: 302 https://console.yesode.com/api/auth/callback?code=...&state=...
    Browser->>Console: GET /api/auth/callback
    Console->>DBConsole: DELETE ... RETURNING oidc_transactions (atômico)
    Console->>IdAdmin: POST /connect/token (Basic auth, SEM client_id no body, code_verifier)
    IdAdmin-->>Console: access_token (opaco) + refresh_token + id_token (ES256)
    Console->>IdAdmin: GET /.well-known/jwks.json
    Console->>Console: Valida ES256, iss, aud, nonce, realm=admin, amr=hwk + CONSOLE_ADMIN_BINDINGS_JSON
    Console->>DBConsole: INSERT oidc_sessions (AES-256-GCM, AAD=sessionIdHash)
    Console-->>Browser: 302 / + cookie __Host-yesode_console_session
```

### Fluxo B — Disparo Transacional S2S (Identity ↔ Messaging ↔ Resend)

```mermaid
sequenceDiagram
    autonumber
    participant IdCore as Identity Server / Admin API
    participant Outbox as Postgres (messaging.outbox_messages)
    participant Worker as Identity.Worker (OCI)
    participant IdToken as Identity Token / Shield
    participant MsgAPI as messaging-api (Rust)<br/>yesode_messaging_identity
    participant MsgWorker as messaging-worker (Rust)<br/>yesode_messaging_egress
    participant Resend as Resend API / Webhooks

    IdCore->>Outbox: Enfileira evento transacional na mesma transação
    Worker->>Outbox: Lê lote pendente
    Worker->>IdToken: Obtém JWT S2S (client=yesode-identity-outbox, aud=api://yesode-messaging, realm_id, scope=messaging.send)
    Worker->>MsgAPI: POST /api/v1/messages (Authorization: Bearer <JWT>)
    MsgAPI->>IdToken: Valida assinatura ES256 via IDENTITY_JWKS_URL + iss/aud/realm_id/scope
    MsgAPI->>MsgAPI: Cifra payload AES-256-GCM (AAD=realm_id:message_id) + checa cotas (80+20/dia)
    MsgAPI-->>Worker: 202 Accepted
    MsgWorker->>Resend: POST /emails (HTTPS egress exclusivo)
    Resend-->>MsgAPI: POST /api/v1/webhooks/resend (HMAC Svix via Cloudflare Tunnel)
    MsgAPI->>MsgAPI: Deduplica webhook + atualiza status + redige payload terminal
```

---

## 3. Matriz de Contratos Técnicos (Alinhamento Obrigatório)

| Contrato | Emissor / Cliente | Receptor / Validador | Alinhamento Exigido |
| :--- | :--- | :--- | :--- |
| **Issuer Admin** | `identity-server-admin` | `Console BFF` & `GatewayJwtVerifier` | `https://admin-id.yesode.com` (sem `/` final) |
| **Issuer Customer** | `identity-server-customer` | `messaging-api` (`IDENTITY_ISSUER`) | `https://identity.yesode.com` (sem `/` final) |
| **Client Console** | `Identity.Migrator` (`yesode-console-bff`) | `Console BFF` (`IDENTITY_CONSOLE_CLIENT_ID`) | Confidential + PKCE S256 · `redirect_uri`: `https://console.yesode.com/api/auth/callback` |
| **Auth `/connect/token`** | `Console BFF` (`authBffHandlers.ts`) | OpenIddict (`Identity.Server`) | Usar **somente** `Authorization: Basic` quando `clientSecret` existir (**remover** `client_id` do form body — RFC 6749 §2.3) |
| **Claims ID Token (Console)** | `ProtocolEndpoints.cs` | `OidcCryptoVerifier.ts` | `alg=ES256`, `iss`, `aud=yesode-console-bff`, `sub`, `nonce`, `realm="admin"`, `amr=["hwk"]`, `sid` |
| **Claims Phantom JWT (Console)** | `PhantomTokenExchangeValidator.cs` | `GatewayJwtVerifier.ts` | `typ="at+jwt"`, `alg=ES256`, `aud="yesode-console-api"`, `realm="admin"`, **`amr="hwk"`**, `scope` contendo `console.access` |
| **Claims JWT S2S (Messaging)** | `Identity.Server` / `Shield` | `messaging/crates/infrastructure/src/auth.rs` | `typ="at+jwt"` ou `"JWT"`, `alg=ES256`, `iss="https://identity.yesode.com"`, **`aud="api://yesode-messaging"`**, **`realm_id="<UUID>"`**, `scope` contendo `messaging.send` |
| **JWKS Endpoint** | `Identity.Server` | `Console BFF` & `messaging-api` | Expor chaves ativas OCI HSM em `/.well-known/jwks.json` (e alinhar `SetJsonWebKeySetEndpointUris` no OpenIddict para consistência com discovery) |
| **Templates `v1`** | `Identity.Worker` | `messaging/crates/domain/src/templates` | `email-confirmation`, `password-recovery`, `admin-invite`, `security-alert`, `passkey-recovery` |

---

## 4. Plano de Execução por Fase

### Fase 0 — Sincronização e Baseline de Workspace
1. **Atualizar repositório `Yesode` para `main`:**
   - Hoje `c:\Repos\Me\Yesode` está em `feat/labs-utility-first` (`da53e7a`), atrás de `origin/main` (`31612bd`, PRs #31–#34).
   - Executar `git checkout main && git pull --ff-only origin main` antes de editar qualquer arquivo do Console.
2. **Confirmar clean baseline:**
   - `identity`: `a460c6c` (`main`)
   - `messaging`: `b43c89e` (`main`)
   - `Yesode`: `31612bd` (`main`)

---

### Fase 1 — Correções P0 no `YesodeDF/identity`

| # | Tarefa | Arquivos Alvo | Mudança Concreta |
| :-: | :--- | :--- | :--- |
| **1.1** | **Tela de Login Passkey no Admin Realm (resolve `404`)** | `src/Hosts/Identity.Server/Endpoints/CustomerLoginEndpoints.cs`<br>`src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs`<br>`apps/account-ui` (ou página dedicada em `wwwroot/admin-login/`) | Quando `ActiveRealm == "admin"`, servir página de login Passkey em `/Account/Login` (validando `ReturnUrl` estrito para `/connect/authorize?...`) que execute `POST /auth/admin/passkey/options` → `navigator.credentials.get(...)` → `POST /auth/admin/passkey/verify` e redirecione via `window.location.assign(ReturnUrl)`. |
| **1.2** | **Resolver Resources (`aud`) no OpenIddict** | `src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs` | Em `HandleAuthorizeAsync` e `HandleTokenAsync` (`client_credentials`, `authorization_code`, `refresh_token`), consultar `IOpenIddictScopeManager.ListResourcesAsync(identity.GetScopes())` e chamar `identity.SetResources(resources)` para preencher `aud` (`yesode-console-api`, `api://yesode-messaging`, `api://yesode-portal`). |
| **1.3** | **Propagar `amr` e `realm_id` no Phantom JWT** | `src/Hosts/Identity.Server/Endpoints/PhantomTokenExchangeValidator.cs`<br>`src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs` | Incluir `amr` (ex.: `"hwk"` no realm `admin`) e `realm_id` (UUID) nos metadados validados e na lista de claims do `at+jwt` emitido por `BuildSignedInternalJwtAsync`. |
| **1.4** | **Alinhar JWKS no Discovery** | `src/Hosts/Identity.Server/Program.cs` | Configurar `options.SetJsonWebKeySetEndpointUris("/.well-known/jwks.json")` (ou alinhar o handler customizado) garantindo que discovery e endpoint direto apontem para a mesma chave OCI HSM. |
| **1.5** | **Alinhar escopos do Security Center & Bootstrap de Clientes** | `src/Hosts/Identity.Migrator/Program.cs`<br>`infrastructure/production/scripts/migrate.sh` | Semear todos os escopos granulares `admin.*` em `yesode-security-center-bff`; atualizar `migrate.sh` para suportar `--bootstrap-internal-clients=true` com leitura segura de `Clients:*Secret` via `/run/secrets`. |
| **1.6** | **Corrigir `Identity.Worker` → Messaging S2S** | `src/Hosts/Identity.Worker/Program.cs`<br>`src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs`<br>`infrastructure/production/compose.yaml` | (a) Emitir `realm_id` (UUID do customer realm) e `aud=api://yesode-messaging` para o client `yesode-identity-outbox` (via JWT assinado no `client_credentials` ou troca via Gateway interno); (b) Implementar aquisição e cache de token OAuth2 no `Identity.Worker` (substituindo `Messaging:BearerToken` estático); (c) Conectar `identity-worker` na rede `yesode_messaging_identity` e configurar `Messaging:BaseUrl=http://messaging-api:8090`. |
| **1.7** | **Hardening de Produção no Compose** | `infrastructure/production/compose.yaml`<br>`src/Hosts/Identity.Admin.Api/Program.cs` | Montar `appsettings.Production.json` nos containers; adicionar `UseForwardedHeaders()` e `AddDataProtection()` persistente na `Identity.Admin.Api`; configurar `PhantomTokens:ExchangeEndpointUrl` (suportando roteamento por realm `customer`/`admin`) e rotas YARP no `identity-gateway`. |
| **1.8** | **Testes de Contrato** | `tests/Yesode.Identity.SecurityTests` / `IntegrationTests` | Cobrir: (a) fluxo `authorization_code` + PKCE do `yesode-console-bff` emitindo `aud`, `realm=admin`, `amr=hwk`; (b) Phantom Exchange devolvendo `aud=yesode-console-api` + `amr=hwk`; (c) token S2S do `yesode-identity-outbox` com `aud=api://yesode-messaging`, `realm_id` UUID e `scope=messaging.send`. |

---

### Fase 2 — Correções P0 no `YesodeDF/Yesode` (Console)

| # | Tarefa | Arquivos Alvo | Mudança Concreta |
| :-: | :--- | :--- | :--- |
| **2.1** | **Corrigir envio duplicado de `client_id` no `/connect/token`** | `apps/console/src/auth/bff/authBffHandlers.ts` | Em `handleOidcCallback` e `handleOidcRefresh`: quando `cfg.clientSecret` estiver definido, autenticar **apenas** via `Authorization: Basic` e **não** incluir `client_id` no `URLSearchParams` do body (incluir `client_id` no body somente se `clientSecret` estiver vazio). |
| **2.2** | **Validar Admin Binding e escopo já no Callback e Session** | `apps/console/src/auth/bff/authBffHandlers.ts` | Em `handleOidcCallback`, `handleOidcSession` e `handleOidcRefresh`: verificar `scopes.includes('console.access')`, `resolveAdminBinding(issuer, subject)` e `storage.getActiveAdminById(adminId)` — rejeitando com `403 admin_not_bound` antes de criar/retornar sessão autenticada (elimina loop de `401`). |
| **2.3** | **Ativar Sliding Idle Timeout e Preservar Absolute Timeout** | `apps/console/src/auth/bff/authBffHandlers.ts`<br>`apps/console/src/observatory/infrastructure/security/AdminCookieSessionManager.ts` | Chamar `store.touchIdle(sessionIdHash)` em requests autenticados válidos e **não** estender `expires_at` (absoluto de 8h) durante `/api/auth/refresh` (atualizar apenas `idle_expires_at`). |
| **2.4** | **Fallback de Connection String** | `apps/console/src/auth/bff/authBffHandlers.ts` | Aceitar `process.env.DATABASE_URL \|\| process.env.OBSERVATORY_DATABASE_URL \|\| process.env.POSTGRES_URL` para evitar `500` na Vercel. |
| **2.5** | **Fechar brechas do modo legado (`410 OIDC_ONLY_MODE`)** | `apps/console/src/observatory/infrastructure/http/adminHandler.ts` | Substituir o typo `totp-setup` pelos nomes reais `setup-2fa`, `verify-2fa`, `disable-2fa`, e bloquear também `reset-admin-password`, `create-admin` e `refresh` legado quando `YESODE_OIDC_ENABLED=true`. |
| **2.6** | **Regerar Bundles + Rodar Testes Completos** | `scripts/bundle-api.ts`<br>`apps/console/generated/auth/*.js`<br>`apps/console/api/*.js`<br>`package.json` | Executar `pnpm --filter @yesode/console run build` (atualizando os bundles que ainda estão com `adminId: 1`), incluir `tests/integration/console-auth-router.test.mjs` no script `test` e validar `console-oidc-bff.test.ts`, `console-admin-binding.test.ts` e `console-auth-router.test.mjs`. |

---

### Fase 3 — Correções P0 no `YesodeDF/messaging`

| # | Tarefa | Arquivos Alvo | Mudança Concreta |
| :-: | :--- | :--- | :--- |
| **3.1** | **Roles Least-Privilege + `FORCE ROW LEVEL SECURITY`** | `migrations/0001_initial_schema.sql` (ou nova migration `0002_rls_and_roles.sql`)<br>`infrastructure/production/scripts/provision-infra.sh` | Criar script SQL idempotente para roles `yesode_messaging_api`, `yesode_messaging_worker`, `yesode_messaging_migrator` com grants mínimos; adicionar `FORCE ROW LEVEL SECURITY` nas tabelas multi-realm; completar `provision-infra.sh` para gerar/validar todos os 8 arquivos de `/etc/yesode/messaging/secrets/` e `/etc/yesode/messaging/production.env`. |
| **3.2** | **Graceful Shutdown (`SIGTERM`)** | `crates/messaging-api/src/main.rs`<br>`crates/messaging-worker/src/main.rs` | Ouvir `tokio::signal::unix::SignalKind::terminate()` (além de `ctrl_c()`) em builds Unix para encerrar requisições e batches sem `SIGKILL`. |
| **3.3** | **Configuração Interna de JWKS e Cotas** | `infrastructure/production/.env.example`<br>`crates/infrastructure/src/auth.rs` | Documentar e definir `IDENTITY_JWKS_URL=http://identity-server-customer:8080/.well-known/jwks.json` (com `IDENTITY_ISSUER=https://identity.yesode.com`, `IDENTITY_AUDIENCE=api://yesode-messaging`), adicionar `.error_for_status()` na busca de JWKS e garantir os limites Resend Free (`80` não-crítico + `20` reserva Identity/dia, `3000`/mês). |
| **3.4** | **Corrigir `restore.sh` e `correlate_provider_event`** | `infrastructure/production/scripts/restore.sh`<br>`crates/infrastructure/src/postgres.rs` | Passar `--env-file /opt/yesode/releases/messaging/release.env` no `docker compose up -d` do `restore.sh`; não gravar eventos de sucesso (`email.sent`/`email.delivered`) na coluna `last_error_code`. |
| **3.5** | **Publicar Ingress Seguro para Webhooks Resend** | Configuração Cloudflare Tunnel (`yesode-prod-01`) | Expor **somente** `POST https://messaging.yesode.com/api/v1/webhooks/resend` → `http://127.0.0.1:8090/api/v1/webhooks/resend`; bloquear `/openapi.json`, `/health/*` e `/api/v1/messages` na borda pública. |

---

### Fase 4 — Build ARM64, Deploy Coordenado e Validação End-to-End

1. **Build & Assinatura (VM Hyper-V `yesode-ci-local-01`):**
   - Rodar `manual-arm64-release.sh` para `YesodeDF/identity` (6 imagens `linux/arm64` + SBOM + Trivy + Cosign + `release.env`).
   - Rodar `manual-arm64-release.sh` para `YesodeDF/messaging` (3 imagens `linux/arm64` + SBOM + Trivy + Cosign + `release.env`).
2. **Deploy na VPS (`yesode-identity-01`):**
   - Garantir rede compartilhada `yesode_messaging_identity` criada.
   - Subir `messaging` (`verify-release.sh` → `deploy.sh`, validando `/health/ready`).
   - Executar `migrate.sh` do `identity` nos 3 bancos com `--bootstrap-internal-clients=true` (registrando `yesode-security-center-bff`, `yesode-console-bff`, `yesode-portal-bff`, `yesode-identity-outbox`).
   - Subir os 6 containers do `identity` e validar conectividade interna `identity-worker` → `http://messaging-api:8090/health/ready` e `messaging-api` → `IDENTITY_JWKS_URL`.
3. **Bootstrap do Primeiro Admin & Binding do Console:**
   - Executar cerimônia de bootstrap de Passkey no `admin-id.yesode.com` e validar login no `security.yesode.com`.
   - Capturar o `sub` do usuário admin no `admin-id.yesode.com` e o `id` ativo correspondente em `public.observatory_admin_users` no banco do Console.
   - Configurar `CONSOLE_ADMIN_BINDINGS_JSON` e demais variáveis na Vercel e fazer deploy da `main` do `Yesode`.

---

## 5. Checklist de Variáveis de Ambiente e Segredos (Sanitizado)

### A. Console na Vercel (`console.yesode.com`)
- `YESODE_OIDC_ENABLED=true`
- `DATABASE_URL` (Postgres do Console com permissão `CREATE SCHEMA` para `console_auth`)
- `CONSOLE_SESSION_KEY_B64` (32 bytes aleatórios em Base64)
- `CONSOLE_SESSION_KEY_ID=v1`
- `IDENTITY_ADMIN_ISSUER=https://admin-id.yesode.com`
- `IDENTITY_CONSOLE_CLIENT_ID=yesode-console-bff`
- `IDENTITY_CONSOLE_CLIENT_SECRET` (mesmo segredo provisionado no `Identity.Migrator`)
- `CONSOLE_PUBLIC_ORIGIN=https://console.yesode.com`
- `CONSOLE_API_AUDIENCE=yesode-console-api`
- `CONSOLE_ADMIN_BINDINGS_JSON=[{"issuer":"https://admin-id.yesode.com","subject":"<SUB_ADMIN>","adminId":<ID_ATIVO>}]`
- `OBSERVATORY_ENFORCE_CONSOLE_HOST=true`

### B. Identity na VPS (`yesode-identity-01`)
- `/etc/yesode/identity/production.env`: `REALMS__CUSTOMERISSUER=https://identity.yesode.com`, `REALMS__ADMINISSUER=https://admin-id.yesode.com`, `KMS__PROVIDER=OciVault`, `KMS__REGION=sa-saopaulo-1`, endpoints OCI Crypto/Management, `Messaging__BaseUrl=http://messaging-api:8090`.
- `/etc/yesode/secrets/*` (modo `0400`): connection strings dos 3 bancos + Valkey, chaves OCI HSM, certificados mTLS internos, `Clients__ConsoleSecret`, `Clients__SecurityCenterSecret`, `Clients__IdentityOutboxSecret`.

### C. Messaging na VPS (`yesode-identity-01`)
- `/etc/yesode/messaging/production.env`: `IDENTITY_ISSUER=https://identity.yesode.com`, `IDENTITY_AUDIENCE=api://yesode-messaging`, `IDENTITY_JWKS_URL=http://identity-server-customer:8080/.well-known/jwks.json`.
- `/etc/yesode/messaging/secrets/*`: `postgres_password`, `encryption_key_b64`, `api_database_url`, `worker_database_url`, `migrator_database_url`, `resend_api_key`, `resend_webhook_secret`, `cosign.pub`.

---

## 6. Critérios de Aceite (Definition of Done)

### 1. Console ↔ Identity
- [ ] Acessar `https://console.yesode.com` sem sessão redireciona para `/api/auth/login` → `https://admin-id.yesode.com/connect/authorize` → tela Passkey (sem `404`).
- [ ] Autenticação com Passkey retorna `302` para `https://console.yesode.com/api/auth/callback?code=...&state=...`, troca o código em `/connect/token` com `200`, grava sessão cifrada em `console_auth.oidc_sessions` e abre o painel autenticado.
- [ ] Usuário do `admin-id.yesode.com` **sem** entrada em `CONSOLE_ADMIN_BINDINGS_JSON` é bloqueado com `403` no callback (sem loop de dashboard).
- [ ] Chamadas protegidas (`/api/observatory/admin`, `/api/internal/os`, `/api/seo`) funcionam com sessão BFF e com Bearer Phantom JWT emitido pelo `Identity.Gateway` (`aud=yesode-console-api`, `amr=hwk`).
- [ ] Endpoints legados de senha/2FA no Console retornam `410 OIDC_ONLY_MODE`.

### 2. Identity ↔ Messaging
- [ ] Disparar um fluxo real do Identity (ex.: convite administrativo ou recuperação) cria registro em `messaging.outbox_messages`.
- [ ] `Identity.Worker` obtém JWT S2S válido (`ES256`, `aud=api://yesode-messaging`, `realm_id` UUID, `scope=messaging.send`) e recebe `202 Accepted` de `POST /api/v1/messages`.
- [ ] `messaging-worker` entrega o e-mail real via Resend; webhook Svix em `POST https://messaging.yesode.com/api/v1/webhooks/resend` retorna `200`, atualiza status sem poluir `last_error_code` e redige o payload sensível.
- [ ] `https://messaging.yesode.com/openapi.json` e `/api/v1/messages` estão inacessíveis pela internet pública; container responde a `SIGTERM` com shutdown limpo.

---

## 7. Plano de Rollback Seguro

- **Console:** Em caso de falha no login OIDC após virada, definir `YESODE_OIDC_ENABLED=false` na Vercel restaura imediatamente o fluxo anterior sem perda de dados (tabelas `console_auth.*` são aditivas).
- **Identity & Messaging:** Manter `release.env` anterior salvo em `/opt/yesode/releases/<servico>/release.env.prev`; rollback consiste em restaurar o `release.env.prev` e reexecutar `deploy.sh` (migrations seguem ADR-014 aditivo).
- **Próxima etapa pós-estabilização (Onda 2):** Criar endpoint/adapter S2S para o Console enviar alertas do Observatory e convites de reunião via `Yesode Messaging`, aposentando o uso direto da Resend no Console.
