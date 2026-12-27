# YESODE — MASTER PLAN GERAL DA EMPRESA

**Versão:** 1.0 (Consolidado Definitivo)  
**Data:** 25 de dezembro de 2026  
**Liderança:** Filipe Nogueira · Davi Ribeiro  
**Escopo:** Visão institucional, Manifesto de Engenharia (v0.2.0 + perfil Systems), Arquitetura do Ecossistema de Produtos, Infraestrutura Oficial, Governança de Segurança, Modelo Financeiro e Roadmap Consolidado.

---

## 1. Identidade Institucional e Filosofia

A **Yesode** é uma empresa de engenharia de software orientada à construção de **produtos proprietários de alta confiabilidade** e **soluções sob medida para clientes**, sustentada por infraestrutura própria de identidade, segurança, comunicação e observabilidade.

> **Filosofia Central da Yesode:**  
> *Orientada ao negócio. Governada pela arquitetura. Comprovada por testes. Aprimorada por métricas. Comprometida com segurança, desempenho e simplicidade.*

### Princípio Estrutural do Ecossistema
**Governança centralizada, proteção distribuída e autonomia de domínio.**  
Cada produto mantém seu próprio banco de dados, regras de negócio e ciclo de entrega. O **Identity** centraliza pessoas, credenciais e vínculos; o **Shield** aplica políticas na fronteira das APIs; o **Console** administra organizações e operação; o **Observatory** monitora saúde de forma independente. Uma indisponibilidade do Identity **nunca** pode derrubar o site institucional, as ferramentas públicas do Labs ou fluxos públicos do Fluxo.

---

## 2. Yesode Engineering Manifesto (Consolidado)

Consolidado a partir das **62 decisões de engenharia** alinhadas entre Filipe Nogueira e Davi Ribeiro (v0.2.0, com evolução para o perfil *Yesode Systems*).

### Os 10 Princípios Fundamentais
1. **O negócio vem antes da tecnologia:** A arquitetura representa o problema resolvido, não o framework adotado.
2. **O domínio protege suas próprias regras:** Comportamentos e invariantes vivem no modelo responsável por eles.
3. **A infraestrutura é um detalhe:** Regras de negócio no Core não dependem de persistência, transporte ou provedores.
4. **A simplicidade é intencional:** Nenhuma abstração existe sem responsabilidade real e verificável.
5. **As dependências respeitam fronteiras:** Módulos são coesos, desacoplados e comunicam-se por contratos explícitos.
6. **A segurança nasce com o código:** Segurança e privacidade são requisitos nativos, nunca etapas posteriores.
7. **Testes fazem parte da arquitetura:** Comportamentos críticos devem ser reproduzíveis e verificáveis.
8. **Código é comunicação:** Inglês no código, clareza na nomenclatura e documentação interna em português.
9. **Software precisa ser operável:** Observável, mantenível, com backup testado e recuperável conforme o risco.
10. **Qualidade não depende do autor:** Humanos e agentes de IA obedecem exatamente aos mesmos critérios e Quality Gates.

### Os Três Perfis Arquiteturais Oficiais

| Perfil | Quando Usar | Pilares Técnicos | Exemplos na Yesode |
| :--- | :--- | :--- | :--- |
| **Yesode Core** | Domínios complexos ou **qualquer risco crítico** (identidade, segurança, dinheiro) | DDD estratégico/tático, Clean Architecture, Ports & Adapters, Aggregate Roots, Value Objects, Domain Events, testes de arquitetura | `Yesode Identity`, futuro `Payments` |
| **Yesode Lean** | Produtos de negócio pragmáticos, CRUDs, MVPs e entrega rápida | Vertical Slices por caso de uso, persistência direta, validações explícitas, Clean Code, SOLID, testes de integração/E2E | `Console`, `Portal`, `Labs`, `Site`, `Fluxo` |
| **Yesode Systems** | Componentes técnicos especializados de alta eficiência e latência previsível | Rust (Tokio, Axum, Tower, SQLx, Rustls, Tracing), zero `unsafe`, decisão orientada por benchmarks (p50/p95/p99, RAM, CPU, custo/milhão) | `Yesode Messaging`, agentes/daemons críticos |

> **Regra de decisão Core vs. Lean:** Um único fator de risco crítico (movimentação financeira ou gestão de identidade/acesso) já justifica **Yesode Core**, mesmo com poucos casos de uso. Além disso, Vertical Slices na camada `Application` do Core são permitidos.

---

## 3. Portfólio e Arquitetura do Ecossistema Yesode

| Produto / Componente | Papel no Ecossistema | Domínio / Acesso | Stack & Hospedagem | Estado Atual |
| :--- | :--- | :--- | :--- | :--- |
| **Yesode Identity** | Pessoas, SSO, Passkeys/MFA, sessões, organizações, HSM, governança | `identity.yesode.com` · `admin-id.yesode.com` · `security.yesode.com` | .NET 10 + OpenIddict + React 19 · OCI ARM64 (Docker) | Código avançado (112/112 testes locais); P0s de login Admin, `SetResources` e validação live pendentes |
| **Yesode Shield** | API Gateway, Phantom Tokens (≤ 60s), políticas de borda, revogação | `shield.yesode.com` | .NET 10 + YARP + Valkey · OCI ARM64 | Implementado; pendente config YARP/mTLS e validação live |
| **Yesode Messaging** | E-mail transacional S2S (Fase 1) e e-mail corporativo privado (Fase 2) | `messaging.yesode.com` (futuro `mail.yesode.com`) | Rust (Axum/Tokio/SQLx) + Postgres 17 + Resend · OCI ARM64 | Core Rust pronto; pendente roles SQL/RLS, `SIGTERM`, ingress webhook e S2S live |
| **Yesode Console** | Administração empresarial, Observatory, CRM, Internal OS, SEO | `console.yesode.com` | React/Vite + Vercel Functions + Neon/Postgres | PRs #31–#34 mergeados em `origin/main` (OIDC BFF + Admin Binding); pendente fixes P0 e rebuild de bundles |
| **Yesode Portal** | Área de clientes e gestão de projetos contratados | `portal.yesode.com` | Monorepo `Yesode` (Vercel) | Aguardando conclusão do Identity/Console para integração OIDC |
| **Yesode Site & Labs** | Site institucional e ferramentas públicas gratuitas | `yesode.com` · `labs.yesode.com` | Monorepo `Yesode` (Vercel) | Em produção; mantêm operação pública independente do Identity |
| **Fluxo by Yesode** | Gestão operacional e agendamentos | `fluxo.yesode.com` | Cloudflare Tunnel + Turnstile | Rota e DNS configurados; integração com Identity na onda 5 |
| **Yesode Release Agent** | Validação independente, SBOM, Trivy, Cosign e promoção de releases | VPS dedicada (`yesode-release-agent-01`) | Containerizado + GitHub App | Retomada planejada para **janeiro**; até lá, release manual via VM Hyper-V |
| **Projetos de Clientes** | `Moven` (`somosmoven.org`), `See You`, `Awake Decor`, etc. | Domínios dos clientes | Isolados por cliente | `Moven` e `See You` têm correções de segurança locais priorizadas antes de qualquer migração |

---

## 4. Infraestrutura Oficial, Redes e Segurança

A infraestrutura da Yesode é projetada desde o dia 1 para ser **cloud-agnostic e portável** (Docker Compose, PostgreSQL, Cloudflare Tunnel, Restic, GHCR ARM64/AMD64, OpenTelemetry).

### Inventário de Infraestrutura Atual

| Recurso | Especificação | Função |
| :--- | :--- | :--- |
| **VPS Principal (`yesode-identity-01`)** | Oracle Cloud (OCI) São Paulo · ARM64 · 2 OCPUs · 12 GB RAM · 50 GB SSD · Ubuntu 24.04 LTS | Hospeda Identity (6 containers), PostgreSQL 16 (3 bancos), Valkey 8 e Messaging Fase 1 |
| **VPS Release Agent (`yesode-release-agent-01`)** | OCI · acesso privado via Bastion (`YesodeReleaseBastion`) | Validação independente e promoção de releases (retomada em janeiro) |
| **VM Local de CI (`yesode-ci-local-01`)** | Hyper-V (Windows 11 Pro) · Ubuntu Server 24.04 LTS · 16 vCPUs disponíveis / 6–12 vCPUs · 12 GB RAM · 80 GB | Build, testes x64, cross-build ARM64, SBOM, Trivy e assinatura Cosign sem depender de minutos do GitHub Actions |
| **Borda, DNS & Acesso** | Cloudflare DNS, WAF, TLS, Turnstile, Zero Trust & Cloudflare Tunnel (`yesode-prod-01`) | Zero portas públicas expostas na VPS; SSH administrativo privado |
| **HSM & Segredos** | OCI Vault (`sa-saopaulo-1`) + `/run/secrets` (`0400`, non-root) + bloqueio de IMDS (`169.254.0.0/16`) | Chaves de assinatura P-256 não exportáveis e envelopes AES-256 |
| **Backups & DR** | Restic criptografado → OCI Object Storage (`yesode-production-backups`) | Backup diário validado; meta de restauração mensal dos 3 bancos + roles globais |
| **Front-end & BFF Web** | Vercel (Console, Site, Portal, Labs) + Neon PostgreSQL | CDN global e serverless functions dentro do orçamento Hobby/Pro |

### Controles Obrigatórios de Segurança
- Usuários administrativos individuais (`filipe`, `davi`), SSH exclusivamente por chave, firewall restritivo, AppArmor ativo e atualizações automáticas.
- Containers **non-root**, `read_only: true`, `cap_drop: [ALL]`, `no-new-privileges`, limites de CPU/RAM/PIDs e imagens fixadas por **SHA-256 digest** no GHCR.
- Isolamento estrito de redes Docker (`--internal` para bancos/Valkey, redes dedicadas por fronteira S2S e egress controlado).

---

## 5. Governança Financeira e Continuidade Operacional

### Política de Custos
- **Fase atual (Go-Live):** **Custo adicional R$ 0/mês**, utilizando OCI Always Free (ARM64), Cloudflare Free/Zero Trust Free, Resend Free (com hard-caps internos 80+20/dia e 3.000/mês), Vercel e VM local Hyper-V para CI.
- **Teto aprovado para evolução:** **Até R$ 250/mês** quando tráfego, redundância ou comercialização exigirem expansão (ex.: upgrade de VPS paga, banco gerenciado dedicado ou servidor exclusivo para Messaging Fase 2).
- **Risco monitorado:** Política da Oracle Cloud de recolhimento de instâncias Always Free ociosas por 7 dias — mitigada por monitoramento ativo (Observatory) e plano de migração cloud-agnostic pronto.

### Objetivos Iniciais de Continuidade (SLOs de Engenharia)
- **Disponibilidade (SLO):** `99,5%`
- **RPO (perda máxima de dados):** `1 hora` *(exige backups incrementais/WAL archiving além do dump diário)*
- **RTO (tempo máximo de recuperação):** `4 horas`
- **Validação:** Metas sujeitas a comprovação prática em ensaio de restauração isolada (3 bancos PostgreSQL + roles + RLS + segredos).

---

## 6. Roadmap Estratégico Consolidado

### Onda 0 — Segurança Emergencial & Desbloqueio de Produção (Agora)
1. Fechar vulnerabilidades locais priorizadas em projetos de clientes (`Moven` BFLA em endpoints admin; revisão de segredos em `See You`).
2. Resolver os bloqueadores P0 de integração **Identity ↔ Console ↔ Messaging**:
   - Tela WebAuthn/Passkey no Admin Realm do Identity;
   - `SetResources(...)` + propagação de `amr`/`realm_id` no Phantom JWT;
   - Correção do `/connect/token` (`Basic` vs `client_id`), binding no callback e rebuild de bundles no Console (`Yesode@main`);
   - Token S2S no `Identity.Worker` + roles SQL (`FORCE RLS`), `SIGTERM` e ingress de webhooks no Messaging.
3. Executar release manual ARM64 completo (testes, SBOM, Trivy, Cosign) e subir **Security Center + Identity + Console + Messaging Fase 1**.

### Onda 1 — Consolidação do Ecossistema Interno (Curto Prazo)
1. **Ordem oficial de integrações:** `Security Center` → `Console` → `Messaging` → `Portal` → `Fluxo`.
2. Migrar envio de e-mails do Console (Observatory e convites) do Resend direto para o `Yesode Messaging`.
3. Validar ensaio completo de Disaster Recovery (RPO ≤ 1h, RTO ≤ 4h) e auditoria de isolamento entre `Fluxo` e `Identity`.

### Onda 2 — Automação, Padrões e Escala (A Partir de Janeiro)
1. Retomar e homologar o **Yesode Release Agent** na VPS dedicada, eliminando a promoção manual.
2. Ratificar o **Yesode Engineering Manifesto** com Davi Ribeiro, criar `YesodeDF/engineering-standards` (templates, Quality Gates, políticas executáveis) e publicar `docs.yesode.com`.
3. Iniciar **Yesode Messaging Fase 2** (Stalwart Community + Trusted Sender Network + Webmail `mail.yesode.com`) e preparação comercial multi-tenant do **Yesode Identity** (SaaS + opção dedicada).
