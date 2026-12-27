# YESODE IDENTITY — MASTER PLAN

**Versão:** 1.0 (Consolidado Definitivo)  
**Data:** 25 de dezembro de 2026  
**Responsáveis:** Filipe Nogueira · Davi Ribeiro  
**Repositório:** `YesodeDF/identity` (commit auditado: `a460c6c`)  
**Status:** Fonte única de verdade — consolida as 6 decisões executivas finais, o Manifesto de Engenharia da Yesode, os ADRs 001–017 e a auditoria real do código-fonte.

---

## 1. Visão Executiva e Decisões Fechadas

O **Yesode Identity** é a plataforma de **Identidade e Confiança Digital (Identity & Digital Trust Platform)** da Yesode. Ele deixou a fase de concepção e entra na fase de **homologação integrada e entrada em produção**, preservando o princípio de governança centralizada com autonomia de domínio dos produtos.

### As 6 Decisões Executivas Definitivas (25/12/2026)

| # | Tema | Decisão Oficial |
| :-: | :--- | :--- |
| 1 | **Posicionamento comercial** | **Uso interno primeiro, comercialização futura.** |
| 2 | **Ordem das integrações** | **Security Center → Console → Messaging → Portal → Fluxo.** |
| 3 | **Modelo de entrega comercial futuro** | **SaaS multi-tenant com opção de instância dedicada.** |
| 4 | **Infraestrutura inicial** | **OCI atual (`yesode-identity-01`), custo adicional R$ 0, teto de R$ 250/mês para evolução.** |
| 5 | **Release Agent** | **Retomar em janeiro; desenvolver e validar localmente (VM Hyper-V) até lá.** |
| 6 | **Objetivos iniciais de continuidade** | **SLO 99,5% · RPO 1 hora · RTO 4 horas** *(metas de engenharia sujeitas a validação prática).* |

> **Independência tecnológica:** O Yesode Identity é 100% independente e autoral da Yesode, sem incorporação de código ou detalhes proprietários de terceiros ou empregadores.

---

## 2. Arquitetura de Produto — Os Quatro Pilares + Security Center

O produto é organizado em quatro pilares técnicos sob o perfil arquitetural **Yesode Core** (DDD estratégico/tático, Clean Architecture, Ports & Adapters, domínios ricos, `TreatWarningsAsErrors=true`), operados pelo **Security Center**:

1. **Core:** Identidades humanas e de serviço, credenciais, Passkeys/WebAuthn, MFA (TOTP + códigos de recuperação), organizações, multi-tenancy, convites, autenticação OAuth 2.1 / OpenID Connect e ciclo de vida de sessões.
2. **Shield (`Identity.Gateway`):** API Gateway (YARP), **Phantom Token Pattern (ADR-017)**, troca mTLS interna de tokens opacos por `at+jwt` de curta duração (≤ 60s), autorização na borda, revogação em tempo real via Valkey Pub/Sub e proteção contra abuso.
3. **Trust:** Gestão criptográfica com **OCI Vault / HSM** (chaves P-256 não exportáveis via `OciRemoteEcdsa`), envelope AES-256 para OpenIddict, mTLS interno com CA privada ECDSA P-256 e identidade de serviços (S2S).
4. **Governance:** Auditoria imutável com cadeia SHA-256 verificável, políticas RBAC/ABAC determinísticas (deny-by-default), elevação temporária de privilégio (JIT), gestão de incidentes, privacidade e compliance.
5. **Security Center (`apps/security-center`):** Painel administrativo dedicado em `security.yesode.com` para operar os quatro pilares com sessão BFF host-only e proteção CSRF.

---

## 3. Stack Tecnológica e Topologia de Serviços

- **Backend:** `.NET 10`, OpenIddict `7.10.1`, ASP.NET Core Identity `10.0.16`, YARP `2.3.0`, EF Core (`Yesode.Identity.sln` — 25 projetos).
- **Frontends:** React 19 + Vite 6 (`apps/account-ui` embutido em `Identity.Server/wwwroot/account/`, `apps/security-center` servido por Nginx).
- **Dados e Cache:** PostgreSQL `16.16` com **3 bancos isolados** (`yesode_identity`, `yesode_identity_auth_customer`, `yesode_identity_auth_admin`), `FORCE ROW LEVEL SECURITY` e matriz de 10 roles least-privilege; Valkey `8.1.13` com ACL.
- **KMS / HSM:** OCI Vault (`sa-saopaulo-1`) com bloqueio de IMDS (`169.254.0.0/16`) e credenciais explícitas montadas somente nos containers que exigem acesso.

### Serviços e Exposição em Produção (`yesode-identity-01` — OCI ARM64)

| Container | Bind Local | Domínio Público (Cloudflare Tunnel) | Responsabilidade |
| :--- | :--- | :--- | :--- |
| `identity-server-customer` | `127.0.0.1:8081` | `https://identity.yesode.com` | Realm `customer` (OIDC/OAuth2 + Account UI) |
| `identity-server-admin` | `127.0.0.1:8082` | `https://admin-id.yesode.com` | Realm `admin` (OIDC/OAuth2 Passkey `amr=hwk`) |
| `security-center` | `127.0.0.1:8083` | `https://security.yesode.com/` | SPA administrativa (Nginx) |
| `identity-admin-api` | `127.0.0.1:8084` | `https://security.yesode.com/api/admin/*` | BFF + API administrativa e governança |
| `identity-gateway` | `127.0.0.1:8085` | `https://shield.yesode.com` | Yesode Shield (YARP + Phantom Token Exchange) |
| `identity-worker` | Interno (sem porta) | — | Outbox transacional → Yesode Messaging |
| `identity-migrator` | Job efêmero | — | Migrations EF Core + RLS + bootstrap de clientes |

---

## 4. Isolamento de Realms, Protocolos e Contratos de Token

### Realms Oficiais (ADR-003)
- **Customer Realm (`https://identity.yesode.com`):** Banco `yesode_identity_auth_customer`. Clientes previstos: `yesode-portal-bff`, `yesode-identity-outbox`, `yesode-messaging-s2s`. Autenticação humana com MFA (`amr=mfa`, `acr=PasswordPlusTotp` / Passkey).
- **Admin Realm (`https://admin-id.yesode.com`):** Banco `yesode_identity_auth_admin`. Clientes previstos: `yesode-security-center-bff`, `yesode-console-bff`. Exige Passkey resistente a phishing (`amr=hwk`, `acr=PhishingResistantPasskey`). Grant `client_credentials` bloqueado neste realm.

### Modelo de Tokens (ADR-005 e ADR-017)
- **Access Token externo:** Reference token opaco (TTL 300s) armazenado exclusivamente no BFF do cliente (nunca exposto ao navegador).
- **Refresh Token externo:** Reference token opaco (TTL 7 dias) com rotação.
- **ID Token:** JWT assinado via OCI HSM (`ES256`, `kid` = versão ativa no OCI Vault).
- **Phantom Token interno (`at+jwt`):** Emitido somente via canal mTLS interno (`POST :8443/internal/phantom-token/exchange`), TTL máximo de 60s, restrito à audiência (`aud`) e escopos efetivos da rota no Shield.

### Clientes OAuth/OIDC do Ecossistema

| Client ID | Realm | Tipo / Grant | Redirect URI Oficial | Escopos Principais |
| :--- | :--- | :--- | :--- | :--- |
| `yesode-security-center-bff` | `admin` | Confidential + PKCE (`authorization_code`, `refresh_token`) | `https://security.yesode.com/api/admin/auth/callback` | `openid profile email offline_access` + escopos granulares `admin.*` |
| `yesode-console-bff` | `admin` | Confidential + PKCE (`authorization_code`, `refresh_token`) | `https://console.yesode.com/api/auth/callback` | `openid profile email offline_access console.access console.observatory.* console.crm.* console.internal.os.* console.seo.* console.audit.read` |
| `yesode-portal-bff` | `customer` | Confidential + PKCE (`authorization_code`, `refresh_token`) | `https://portal.yesode.com/api/auth/callback` | `openid profile email offline_access projects.read` |
| `yesode-identity-outbox` | `customer` | Confidential (`client_credentials`) | — | `messaging.send` (`aud: api://yesode-messaging`) |
| `yesode-messaging-s2s` | `customer` | Confidential (`client_credentials`) | — | `messaging.send` (`aud: api://yesode-messaging`) |

---

## 5. Estado Atual Auditado e Lacunas P0 para Produção

### Evidências Verificadas Localmente (`a460c6c`)
- **Build .NET Release:** 25/25 projetos compilados (`0 warnings`, `0 errors`).
- **Testes .NET (locais/in-memory):** 112/112 aprovados (`UnitTests` 26, `SecurityTests` 75, `IntegrationTests` 6, `ArchitectureTests` 2, `ConformanceTests` 2, `EndToEndTests` 1).
- **Frontends:** `account-ui` (3/3 testes + build) e `security-center` (3/3 testes + build) aprovados.
- **Infraestrutura OCI:** VPS `yesode-identity-01` provisionada, 3 bancos PostgreSQL + Valkey ativos, OCI Vault/HSM validado (7/7 testes reais), backup Restic + Object Storage testado.

### Bloqueadores P0 Identificados na Auditoria Real do Código (Obrigatórios Antes do Go-Live)

1. **Login interativo do Admin Realm retorna `404`:**
   - `ProtocolEndpoints.cs` desafia `/Account/Login`, mas `CustomerLoginEndpoints.cs` retorna `404` quando `ActiveRealm != "customer"`, e não existe interface WebAuthn (`navigator.credentials`) em `account-ui` ou `security-center` para concluir o login Passkey e retornar a `/connect/authorize`.
2. **`SetResources(...)` ausente em `ProtocolEndpoints.cs`:**
   - Os escopos concedidos não estão sendo mapeados para resources (`aud`), deixando `Audiences` vazio e fazendo o `PhantomTokenExchangeValidator` rejeitar trocas com `403 audience_not_authorized`.
3. **Claims ausentes no Phantom JWT (`PhantomTokenExchangeValidator.cs`):**
   - Não propaga `amr` (exigido pelo `GatewayJwtVerifier` do Console: `amr=hwk`) nem `realm_id` (exigido obrigatoriamente pelo `messaging-api`).
4. **Incompatibilidade de token no `Identity.Worker` → Messaging:**
   - `Identity.Worker` usa `Messaging:BearerToken` estático sem adquirir token via `client_credentials`, está isolado na rede `--internal` sem acesso à rede `yesode_messaging_identity`, e `/connect/token` emite token opaco enquanto o Messaging exige JWT assinado com `aud` e `realm_id`.
5. **Desalinhamento de escopos e config de produção:**
   - `Identity.Migrator` semeia `admin`/`audit.read` para `yesode-security-center-bff`, enquanto `AdminBffAuthEndpoints` exige escopos granulares `admin.*`.
   - `migrate.sh` não executa `--bootstrap-internal-clients=true` nem injeta `Clients:*Secret`.
   - `appsettings.Production.json` não é montado/copiado nos containers do `compose.yaml`.
   - `identity-admin-api` carece de `UseForwardedHeaders()`, `AddDataProtection()` persistente, `AdminBff:ClientSecret`/`RedirectUri` e acesso controlado aos stores OpenIddict dos dois realms.
   - `identity-gateway` carece de `PhantomTokens:ExchangeEndpointUrl` (roteando `customer` e `admin`) e rotas YARP configuradas.
6. **Onboarding Customer e protocolos auxiliares:**
   - Dependência circular de TOTP (login exige `TwoFactorEnabled=true`, mas `/auth/customer/mfa/totp/enroll` exige sessão autenticada).
   - `/connect/userinfo` falha no realm `admin` (consulta `CustomerSessionStore`).
   - `GET /connect/logout` retorna `400 logout_confirmation_required` sem página de confirmação.

---

## 6. Roadmap de Entrega e Critérios de Aceite

### Etapa 1 — Fechamento de P0s e Validação Local/ARM64 (Imediata)
- [ ] Implementar página de autenticação Passkey (WebAuthn) para o Admin Realm com retorno a `ReturnUrl`.
- [ ] Resolver `identity.SetResources(...)` em `ProtocolEndpoints.cs` e propagar `amr` + `realm_id` no Phantom JWT.
- [ ] Alinhar escopos granulares `admin.*` entre `Identity.Migrator` e `Identity.Admin.Api`, corrigir `DataProtection`, `ForwardedHeaders` e `appsettings.Production.json` no `compose.yaml`.
- [ ] Corrigir onboarding TOTP do Customer e `/connect/userinfo` no Admin Realm.
- [ ] Implementar aquisição de token S2S no `Identity.Worker` e conectar à rede `yesode_messaging_identity`.
- [ ] Executar `manual-arm64-release.sh` na VM Hyper-V (`yesode-ci-local-01`): testes x64, build das 6 imagens `linux/arm64`, SBOM CycloneDX, Trivy (`HIGH/CRITICAL`), assinatura Cosign e testes nativos ARM64.

### Etapa 2 — Go-Live em Produção (Ordem Oficial)
1. **Security Center:** Deploy das 6 imagens assinadas na `yesode-identity-01`, migrations nos 3 bancos + `--bootstrap-internal-clients=true`, validação completa no navegador (bootstrap Passkey → Security Center → revogação via Valkey).
2. **Console:** Ativar `YESODE_OIDC_ENABLED=true` após corrigir `client_id` duplicado no `/connect/token` e regenerar bundles do Console.
3. **Messaging:** Validar disparo real de e-mails de confirmação, convite, recuperação e alertas de segurança via Outbox → `messaging-api` → Resend.
4. **Portal & Fluxo:** Integrar `yesode-portal-bff` e `Fluxo` mantendo fluxos públicos independentes de indisponibilidade do Identity.

### Etapa 3 — Evolução (A Partir de Janeiro)
- Retomar homologação do **Yesode Release Agent** (substituindo promoção manual).
- Ensaio periódico de Disaster Recovery (restauração dos 3 bancos + roles globais + RLS em ambiente isolado validando RPO ≤ 1h e RTO ≤ 4h).
- Preparação comercial multi-tenant (onboarding automatizado de clientes externos, domínios customizados, SLA comercial).

---

## 7. Registro Consolidado de ADRs

| ADR | Decisão Arquitetural |
| :--- | :--- |
| ADR-001 / 002 | Modular Monolith (`Yesode Core`) + posse de protocolo com OpenIddict |
| ADR-003 / 004 | Isolamento físico de Realms/Issuers e 3 bancos PostgreSQL com `FORCE RLS` |
| ADR-005 / 017 | Sessões BFF host-only + Phantom Token Pattern via mTLS interno (≤ 60s) |
| ADR-006 / 012 | OCI Vault HSM para assinatura/envelopes + agilidade criptográfica (PQ-ready) |
| ADR-007 / 008 | Autorização determinística RBAC/ABAC + revogação distribuída via Valkey |
| ADR-009 / 010 | Auditoria imutável encadeada (SHA-256) + Outbox transacional + LGPD/retenção |
| ADR-011 / 014 | Modelo de custo zero inicial / SLO 99,5% + migrations aditivas e rollback seguro |
| ADR-013 / 015 / 016 | Delegação de workloads/agentes + evidências de compliance + distribuição de SDKs |
