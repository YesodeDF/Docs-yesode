# YESODE DOCS (`docs.yesode.com`) — PLANO DE IMPLEMENTAÇÃO DO PORTAL WEB

**Versão:** 1.0 (Proposta Executável)  
**Data:** 27 de dezembro de 2026  
**Repositório Alvo:** `YesodeDF/Docs-yesode` (`c:\Repos\Me\Docs-yesode`)  
**Domínio Alvo:** `https://docs.yesode.com` (deploy na **Vercel**)  
**Responsáveis:** Filipe Nogueira (engenharia/arquitetura) · Davi Ribeiro (revisão e ratificação)  
**Fundamentos Oficiais:**
- [YESODE-ENGINEERING-MANIFESTO.md](file:///c:/Repos/Me/YESODE-ENGINEERING-MANIFESTO.md) (v0.2.0 — 62 decisões + perfil *Yesode Systems*)
- [IMPLEMENTATION-PLAN.md](file:///c:/Repos/Me/IMPLEMENTATION-PLAN.md) (v1.2 — documentação interna `docs/yesode/`)
- [YESODE-PLANO-GERAL-DA-EMPRESA.pdf](file:///c:/Repos/Me/YESODE-PLANO-GERAL-DA-EMPRESA.pdf) + Master Plans ([Yesode](file:///c:/Repos/Me/YESODE-MASTER-PLAN.md), [Identity](file:///c:/Repos/Me/YESODE-IDENTITY-MASTER-PLAN.md), [Messaging](file:///c:/Repos/Me/YESODE-MESSAGING-MASTER-PLAN.md), [Integração](file:///c:/Repos/Me/YESODE-INTEGRATION-PLAN-IDENTITY-CONSOLE-MESSAGING.md))
- Conteúdo já criado em [docs/yesode/](file:///c:/Repos/Me/Docs-yesode/docs/yesode/README.md) (16 arquivos `.md` + templates)

---

## 1. Visão do Produto e Problema Resolvido

Transformar o repositório `Docs-yesode` em um **Portal de Documentação Viva e Governada (`docs.yesode.com`)** construído em **React 19 + Vite + TypeScript**, hospedado na **Vercel**, com duas missões simultâneas e isoladas por controle de acesso real no servidor:

1. **Vitrine Técnica Pública & Autoridade (visitantes, clientes, IAs):** Publicar seletivamente o que o administrador liberar (ex.: *Yesode Engineering Manifesto*, metodologia *Core / Lean / Systems*, visão institucional, guias públicos de integração e contratos de API).
2. **Central Privada de Onboarding & Operações (Filipe, Davi e novos integrantes da Yesode):** Concentrar em um único lugar pesquisável, legível e atualizado o *Plano Geral da Empresa* (PDF + capítulos navegáveis), os *Master Plans* de cada produto, a trilha prática de onboarding e todos os runbooks operacionais de [docs/yesode/](file:///c:/Repos/Me/Docs-yesode/docs/yesode/README.md) — **com o administrador autenticado pelo Yesode Identity decidindo dinamicamente o que fica `public`, `internal` ou `admin_only`.**

---

## 2. Decisões Arquiteturais Segundo o Yesode Engineering Manifesto (YES)

### 2.1. Classificação Híbrida (`Yesode Core` + `Yesode Lean`)
Conforme o **Manifesto §3 (Evolução híbrida)** e as **Decisões #02, #03 e #04**:

| Módulo / Capacidade | Perfil YES | Justificativa de Risco |
| :--- | :---: | :--- |
| **`AccessControl` (Política de Visibilidade, Avaliação de Acesso e Auditoria)** | **Yesode Core** | **Risco crítico de exposição de dados internos/infraestrutura (SEC-002).** Exige invariantes ricas no domínio (`VisibilityLevel`, `DocumentClassification`, `AccessPolicyEvaluator`), testes 100% independentes de infraestrutura e trilha de auditoria imutável. |
| **`Auth` (BFF OIDC + Sessão AES-256-GCM + Vínculo Admin)** | **Yesode Core** | **Fronteira de confiança e autenticação.** Reutiliza o padrão validado do Console (`PKCE S256`, `ES256/RS256`, `amr=hwk`, cookie `__Host-`, AES-256-GCM com AAD). |
| **`Catalog`, `Reader`, `Search`, `Onboarding`, `AdminPanel`** | **Yesode Lean** | Capacidades de leitura, busca, renderização Markdown/Mermaid e interface administrativa organizadas em **Vertical Slices** autocontidas, sem abstrações genéricas desnecessárias. |

### 2.2. Invariante Crítica de Segurança (Zero Vazamento no Bundle Cliente)

> **[REGRA INVIOLÁVEL — SEC-001 & SEC-002]**  
> **Nenhum conteúdo restrito ou interno (`docs/yesode/**`, Master Plans privados ou o PDF do Plano Geral) pode ser empacotado no bundle estático do Vite (`dist/`) ou em `public/`.**

- Se um `.md` privado for importado pelo Vite no cliente (`import.meta.glob`), qualquer visitante anônimo consegue extrair 100% do conteúdo inspecionando `dist/assets/*.js`, tornando o controle de acesso meramente cosmético.
- **Solução adotada:**
  1. Em tempo de build (`scripts/compile-docs.ts`), todos os arquivos Markdown e metadados são validados, sanitizados (secret scanning `SEC-001`) e compilados em um **artefato exclusivamente server-side** (`generated/docs-catalog.server.js`), consumido **apenas** pelas Vercel Serverless Functions (`api/`).
  2. O frontend Vite (`dist/`) carrega apenas o shell da aplicação, o Design System Yesode e os componentes de leitura/administração — todo conteúdo de navegação, busca, página e download de PDF vem via API (`GET /api/docs/...`) após verificação server-side de sessão e política de visibilidade no PostgreSQL.
  3. Páginas que não estejam autorizadas para o nível do chamador retornam **`404 Not Found`** (evitando enumeração/oráculo de existência de slugs privados), e respostas não públicas recebem obrigatoriamente `Cache-Control: private, no-store` e `X-Robots-Tag: noindex, nofollow`.

### 2.3. Identidade Visual Oficial, Acessibilidade e Idiomas
Seguindo a paleta oficial de `packages/shared/src/brand/brand.css` e as **Decisões #08, #46, #47, #48, #49 e #60**:
- **Tema padrão Light + Dark (Navy):**
  - Light: Canvas `#FBF5F3`, Surface `#FFFFFF`, Sand `#F0E7E3`, Ink `#000022`, Muted `#4A4E69`, Accent `#E28413` / `#AC5A00` (WCAG AA), Border `#E2D6D0`.
  - Dark: Canvas `#000022`, Surface `#0A0D36`, Sand `#13174A`, Ink `#FBF5F3`, Muted `#B6B9CE`, Accent `#E28413` / `#F5A23B`.
- **Tipografia local (`@fontsource-variable/*`):** `Manrope` (títulos), `Inter` (corpo) e `JetBrains Mono` (código/terminais) — zero dependência de CDN externa quebrável.
- **Mobile-first + WCAG 2.2 AA:** Alvos de toque ≥ 44px, drawer lateral responsivo, sumário (*On this page*) colapsável, skip-to-content, atalho de busca `Ctrl+K`, contraste ≥ 4.5:1 e suporte a `prefers-reduced-motion`.
- **Internacionalização (Decisão #60):** PT-BR por padrão, com infraestrutura `i18next` pronta para `EN` em documentos públicos.
- **Convenção de idioma (Decisão #08 / LANG-001):** Código, identificadores, rotas de API, tabelas SQL e commits (Conventional Commits) em **inglês**; documentação interna e UI padrão em **PT-BR**.

---

## 3. Arquitetura de Conteúdo (Fontes Integradas — Docs as Code)

O portal unifica **100% das fontes oficiais** sem duplicação divergente (Decisão #61 — *Docs as Code*):

| Seção no Portal | Fonte Canônica (Markdown / Ativo) | Visibilidade Padrão | Classificação de Segurança (`sensitiveOps`) |
| :--- | :--- | :---: | :---: |
| **1. Comece Aqui (Onboarding)** | `docs/onboarding/` *(trilha do Manifesto §6: Manifesto → Perfis → Ecossistema → Setup → Primeiro PR)* | `internal` | `false` |
| **2. Engenharia & Manifesto (YES)** | `docs/engineering/manifesto.md` *(importado de `YESODE-ENGINEERING-MANIFESTO.md`)* + guias Core/Lean/Systems + catálogo de padrões + política de PRs | `public` *(configurável)* | `false` |
| **3. Empresa & Plano Geral** | `docs/company/plano-geral.md` *(capítulos estruturados de `YESODE-MASTER-PLAN.md` e `YESODE-PLANO-GERAL-DA-EMPRESA.pdf`)* + ativo protegido `assets-private/YESODE-PLANO-GERAL-DA-EMPRESA.pdf` (visualização/download) | `internal` | `false` |
| **4. Master Plans de Produtos** | `docs/products/identity.md` (`YESODE-IDENTITY-MASTER-PLAN.md`), `docs/products/messaging.md` (`YESODE-MESSAGING-MASTER-PLAN.md`), `docs/products/integration-identity-console-messaging.md` | `internal` | `false` |
| **5. Infraestrutura & Operações** | `docs/yesode/**` *(todos os 16 `.md` e templates já versionados no repositório — lidos diretamente da pasta existente!)* | **`admin_only`** | **`true`** |

### Frontmatter Padronizado (Metadados por Documento)
Todo documento passa a suportar frontmatter YAML opcional (com defaults seguros derivados do diretório quando ausente, preservando os `.md` já criados em `docs/yesode/`):

```yaml
---
id: infra-production-oci
title: "Produção OCI — VPS Principal (yesode-identity-01)"
section: infrastructure
order: 20
defaultVisibility: admin_only   # public | internal | admin_only
sensitiveOps: true              # exige confirmação reforçada + justificativa para tornar public
owner: "Filipe Nogueira"
status: Draft                   # Draft | Validated | Needs review
lastValidatedUtc: "Pending"
summary: "Acesso via Cloudflare Tunnel + SSH, configuração Windows e diagnóstico somente leitura."
tags: [oci, ssh, cloudflare, production]
---
```

---

## 4. Modelo de Controle de Acesso e Integração com o Yesode Identity

### 4.1. Níveis de Acesso e Papéis

| Papel do Chamador | Como Autentica | Documentos Visíveis | Ações Permitidas |
| :--- | :--- | :--- | :--- |
| **Visitante Anônimo** | Sem sessão | Apenas `visibility = public` | Ler, buscar em docs públicos, baixar PDF **somente** se o admin marcar o PDF como `public`. |
| **Integrante Yesode (`member`)** | **Yesode Identity Customer/Member Realm** (`https://identity.yesode.com`, client `yesode-docs-member-bff`, MFA obrigatório + vínculo na organização Yesode / escopo `docs.read.internal`) | `public` + `internal` | Ler e buscar documentação pública, trilha de onboarding, Plano Geral e Master Plans; baixar PDF se `internal`/`public`. |
| **Administrador (`admin`)** | **Yesode Identity Admin Realm** (`https://admin-id.yesode.com`, client `yesode-docs-admin-bff`, **Passkey `amr=hwk` obrigatório** + vínculo explícito `DOCS_ADMIN_BINDINGS_JSON` + escopos `docs.read.internal`, `docs.visibility.manage`, `docs.audit.read`) | `public` + `internal` + `admin_only` | Tudo acima + **alterar visibilidade por documento ou por seção inteira**, consultar trilha de auditoria e visualizar/alternar modo "Visualizar como Visitante / Integrante". |

### 4.2. Fluxo de Autenticação BFF (Padrão Console / RFC 6749 §2.3)

```mermaid
sequenceDiagram
    autonumber
    participant User as Navegador (Admin / Integrante)
    participant DocsUI as Docs SPA (Vite + React)<br/>docs.yesode.com
    participant DocsBFF as Docs BFF (Vercel API)<br/>/api/auth/* & /api/docs/*
    participant Identity as Yesode Identity<br/>admin-id / identity.yesode.com
    participant DB as Neon PostgreSQL<br/>(docs_auth & docs_portal)

    User->>DocsUI: Acessa docs.yesode.com
    DocsUI->>DocsBFF: GET /api/docs/tree (cookies inclusos)
    DocsBFF->>DB: Resolve sessão + overrides de visibilidade
    DocsBFF-->>DocsUI: Retorna APENAS árvore autorizada para o papel

    User->>DocsBFF: Clica "Entrar como Admin" -> GET /api/auth/login?mode=admin
    DocsBFF->>DB: Salva PKCE S256 + state + nonce (docs_auth.oidc_transactions)
    DocsBFF-->>User: 302 https://admin-id.yesode.com/connect/authorize
    User->>Identity: Autentica com Passkey (amr=hwk)
    Identity-->>User: 302 https://docs.yesode.com/api/auth/callback?code=...&state=...
    User->>DocsBFF: GET /api/auth/callback
    DocsBFF->>Identity: POST /connect/token (Authorization: Basic, sem client_id no body)
    DocsBFF->>Identity: GET /.well-known/jwks.json -> valida ES256, iss, aud, nonce, realm, amr
    DocsBFF->>DB: Persiste sessão AES-256-GCM (AAD=sessionIdHash) + valida DOCS_ADMIN_BINDINGS_JSON
    DocsBFF-->>User: 302 / + cookie __Host-yesode_docs_session

    User->>DocsBFF: PATCH /api/docs/visibility { slug, visibility: "public", reason }
    DocsBFF->>DocsBFF: Valida Admin Passkey + CSRF + regra sensitiveOps
    DocsBFF->>DB: Transação atômica: UPSERT document_visibility + INSERT visibility_audit_logs
    DocsBFF-->>DocsUI: 200 OK (visibilidade atualizada em tempo real)
```

### 4.3. Alteração Necessária no `YesodeDF/identity` (`Identity.Migrator`)
Adicionar no `src/Hosts/Identity.Migrator/Program.cs`:
1. **Admin Realm (`admin-id.yesode.com`):**
   - Escopos (resource `yesode-docs-api`): `docs.read.internal`, `docs.visibility.manage`, `docs.audit.read`.
   - Cliente confidential + PKCE: `yesode-docs-admin-bff`, redirect URI `https://docs.yesode.com/api/auth/callback`, secret `Clients:DocsAdminSecret`.
2. **Customer/Member Realm (`identity.yesode.com`):**
   - Escopo (resource `yesode-docs-api`): `docs.read.internal`.
   - Cliente confidential + PKCE: `yesode-docs-member-bff`, redirect URI `https://docs.yesode.com/api/auth/callback`, secret `Clients:DocsMemberSecret`.
   - *(Observação: na Fase 1 do Customer Realm no Identity, evoluir `CustomerLoginOptions.AllowsClient` para aceitar lista de clientes autorizados — ex.: `yesode-portal-bff` e `yesode-docs-member-bff` — em vez de um único `CustomerLoginClientId`.)*

---

## 5. Modelo de Dados (Neon PostgreSQL)

Separado em dois schemas dedicados (`docs_auth` e `docs_portal`) com migrations SQL versionadas em `database/migrations/` (Decisão #28 / DB-001):

### `001_docs_auth.sql` (Sessões OIDC BFF)
- `docs_auth.oidc_transactions`: `tx_id_hash (PK)`, `mode ('admin' | 'member')`, `state`, `nonce`, `code_verifier`, `return_to`, `expires_at`, `created_at`.
- `docs_auth.oidc_sessions`: `session_id_hash (PK)`, `mode`, `issuer`, `subject`, `identity_sid`, `client_id`, `email`, `scopes (text[])`, `encrypted_tokens (jsonb — AES-256-GCM com AAD = session_id_hash)`, `version`, `expires_at` (8h absoluto), `idle_expires_at` (30m sliding), `revoked_at`, `created_at`.

### `002_docs_visibility.sql` (Controle de Acesso Dinâmico + Auditoria)
- `docs_portal.document_visibility`:
  - `slug (text PK)` — ex.: `engineering/manifesto`, `infrastructure/production-oci`, `assets/plano-geral-pdf`
  - `visibility (text NOT NULL CHECK (visibility IN ('public', 'internal', 'admin_only')))`
  - `updated_by_sub (text NOT NULL)`
  - `updated_by_email (text NOT NULL)`
  - `reason (text)`
  - `updated_at (timestamptz NOT NULL DEFAULT NOW())`
- `docs_portal.section_visibility` *(opcional/atalho de governança)*:
  - Permite definir override em lote por seção (ex.: liberar toda a seção `engineering` como `public`, mantendo `infrastructure` como `admin_only`), sendo que override explícito de documento sempre prevalece sobre seção e seção prevalece sobre o `defaultVisibility` do frontmatter.
- `docs_portal.visibility_audit_logs` *(append-only)*:
  - `id (uuid PK)`, `target_type ('document' | 'section')`, `target_key (text)`, `from_visibility (text)`, `to_visibility (text)`, `sensitive_ops_ack (boolean)`, `reason (text)`, `actor_issuer (text)`, `actor_sub (text)`, `actor_email (text)`, `ip_hash (text)`, `occurred_at_utc (timestamptz NOT NULL DEFAULT NOW())`.

---

## 6. Estrutura de Pastas (Screaming Architecture — Padrão YES)

Mantendo `docs/yesode/` preservado como fonte canônica da documentação operacional e respeitando o limite de funções serverless da Vercel (apenas **3 arquivos** em `api/`!):

```text
Docs-yesode/
├── docs/                                  # FONTE CANÔNICA DE CONTEÚDO (Docs as Code — fora de public/)
│   ├── onboarding/                        # Trilha prática de novos integrantes (Manifesto §6)
│   ├── engineering/                       # Manifesto v0.2.0, Core/Lean/Systems, padrões, Quality Gates
│   ├── company/                           # Plano Geral da Empresa em capítulos navegáveis
│   ├── products/                          # Master Plans: Identity, Messaging, Console, Integração
│   └── yesode/                            # Runbooks internos já criados (16 .md + templates)
├── assets-private/
│   └── YESODE-PLANO-GERAL-DA-EMPRESA.pdf  # Servido exclusivamente via /api/docs/asset com controle de acesso
├── database/
│   └── migrations/
│       ├── 001_docs_auth.sql
│       └── 002_docs_visibility.sql
├── api/                                   # APENAS 3 Vercel Serverless Functions (limite Hobby = 12)
│   ├── health.js                          # GET /api/health
│   ├── auth/
│   │   └── [action].js                    # Router: login, callback, session, refresh, logout
│   └── docs/
│       └── [action].js                    # Router: tree, page, search, asset, admin/visibility, admin/audit
├── generated/                             # Artefatos server-only gerados no build (esbuild + compile-docs)
│   ├── auth/                              # Handlers OIDC empacotados
│   └── docs/                              # Catálogo compilado + handlers API (NUNCA importado pelo Vite client!)
├── scripts/
│   ├── compile-docs.ts                    # Valida frontmatter, links, secret-scan (SEC-001) e gera bundle server-only
│   ├── bundle-api.ts                      # Empacota api/auth/* e api/docs/* via esbuild
│   ├── migrate.ts                         # Aplica database/migrations/*.sql de forma idempotente
│   └── verify-bundle-isolation.ts         # Gate SEC-001: garante que ZERO slug privado/restrito existe em dist/
├── src/
│   ├── AccessControl/                     # [YESODE CORE] Domínio puro + testes independentes de infra
│   │   ├── Domain/
│   │   │   ├── VisibilityLevel.ts         # Value Object ('public' | 'internal' | 'admin_only')
│   │   │   ├── ViewerPrincipal.ts         # Value Object (anonymous | member | admin)
│   │   │   ├── AccessPolicyEvaluator.ts   # Regra de precedência + sensitiveOps confirmation + fail-closed
│   │   │   └── VisibilityChangeEvent.ts
│   │   ├── Application/
│   │   │   ├── GetVisibleCatalogUseCase.ts
│   │   │   ├── GetAuthorizedDocumentUseCase.ts
│   │   │   └── UpdateDocumentVisibilityUseCase.ts
│   │   └── Infrastructure/
│   │       ├── PostgresVisibilityRepository.ts
│   │       └── CompiledDocsCatalogAdapter.ts
│   ├── Auth/                              # [YESODE CORE] BFF OIDC (espelhando padrão hardening do Console)
│   │   ├── OidcCryptoVerifier.ts
│   │   ├── TokenCipher.ts                 # AES-256-GCM + AAD
│   │   ├── AdminBinding.ts                # DOCS_ADMIN_BINDINGS_JSON (fail-closed)
│   │   ├── OidcSessionStore.ts
│   │   └── authBffHandlers.ts
│   ├── DesignSystem/                      # Tokens oficiais Yesode (brand.css), tipografia, tema Light/Dark
│   ├── Onboarding/                        # [YESODE LEAN] Home guiada + trilha de novos integrantes
│   ├── Reader/                            # [YESODE LEAN] Markdown GFM, Shiki/Prism código, Mermaid, TOC, PDF viewer
│   ├── Search/                            # [YESODE LEAN] Modal Ctrl+K (busca server-side filtrada por papel)
│   ├── AdminGovernance/                   # [YESODE LEAN] Painel de visibilidade (toggles, confirmação sensitiveOps, auditoria, modo preview)
│   └── main.tsx / App.tsx
├── tests/
│   ├── unit/                              # 100% das regras de negócio AccessControl + Auth
│   ├── integration/                       # Rotas /api/auth/*, /api/docs/*, isolamento de visibilidade e CSRF
│   └── security/                          # Teste de vazamento no dist/ (SEC-001) + bypass de acesso (SEC-002)
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vercel.json
```

---

## 7. Contratos HTTP da API (Server-Side)

| Método & Rota | Auth Exigida | Comportamento |
| :--- | :---: | :--- |
| `GET /api/health` | Público | Liveness + status básico sem expor segredos/versões internas. |
| `GET /api/auth/login?mode=admin\|member&returnTo=/...` | Público | Gera PKCE `S256`, salva em `docs_auth.oidc_transactions`, redireciona ao Identity (`admin-id` ou `identity`). |
| `GET /api/auth/callback` | Cookie TX | Troca `code` com `Authorization: Basic` (sem `client_id` duplicado no body), valida ID Token (`ES256`/`RS256`, `iss`, `aud`, `nonce`, `realm`, `amr`), valida `DOCS_ADMIN_BINDINGS_JSON` (se admin) e cria sessão cifrada AES-256-GCM. |
| `GET /api/auth/session` | Opcional | Retorna `{ authenticated, role: 'anonymous' \| 'member' \| 'admin', email?, scopes? }`. |
| `POST /api/auth/refresh` | Sessão + CSRF | Renova tokens no Identity preservando `expires_at` absoluto de 8h e atualizando `idle_expires_at`. |
| `POST /api/auth/logout` | Sessão + CSRF | Revoga sessão no PostgreSQL e limpa cookie `__Host-yesode_docs_session`. |
| `GET /api/docs/tree` | Opcional (filtra por papel) | Retorna apenas seções e documentos autorizados ao chamador (inclui badge de visibilidade apenas para `admin`). |
| `GET /api/docs/page?slug=<slug>` | Opcional (enforced) | Retorna metadados + Markdown/TOC do documento se autorizado; caso contrário retorna **`404`**. Suporta `?previewAs=anonymous\|member` **exclusivamente** para `admin` autenticado. |
| `GET /api/docs/search?q=<termo>` | Opcional (enforced) | Busca full-text server-side exclusivamente no subconjunto autorizado ao chamador. |
| `GET /api/docs/asset?id=plano-geral-pdf` | Opcional (enforced) | Faz streaming do `YESODE-PLANO-GERAL-DA-EMPRESA.pdf` respeitando a visibilidade do slug `assets/plano-geral-pdf` (inline ou download). |
| `GET /api/docs/admin-matrix` | **Admin Passkey (`amr=hwk`)** | Lista 100% dos documentos, classificação `sensitiveOps`, visibilidade efetiva, override ativo e histórico recente. |
| `PATCH /api/docs/visibility` | **Admin Passkey + CSRF** | Atualiza visibilidade (`public` / `internal` / `admin_only`) de um documento ou seção + grava em `visibility_audit_logs`. Bloqueia `sensitiveOps: true` → `public` sem `{ confirmSensitivePublic: true, reason: "..." }`. |
| `GET /api/docs/audit` | **Admin Passkey (`docs.audit.read`)** | Consulta paginada de `docs_portal.visibility_audit_logs`. |

---

## 8. Experiência de Usuário (UX) — Leitor, Novos Integrantes e Admin

1. **Para Visitantes (Anônimos):**
   - Landing editorial limpa com identidade Yesode (`#FBF5F3` / `#000022` / `#E28413`), navegação enxuta exibindo **apenas** documentos marcados como `public`, busca `Ctrl+K` instantânea e botão discreto **"Entrar (Yesode Identity)"** no cabeçalho.
2. **Para Novos Integrantes da Yesode (`member`):**
   - Após login com MFA no `identity.yesode.com`, destrava automaticamente a seção **"Comece Aqui — Onboarding Yesode"** (trilha passo a passo com checklist interativo local), **Plano Geral da Empresa** (capítulos + leitor/download do PDF), **Master Plans** de cada produto e guias de arquitetura.
3. **Para Administradores (`admin` — Filipe e Davi):**
   - Após login com Passkey (`amr=hwk`) no `admin-id.yesode.com`:
     - Destrava a seção **`Infraestrutura & Operações`** (`docs/yesode/**`).
     - Exibe um **controle discreto de visibilidade direto na barra superior de cada página** (`Público` · `Interno` · `Somente Admin`) + um **Painel de Governança (`/admin/visibility`)** com:
       - Matriz completa de todos os documentos e seções com filtro por visibilidade/status.
       - Ações em lote por seção (ex.: "Tornar toda a seção Engenharia pública").
       - **Modal de proteção para `sensitiveOps`:** exige confirmação explícita e justificativa antes de tornar público qualquer runbook de infraestrutura/operações.
       - **Seletor "Visualizar como Visitante / Integrante":** permite testar exatamente o que um visitante ou novo integrante vê sem precisar abrir aba anônima.
       - **Aba Auditoria:** histórico completo de quem alterou o quê, quando e por quê.

---

## 9. Inventário de Regras de Negócio e Testes Obrigatórios (Manifesto §4.5 — Meta 100%)

| ID Regra | Regra de Negócio / Segurança | Teste Automatizado Exigido |
| :--- | :--- | :--- |
| `DOC-VIS-01` | Visitante anônimo só recebe documentos com visibilidade efetiva `public`. | Unit + Integration (positivo e negativo) |
| `DOC-VIS-02` | Integrante autenticado (`member`) recebe `public` e `internal`, nunca `admin_only`. | Unit + Integration |
| `DOC-VIS-03` | Administrador autenticado (`admin` com `amr=hwk` + binding) recebe `public`, `internal` e `admin_only`. | Unit + Integration |
| `DOC-VIS-04` | Solicitação direta de slug não autorizado (`GET /api/docs/page` ou `asset`) retorna `404` sem vazar título ou existência. | Integration + Security (`SEC-002`) |
| `DOC-VIS-05` | Precedência determinística: `override de documento` > `override de seção` > `defaultVisibility do frontmatter` > fallback fail-closed `admin_only`. | Unit (todos os casos de fronteira) |
| `DOC-VIS-06` | Documento com `sensitiveOps: true` exige `confirmSensitivePublic: true` e `reason` (≥ 10 chars) para virar `public`. | Unit + Integration |
| `DOC-VIS-07` | Toda alteração de visibilidade persiste override + registro imutável em `visibility_audit_logs` na mesma transação. | Integration (transação atômica) |
| `DOC-VIS-08` | Mutações (`PATCH /api/docs/visibility`, `POST /api/auth/logout|refresh`) exigem CSRF válido e host permitido (`docs.yesode.com`). | Security (`SEC-002`) |
| `DOC-VIS-09` | Token exchange `/connect/token` envia `Authorization: Basic` **sem** `client_id` duplicado no body (RFC 6749 §2.3). | Integration (mock Identity) |
| `DOC-VIS-10` | Admin sem entrada em `DOCS_ADMIN_BINDINGS_JSON` falha fechado (`403`) já no callback e na sessão. | Integration |
| `DOC-VIS-11` | Busca (`GET /api/docs/search`) e `/api/docs/tree` nunca vazam snippets ou slugs acima do papel do chamador. | Security (`SEC-002`) |
| `DOC-VIS-12` | **Isolamento de build (`SEC-001`):** `dist/` contém zero ocorrência de strings exclusivas de documentos `admin_only` (ex.: hostnames/IPs privados de runbooks). | Script `verify-bundle-isolation.ts` no CI |
| `DOC-VIS-13` | `compile-docs.ts` bloqueia o build se detectar qualquer segredo (chave privada, token, OCID real) ou link relativo quebrado. | CI gate (`SEC-001`, `DOC-001`) |

---

## 10. Plano de Execução por Fases

### Fase 0 — Preparação de Conteúdo e Repositório (P0)
- [ ] Consolidar e normalizar frontmatter nos 16 `.md` de `docs/yesode/` (mantendo todos com `defaultVisibility: admin_only` e `sensitiveOps: true`).
- [ ] Incorporar os novos conteúdos versionados no repositório:
  - `docs/engineering/manifesto.md` (a partir de `YESODE-ENGINEERING-MANIFESTO.md` v0.2.0 + perfil *Yesode Systems*).
  - `docs/company/plano-geral.md` (capítulos estruturados de `YESODE-MASTER-PLAN.md` e `YESODE-PLANO-GERAL-DA-EMPRESA.pdf`).
  - `docs/products/{identity,messaging,integration}.md` (a partir dos Master Plans gerados).
  - `docs/onboarding/` (trilha inicial de novos integrantes baseada no Manifesto §6).
  - `assets-private/YESODE-PLANO-GERAL-DA-EMPRESA.pdf`.
- [ ] Configurar `package.json`, `tsconfig.json`, `vite.config.ts`, `eslint.config.js` e `vercel.json` (com CSP, HSTS, `X-Frame-Options: DENY` e rewrites de SPA + `/api/*`).

### Fase 1 — Pipeline Docs-as-Code Server-Only (`scripts/compile-docs.ts`) (P0)
- [ ] Implementar compilador de Markdown + frontmatter + extração de TOC + índice de busca gerando artefato exclusivamente em `generated/docs/catalog.server.js`.
- [ ] Implementar validação automática no build: links relativos, frontmatter válido, secret scanner (`SEC-001`) e `verify-bundle-isolation.ts` garantindo zero conteúdo privado em `dist/`.

### Fase 2 — Domínio `AccessControl` (Yesode Core) + Persistência Neon (P0)
- [ ] Implementar Value Objects e `AccessPolicyEvaluator` (regras `DOC-VIS-01` a `DOC-VIS-07`) com 100% de cobertura unitária.
- [ ] Criar migrations `001_docs_auth.sql` e `002_docs_visibility.sql` + `scripts/migrate.ts` e `PostgresVisibilityRepository.ts` (transação atômica override + audit log).

### Fase 3 — Autenticação OIDC BFF com Yesode Identity (P0)
- [ ] Implementar `src/Auth/` (`OidcCryptoVerifier`, `TokenCipher`, `AdminBinding`, `OidcSessionStore`, `authBffHandlers`) suportando `mode=admin` (`admin-id.yesode.com`, Passkey `amr=hwk`) e `mode=member` (`identity.yesode.com`, MFA).
- [ ] Criar routers consolidados `api/auth/[action].js`, `api/docs/[action].js` e `api/health.js` + `scripts/bundle-api.ts` (total: **3 funções Vercel**).
- [ ] Registrar os clientes `yesode-docs-admin-bff` e `yesode-docs-member-bff` no `YesodeDF/identity` (`Identity.Migrator/Program.cs`).

### Fase 4 — Interface React + Vite (Design System Yesode) (P0/P1)
- [ ] Aplicar Design System oficial (`brand.css` Light/Dark, `@fontsource-variable/{manrope,inter,jetbrains-mono}`, mobile-first, WCAG 2.2 AA).
- [ ] Implementar `Onboarding`, `Reader` (GFM, code copy, callouts, tabelas responsivas, diagramas Mermaid, leitor/download do PDF do Plano Geral) e `Search` (`Ctrl+K` server-side).
- [ ] Implementar `AdminGovernance`: barra de visibilidade inline por página, painel `/admin/visibility` (matriz + toggles + modal `sensitiveOps` + modo "Visualizar como") e aba de auditoria.

### Fase 5 — Testes, Quality Gates, Deploy na Vercel e DNS (P1)
- [ ] Executar suíte completa: `typecheck`, `lint`, testes unitários (`AccessControl` + `Auth`), testes de integração/segurança (`DOC-VIS-01..13`), `vite build`, `bundle-api`, `verify-bundle-isolation`.
- [ ] Configurar projeto `Docs-yesode` na **Vercel** apontando para o domínio `docs.yesode.com` (CNAME na Cloudflare), configurar env vars server-only e rodar `migrate.ts`.
- [ ] Validar em produção: visitante anônimo vê apenas docs públicos (e recebe `404` em `infrastructure/production-oci`); Filipe autentica com Passkey, alterna a visibilidade de um documento de teste, confirma auditoria e valida o modo "Visualizar como Visitante".

---

## 11. Variáveis de Ambiente na Vercel (Sanitizado — Server-Only)

| Variável | Obrigatória | Descrição / Formato |
| :--- | :---: | :--- |
| `DATABASE_URL` | Sim | PostgreSQL (Neon) para `docs_auth` e `docs_portal` |
| `DOCS_SESSION_KEY_B64` | Sim | Chave AES-256-GCM de 32 bytes em Base64 (`openssl rand -base64 32`) |
| `DOCS_SESSION_KEY_ID` | Opcional | Default `v1` (+ `DOCS_SESSION_LEGACY_KEYS_JSON` para rotação) |
| `DOCS_PUBLIC_ORIGIN` | Sim | `https://docs.yesode.com` |
| `IDENTITY_ADMIN_ISSUER` | Sim | `https://admin-id.yesode.com` |
| `IDENTITY_DOCS_ADMIN_CLIENT_ID` | Sim | `yesode-docs-admin-bff` |
| `IDENTITY_DOCS_ADMIN_CLIENT_SECRET` | Sim | Mesmo segredo provisionado em `Clients:DocsAdminSecret` no Identity |
| `DOCS_ADMIN_BINDINGS_JSON` | Sim | `[{"issuer":"https://admin-id.yesode.com","subject":"<SUB_ADMIN>","email":"filipe.nogueira@yesode.com"}]` |
| `IDENTITY_MEMBER_ISSUER` | Fase Member | `https://identity.yesode.com` |
| `IDENTITY_DOCS_MEMBER_CLIENT_ID` | Fase Member | `yesode-docs-member-bff` |
| `IDENTITY_DOCS_MEMBER_CLIENT_SECRET` | Fase Member | Mesmo segredo provisionado em `Clients:DocsMemberSecret` no Identity |
| `DOCS_ALLOWED_HOSTS` | Recomendada | `docs.yesode.com` (bloqueia preview deployments por padrão) |

---

## 12. Critérios de Aceite (Definition of Done)

- [ ] 100% das 13 regras (`DOC-VIS-01` a `DOC-VIS-13`) cobertas por testes automatizados passando no CI.
- [ ] `verify-bundle-isolation.ts` comprova que **nenhum conteúdo `internal` ou `admin_only` existe dentro de `dist/`**.
- [ ] Secret scanner aprova 100% do repositório com zero vazamentos (`SEC-001`).
- [ ] `YESODE-ENGINEERING-MANIFESTO.md`, `YESODE-PLANO-GERAL-DA-EMPRESA.pdf`, Master Plans e todos os 16 `.md` de `docs/yesode/` estão acessíveis no portal conforme o nível de acesso configurado.
- [ ] Admin autenticado via Yesode Identity Passkey consegue promover/restringir visibilidade em tempo real com trilha de auditoria persistida.
- [ ] Novo integrante consegue percorrer a trilha de onboarding sem depender de chats antigos e sem receber acesso aos runbooks `admin_only`.
- [ ] Deploy funcional em `https://docs.yesode.com` na Vercel com apenas **3 serverless functions**, Light/Dark com paleta oficial Yesode e WCAG 2.2 AA verificado.
