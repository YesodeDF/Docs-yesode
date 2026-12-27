import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);
var ro=[{slug:"company/plano-geral",id:"company-plano-geral",title:"YESODE \u2014 MASTER PLAN GERAL DA EMPRESA",section:"company",order:10,defaultVisibility:"internal",sensitiveOps:!1,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`Vers\xE3o: 1.0 (Consolidado Definitivo)  
Data: 25 de dezembro de 2026  
Lideran\xE7a: Filipe Nogueira \xB7 Davi Ribeiro  
Escopo: Vis\xE3o institucional, Manifesto de Engenharia (v0.2.0 + per`,tags:[],sourcePath:"docs/company/plano-geral.md",kind:"markdown",markdown:"# YESODE \u2014 MASTER PLAN GERAL DA EMPRESA\n\n**Vers\xE3o:** 1.0 (Consolidado Definitivo)  \n**Data:** 25 de dezembro de 2026  \n**Lideran\xE7a:** Filipe Nogueira \xB7 Davi Ribeiro  \n**Escopo:** Vis\xE3o institucional, Manifesto de Engenharia (v0.2.0 + perfil Systems), Arquitetura do Ecossistema de Produtos, Infraestrutura Oficial, Governan\xE7a de Seguran\xE7a, Modelo Financeiro e Roadmap Consolidado.\n\n---\n\n## 1. Identidade Institucional e Filosofia\n\nA **Yesode** \xE9 uma empresa de engenharia de software orientada \xE0 constru\xE7\xE3o de **produtos propriet\xE1rios de alta confiabilidade** e **solu\xE7\xF5es sob medida para clientes**, sustentada por infraestrutura pr\xF3pria de identidade, seguran\xE7a, comunica\xE7\xE3o e observabilidade.\n\n> **Filosofia Central da Yesode:**  \n> *Orientada ao neg\xF3cio. Governada pela arquitetura. Comprovada por testes. Aprimorada por m\xE9tricas. Comprometida com seguran\xE7a, desempenho e simplicidade.*\n\n### Princ\xEDpio Estrutural do Ecossistema\n**Governan\xE7a centralizada, prote\xE7\xE3o distribu\xEDda e autonomia de dom\xEDnio.**  \nCada produto mant\xE9m seu pr\xF3prio banco de dados, regras de neg\xF3cio e ciclo de entrega. O **Identity** centraliza pessoas, credenciais e v\xEDnculos; o **Shield** aplica pol\xEDticas na fronteira das APIs; o **Console** administra organiza\xE7\xF5es e opera\xE7\xE3o; o **Observatory** monitora sa\xFAde de forma independente. Uma indisponibilidade do Identity **nunca** pode derrubar o site institucional, as ferramentas p\xFAblicas do Labs ou fluxos p\xFAblicos do Fluxo.\n\n---\n\n## 2. Yesode Engineering Manifesto (Consolidado)\n\nConsolidado a partir das **62 decis\xF5es de engenharia** alinhadas entre Filipe Nogueira e Davi Ribeiro (v0.2.0, com evolu\xE7\xE3o para o perfil *Yesode Systems*).\n\n### Os 10 Princ\xEDpios Fundamentais\n1. **O neg\xF3cio vem antes da tecnologia:** A arquitetura representa o problema resolvido, n\xE3o o framework adotado.\n2. **O dom\xEDnio protege suas pr\xF3prias regras:** Comportamentos e invariantes vivem no modelo respons\xE1vel por eles.\n3. **A infraestrutura \xE9 um detalhe:** Regras de neg\xF3cio no Core n\xE3o dependem de persist\xEAncia, transporte ou provedores.\n4. **A simplicidade \xE9 intencional:** Nenhuma abstra\xE7\xE3o existe sem responsabilidade real e verific\xE1vel.\n5. **As depend\xEAncias respeitam fronteiras:** M\xF3dulos s\xE3o coesos, desacoplados e comunicam-se por contratos expl\xEDcitos.\n6. **A seguran\xE7a nasce com o c\xF3digo:** Seguran\xE7a e privacidade s\xE3o requisitos nativos, nunca etapas posteriores.\n7. **Testes fazem parte da arquitetura:** Comportamentos cr\xEDticos devem ser reproduz\xEDveis e verific\xE1veis.\n8. **C\xF3digo \xE9 comunica\xE7\xE3o:** Ingl\xEAs no c\xF3digo, clareza na nomenclatura e documenta\xE7\xE3o interna em portugu\xEAs.\n9. **Software precisa ser oper\xE1vel:** Observ\xE1vel, manten\xEDvel, com backup testado e recuper\xE1vel conforme o risco.\n10. **Qualidade n\xE3o depende do autor:** Humanos e agentes de IA obedecem exatamente aos mesmos crit\xE9rios e Quality Gates.\n\n### Os Tr\xEAs Perfis Arquiteturais Oficiais\n\n| Perfil | Quando Usar | Pilares T\xE9cnicos | Exemplos na Yesode |\n| :--- | :--- | :--- | :--- |\n| **Yesode Core** | Dom\xEDnios complexos ou **qualquer risco cr\xEDtico** (identidade, seguran\xE7a, dinheiro) | DDD estrat\xE9gico/t\xE1tico, Clean Architecture, Ports & Adapters, Aggregate Roots, Value Objects, Domain Events, testes de arquitetura | `Yesode Identity`, futuro `Payments` |\n| **Yesode Lean** | Produtos de neg\xF3cio pragm\xE1ticos, CRUDs, MVPs e entrega r\xE1pida | Vertical Slices por caso de uso, persist\xEAncia direta, valida\xE7\xF5es expl\xEDcitas, Clean Code, SOLID, testes de integra\xE7\xE3o/E2E | `Console`, `Portal`, `Labs`, `Site`, `Fluxo` |\n| **Yesode Systems** | Componentes t\xE9cnicos especializados de alta efici\xEAncia e lat\xEAncia previs\xEDvel | Rust (Tokio, Axum, Tower, SQLx, Rustls, Tracing), zero `unsafe`, decis\xE3o orientada por benchmarks (p50/p95/p99, RAM, CPU, custo/milh\xE3o) | `Yesode Messaging`, agentes/daemons cr\xEDticos |\n\n> **Regra de decis\xE3o Core vs. Lean:** Um \xFAnico fator de risco cr\xEDtico (movimenta\xE7\xE3o financeira ou gest\xE3o de identidade/acesso) j\xE1 justifica **Yesode Core**, mesmo com poucos casos de uso. Al\xE9m disso, Vertical Slices na camada `Application` do Core s\xE3o permitidos.\n\n---\n\n## 3. Portf\xF3lio e Arquitetura do Ecossistema Yesode\n\n| Produto / Componente | Papel no Ecossistema | Dom\xEDnio / Acesso | Stack & Hospedagem | Estado Atual |\n| :--- | :--- | :--- | :--- | :--- |\n| **Yesode Identity** | Pessoas, SSO, Passkeys/MFA, sess\xF5es, organiza\xE7\xF5es, HSM, governan\xE7a | `identity.yesode.com` \xB7 `admin-id.yesode.com` \xB7 `security.yesode.com` | .NET 10 + OpenIddict + React 19 \xB7 OCI ARM64 (Docker) | C\xF3digo avan\xE7ado (112/112 testes locais); P0s de login Admin, `SetResources` e valida\xE7\xE3o live pendentes |\n| **Yesode Shield** | API Gateway, Phantom Tokens (\u2264 60s), pol\xEDticas de borda, revoga\xE7\xE3o | `shield.yesode.com` | .NET 10 + YARP + Valkey \xB7 OCI ARM64 | Implementado; pendente config YARP/mTLS e valida\xE7\xE3o live |\n| **Yesode Messaging** | E-mail transacional S2S (Fase 1) e e-mail corporativo privado (Fase 2) | `messaging.yesode.com` (futuro `mail.yesode.com`) | Rust (Axum/Tokio/SQLx) + Postgres 17 + Resend \xB7 OCI ARM64 | Core Rust pronto; pendente roles SQL/RLS, `SIGTERM`, ingress webhook e S2S live |\n| **Yesode Console** | Administra\xE7\xE3o empresarial, Observatory, CRM, Internal OS, SEO | `console.yesode.com` | React/Vite + Vercel Functions + Neon/Postgres | PRs #31\u2013#34 mergeados em `origin/main` (OIDC BFF + Admin Binding); pendente fixes P0 e rebuild de bundles |\n| **Yesode Portal** | \xC1rea de clientes e gest\xE3o de projetos contratados | `portal.yesode.com` | Monorepo `Yesode` (Vercel) | Aguardando conclus\xE3o do Identity/Console para integra\xE7\xE3o OIDC |\n| **Yesode Site & Labs** | Site institucional e ferramentas p\xFAblicas gratuitas | `yesode.com` \xB7 `labs.yesode.com` | Monorepo `Yesode` (Vercel) | Em produ\xE7\xE3o; mant\xEAm opera\xE7\xE3o p\xFAblica independente do Identity |\n| **Fluxo by Yesode** | Gest\xE3o operacional e agendamentos | `fluxo.yesode.com` | Cloudflare Tunnel + Turnstile | Rota e DNS configurados; integra\xE7\xE3o com Identity na onda 5 |\n| **Yesode Release Agent** | Valida\xE7\xE3o independente, SBOM, Trivy, Cosign e promo\xE7\xE3o de releases | VPS dedicada (`yesode-release-agent-01`) | Containerizado + GitHub App | Retomada planejada para **janeiro**; at\xE9 l\xE1, release manual via VM Hyper-V |\n| **Projetos de Clientes** | `Moven` (`somosmoven.org`), `See You`, `Awake Decor`, etc. | Dom\xEDnios dos clientes | Isolados por cliente | `Moven` e `See You` t\xEAm corre\xE7\xF5es de seguran\xE7a locais priorizadas antes de qualquer migra\xE7\xE3o |\n\n---\n\n## 4. Infraestrutura Oficial, Redes e Seguran\xE7a\n\nA infraestrutura da Yesode \xE9 projetada desde o dia 1 para ser **cloud-agnostic e port\xE1vel** (Docker Compose, PostgreSQL, Cloudflare Tunnel, Restic, GHCR ARM64/AMD64, OpenTelemetry).\n\n### Invent\xE1rio de Infraestrutura Atual\n\n| Recurso | Especifica\xE7\xE3o | Fun\xE7\xE3o |\n| :--- | :--- | :--- |\n| **VPS Principal (`yesode-identity-01`)** | Oracle Cloud (OCI) S\xE3o Paulo \xB7 ARM64 \xB7 2 OCPUs \xB7 12 GB RAM \xB7 50 GB SSD \xB7 Ubuntu 24.04 LTS | Hospeda Identity (6 containers), PostgreSQL 16 (3 bancos), Valkey 8 e Messaging Fase 1 |\n| **VPS Release Agent (`yesode-release-agent-01`)** | OCI \xB7 acesso privado via Bastion (`YesodeReleaseBastion`) | Valida\xE7\xE3o independente e promo\xE7\xE3o de releases (retomada em janeiro) |\n| **VM Local de CI (`yesode-ci-local-01`)** | Hyper-V (Windows 11 Pro) \xB7 Ubuntu Server 24.04 LTS \xB7 16 vCPUs dispon\xEDveis / 6\u201312 vCPUs \xB7 12 GB RAM \xB7 80 GB | Build, testes x64, cross-build ARM64, SBOM, Trivy e assinatura Cosign sem depender de minutos do GitHub Actions |\n| **Borda, DNS & Acesso** | Cloudflare DNS, WAF, TLS, Turnstile, Zero Trust & Cloudflare Tunnel (`yesode-prod-01`) | Zero portas p\xFAblicas expostas na VPS; SSH administrativo privado |\n| **HSM & Segredos** | OCI Vault (`sa-saopaulo-1`) + `/run/secrets` (`0400`, non-root) + bloqueio de IMDS (`169.254.0.0/16`) | Chaves de assinatura P-256 n\xE3o export\xE1veis e envelopes AES-256 |\n| **Backups & DR** | Restic criptografado \u2192 OCI Object Storage (`yesode-production-backups`) | Backup di\xE1rio validado; meta de restaura\xE7\xE3o mensal dos 3 bancos + roles globais |\n| **Front-end & BFF Web** | Vercel (Console, Site, Portal, Labs) + Neon PostgreSQL | CDN global e serverless functions dentro do or\xE7amento Hobby/Pro |\n\n### Controles Obrigat\xF3rios de Seguran\xE7a\n- Usu\xE1rios administrativos individuais (`filipe`, `davi`), SSH exclusivamente por chave, firewall restritivo, AppArmor ativo e atualiza\xE7\xF5es autom\xE1ticas.\n- Containers **non-root**, `read_only: true`, `cap_drop: [ALL]`, `no-new-privileges`, limites de CPU/RAM/PIDs e imagens fixadas por **SHA-256 digest** no GHCR.\n- Isolamento estrito de redes Docker (`--internal` para bancos/Valkey, redes dedicadas por fronteira S2S e egress controlado).\n\n---\n\n## 5. Governan\xE7a Financeira e Continuidade Operacional\n\n### Pol\xEDtica de Custos\n- **Fase atual (Go-Live):** **Custo adicional R$ 0/m\xEAs**, utilizando OCI Always Free (ARM64), Cloudflare Free/Zero Trust Free, Resend Free (com hard-caps internos 80+20/dia e 3.000/m\xEAs), Vercel e VM local Hyper-V para CI.\n- **Teto aprovado para evolu\xE7\xE3o:** **At\xE9 R$ 250/m\xEAs** quando tr\xE1fego, redund\xE2ncia ou comercializa\xE7\xE3o exigirem expans\xE3o (ex.: upgrade de VPS paga, banco gerenciado dedicado ou servidor exclusivo para Messaging Fase 2).\n- **Risco monitorado:** Pol\xEDtica da Oracle Cloud de recolhimento de inst\xE2ncias Always Free ociosas por 7 dias \u2014 mitigada por monitoramento ativo (Observatory) e plano de migra\xE7\xE3o cloud-agnostic pronto.\n\n### Objetivos Iniciais de Continuidade (SLOs de Engenharia)\n- **Disponibilidade (SLO):** `99,5%`\n- **RPO (perda m\xE1xima de dados):** `1 hora` *(exige backups incrementais/WAL archiving al\xE9m do dump di\xE1rio)*\n- **RTO (tempo m\xE1ximo de recupera\xE7\xE3o):** `4 horas`\n- **Valida\xE7\xE3o:** Metas sujeitas a comprova\xE7\xE3o pr\xE1tica em ensaio de restaura\xE7\xE3o isolada (3 bancos PostgreSQL + roles + RLS + segredos).\n\n---\n\n## 6. Roadmap Estrat\xE9gico Consolidado\n\n### Onda 0 \u2014 Seguran\xE7a Emergencial & Desbloqueio de Produ\xE7\xE3o (Agora)\n1. Fechar vulnerabilidades locais priorizadas em projetos de clientes (`Moven` BFLA em endpoints admin; revis\xE3o de segredos em `See You`).\n2. Resolver os bloqueadores P0 de integra\xE7\xE3o **Identity \u2194 Console \u2194 Messaging**:\n   - Tela WebAuthn/Passkey no Admin Realm do Identity;\n   - `SetResources(...)` + propaga\xE7\xE3o de `amr`/`realm_id` no Phantom JWT;\n   - Corre\xE7\xE3o do `/connect/token` (`Basic` vs `client_id`), binding no callback e rebuild de bundles no Console (`Yesode@main`);\n   - Token S2S no `Identity.Worker` + roles SQL (`FORCE RLS`), `SIGTERM` e ingress de webhooks no Messaging.\n3. Executar release manual ARM64 completo (testes, SBOM, Trivy, Cosign) e subir **Security Center + Identity + Console + Messaging Fase 1**.\n\n### Onda 1 \u2014 Consolida\xE7\xE3o do Ecossistema Interno (Curto Prazo)\n1. **Ordem oficial de integra\xE7\xF5es:** `Security Center` \u2192 `Console` \u2192 `Messaging` \u2192 `Portal` \u2192 `Fluxo`.\n2. Migrar envio de e-mails do Console (Observatory e convites) do Resend direto para o `Yesode Messaging`.\n3. Validar ensaio completo de Disaster Recovery (RPO \u2264 1h, RTO \u2264 4h) e auditoria de isolamento entre `Fluxo` e `Identity`.\n\n### Onda 2 \u2014 Automa\xE7\xE3o, Padr\xF5es e Escala (A Partir de Janeiro)\n1. Retomar e homologar o **Yesode Release Agent** na VPS dedicada, eliminando a promo\xE7\xE3o manual.\n2. Ratificar o **Yesode Engineering Manifesto** com Davi Ribeiro, criar `YesodeDF/engineering-standards` (templates, Quality Gates, pol\xEDticas execut\xE1veis) e publicar `docs.yesode.com`.\n3. Iniciar **Yesode Messaging Fase 2** (Stalwart Community + Trusted Sender Network + Webmail `mail.yesode.com`) e prepara\xE7\xE3o comercial multi-tenant do **Yesode Identity** (SaaS + op\xE7\xE3o dedicada).",searchText:"yesode \u2014 master plan geral da empresa\nvers\xE3o: 1.0 (consolidado definitivo)  \ndata: 25 de dezembro de 2026  \nlideran\xE7a: filipe nogueira \xB7 davi ribeiro  \nescopo: vis\xE3o institucional, manifesto de engenharia (v0.2.0 + per\n# yesode \u2014 master plan geral da empresa\n\n**vers\xE3o:** 1.0 (consolidado definitivo)  \n**data:** 25 de dezembro de 2026  \n**lideran\xE7a:** filipe nogueira \xB7 davi ribeiro  \n**escopo:** vis\xE3o institucional, manifesto de engenharia (v0.2.0 + perfil systems), arquitetura do ecossistema de produtos, infraestrutura oficial, governan\xE7a de seguran\xE7a, modelo financeiro e roadmap consolidado.\n\n---\n\n## 1. identidade institucional e filosofia\n\na **yesode** \xE9 uma empresa de engenharia de software orientada \xE0 constru\xE7\xE3o de **produtos propriet\xE1rios de alta confiabilidade** e **solu\xE7\xF5es sob medida para clientes**, sustentada por infraestrutura pr\xF3pria de identidade, seguran\xE7a, comunica\xE7\xE3o e observabilidade.\n\n> **filosofia central da yesode:**  \n> *orientada ao neg\xF3cio. governada pela arquitetura. comprovada por testes. aprimorada por m\xE9tricas. comprometida com seguran\xE7a, desempenho e simplicidade.*\n\n### princ\xEDpio estrutural do ecossistema\n**governan\xE7a centralizada, prote\xE7\xE3o distribu\xEDda e autonomia de dom\xEDnio.**  \ncada produto mant\xE9m seu pr\xF3prio banco de dados, regras de neg\xF3cio e ciclo de entrega. o **identity** centraliza pessoas, credenciais e v\xEDnculos; o **shield** aplica pol\xEDticas na fronteira das apis; o **console** administra organiza\xE7\xF5es e opera\xE7\xE3o; o **observatory** monitora sa\xFAde de forma independente. uma indisponibilidade do identity **nunca** pode derrubar o site institucional, as ferramentas p\xFAblicas do labs ou fluxos p\xFAblicos do fluxo.\n\n---\n\n## 2. yesode engineering manifesto (consolidado)\n\nconsolidado a partir das **62 decis\xF5es de engenharia** alinhadas entre filipe nogueira e davi ribeiro (v0.2.0, com evolu\xE7\xE3o para o perfil *yesode systems*).\n\n### os 10 princ\xEDpios fundamentais\n1. **o neg\xF3cio vem antes da tecnologia:** a arquitetura representa o problema resolvido, n\xE3o o framework adotado.\n2. **o dom\xEDnio protege suas pr\xF3prias regras:** comportamentos e invariantes vivem no modelo respons\xE1vel por eles.\n3. **a infraestrutura \xE9 um detalhe:** regras de neg\xF3cio no core n\xE3o dependem de persist\xEAncia, transporte ou provedores.\n4. **a simplicidade \xE9 intencional:** nenhuma abstra\xE7\xE3o existe sem responsabilidade real e verific\xE1vel.\n5. **as depend\xEAncias respeitam fronteiras:** m\xF3dulos s\xE3o coesos, desacoplados e comunicam-se por contratos expl\xEDcitos.\n6. **a seguran\xE7a nasce com o c\xF3digo:** seguran\xE7a e privacidade s\xE3o requisitos nativos, nunca etapas posteriores.\n7. **testes fazem parte da arquitetura:** comportamentos cr\xEDticos devem ser reproduz\xEDveis e verific\xE1veis.\n8. **c\xF3digo \xE9 comunica\xE7\xE3o:** ingl\xEAs no c\xF3digo, clareza na nomenclatura e documenta\xE7\xE3o interna em portugu\xEAs.\n9. **software precisa ser oper\xE1vel:** observ\xE1vel, manten\xEDvel, com backup testado e recuper\xE1vel conforme o risco.\n10. **qualidade n\xE3o depende do autor:** humanos e agentes de ia obedecem exatamente aos mesmos crit\xE9rios e quality gates.\n\n### os tr\xEAs perfis arquiteturais oficiais\n\n| perfil | quando usar | pilares t\xE9cnicos | exemplos na yesode |\n| :--- | :--- | :--- | :--- |\n| **yesode core** | dom\xEDnios complexos ou **qualquer risco cr\xEDtico** (identidade, seguran\xE7a, dinheiro) | ddd estrat\xE9gico/t\xE1tico, clean architecture, ports & adapters, aggregate roots, value objects, domain events, testes de arquitetura | `yesode identity`, futuro `payments` |\n| **yesode lean** | produtos de neg\xF3cio pragm\xE1ticos, cruds, mvps e entrega r\xE1pida | vertical slices por caso de uso, persist\xEAncia direta, valida\xE7\xF5es expl\xEDcitas, clean code, solid, testes de integra\xE7\xE3o/e2e | `console`, `portal`, `labs`, `site`, `fluxo` |\n| **yesode systems** | componentes t\xE9cnicos especializados de alta efici\xEAncia e lat\xEAncia previs\xEDvel | rust (tokio, axum, tower, sqlx, rustls, tracing), zero `unsafe`, decis\xE3o orientada por benchmarks (p50/p95/p99, ram, cpu, custo/milh\xE3o) | `yesode messaging`, agentes/daemons cr\xEDticos |\n\n> **regra de decis\xE3o core vs. lean:** um \xFAnico fator de risco cr\xEDtico (movimenta\xE7\xE3o financeira ou gest\xE3o de identidade/acesso) j\xE1 justifica **yesode core**, mesmo com poucos casos de uso. al\xE9m disso, vertical slices na camada `application` do core s\xE3o permitidos.\n\n---\n\n## 3. portf\xF3lio e arquitetura do ecossistema yesode\n\n| produto / componente | papel no ecossistema | dom\xEDnio / acesso | stack & hospedagem | estado atual |\n| :--- | :--- | :--- | :--- | :--- |\n| **yesode identity** | pessoas, sso, passkeys/mfa, sess\xF5es, organiza\xE7\xF5es, hsm, governan\xE7a | `identity.yesode.com` \xB7 `admin-id.yesode.com` \xB7 `security.yesode.com` | .net 10 + openiddict + react 19 \xB7 oci arm64 (docker) | c\xF3digo avan\xE7ado (112/112 testes locais); p0s de login admin, `setresources` e valida\xE7\xE3o live pendentes |\n| **yesode shield** | api gateway, phantom tokens (\u2264 60s), pol\xEDticas de borda, revoga\xE7\xE3o | `shield.yesode.com` | .net 10 + yarp + valkey \xB7 oci arm64 | implementado; pendente config yarp/mtls e valida\xE7\xE3o live |\n| **yesode messaging** | e-mail transacional s2s (fase 1) e e-mail corporativo privado (fase 2) | `messaging.yesode.com` (futuro `mail.yesode.com`) | rust (axum/tokio/sqlx) + postgres 17 + resend \xB7 oci arm64 | core rust pronto; pendente roles sql/rls, `sigterm`, ingress webhook e s2s live |\n| **yesode console** | administra\xE7\xE3o empresarial, observatory, crm, internal os, seo | `console.yesode.com` | react/vite + vercel functions + neon/postgres | prs #31\u2013#34 mergeados em `origin/main` (oidc bff + admin binding); pendente fixes p0 e rebuild de bundles |\n| **yesode portal** | \xE1rea de clientes e gest\xE3o de projetos contratados | `portal.yesode.com` | monorepo `yesode` (vercel) | aguardando conclus\xE3o do identity/console para integra\xE7\xE3o oidc |\n| **yesode site & labs** | site institucional e ferramentas p\xFAblicas gratuitas | `yesode.com` \xB7 `labs.yesode.com` | monorepo `yesode` (vercel) | em produ\xE7\xE3o; mant\xEAm opera\xE7\xE3o p\xFAblica independente do identity |\n| **fluxo by yesode** | gest\xE3o operacional e agendamentos | `fluxo.yesode.com` | cloudflare tunnel + turnstile | rota e dns configurados; integra\xE7\xE3o com identity na onda 5 |\n| **yesode release agent** | valida\xE7\xE3o independente, sbom, trivy, cosign e promo\xE7\xE3o de releases | vps dedicada (`yesode-release-agent-01`) | containerizado + github app | retomada planejada para **janeiro**; at\xE9 l\xE1, release manual via vm hyper-v |\n| **projetos de clientes** | `moven` (`somosmoven.org`), `see you`, `awake decor`, etc. | dom\xEDnios dos clientes | isolados por cliente | `moven` e `see you` t\xEAm corre\xE7\xF5es de seguran\xE7a locais priorizadas antes de qualquer migra\xE7\xE3o |\n\n---\n\n## 4. infraestrutura oficial, redes e seguran\xE7a\n\na infraestrutura da yesode \xE9 projetada desde o dia 1 para ser **cloud-agnostic e port\xE1vel** (docker compose, postgresql, cloudflare tunnel, restic, ghcr arm64/amd64, opentelemetry).\n\n### invent\xE1rio de infraestrutura atual\n\n| recurso | especifica\xE7\xE3o | fun\xE7\xE3o |\n| :--- | :--- | :--- |\n| **vps principal (`yesode-identity-01`)** | oracle cloud (oci) s\xE3o paulo \xB7 arm64 \xB7 2 ocpus \xB7 12 gb ram \xB7 50 gb ssd \xB7 ubuntu 24.04 lts | hospeda identity (6 containers), postgresql 16 (3 bancos), valkey 8 e messaging fase 1 |\n| **vps release agent (`yesode-release-agent-01`)** | oci \xB7 acesso privado via bastion (`yesodereleasebastion`) | valida\xE7\xE3o independente e promo\xE7\xE3o de releases (retomada em janeiro) |\n| **vm local de ci (`yesode-ci-local-01`)** | hyper-v (windows 11 pro) \xB7 ubuntu server 24.04 lts \xB7 16 vcpus dispon\xEDveis / 6\u201312 vcpus \xB7 12 gb ram \xB7 80 gb | build, testes x64, cross-build arm64, sbom, trivy e assinatura cosign sem depender de minutos do github actions |\n| **borda, dns & acesso** | cloudflare dns, waf, tls, turnstile, zero trust & cloudflare tunnel (`yesode-prod-01`) | zero portas p\xFAblicas expostas na vps; ssh administrativo privado |\n| **hsm & segredos** | oci vault (`sa-saopaulo-1`) + `/run/secrets` (`0400`, non-root) + bloqueio de imds (`169.254.0.0/16`) | chaves de assinatura p-256 n\xE3o export\xE1veis e envelopes aes-256 |\n| **backups & dr** | restic criptografado \u2192 oci object storage (`yesode-production-backups`) | backup di\xE1rio validado; meta de restaura\xE7\xE3o mensal dos 3 bancos + roles globais |\n| **front-end & bff web** | vercel (console, site, portal, labs) + neon postgresql | cdn global e serverless functions dentro do or\xE7amento hobby/pro |\n\n### controles obrigat\xF3rios de seguran\xE7a\n- usu\xE1rios administrativos individuais (`filipe`, `davi`), ssh exclusivamente por chave, firewall restritivo, apparmor ativo e atualiza\xE7\xF5es autom\xE1ticas.\n- containers **non-root**, `read_only: true`, `cap_drop: [all]`, `no-new-privileges`, limites de cpu/ram/pids e imagens fixadas por **sha-256 digest** no ghcr.\n- isolamento estrito de redes docker (`--internal` para bancos/valkey, redes dedicadas por fronteira s2s e egress controlado).\n\n---\n\n## 5. governan\xE7a financeira e continuidade operacional\n\n### pol\xEDtica de custos\n- **fase atual (go-live):** **custo adicional r$ 0/m\xEAs**, utilizando oci always free (arm64), cloudflare free/zero trust free, resend free (com hard-caps internos 80+20/dia e 3.000/m\xEAs), vercel e vm local hyper-v para ci.\n- **teto aprovado para evolu\xE7\xE3o:** **at\xE9 r$ 250/m\xEAs** quando tr\xE1fego, redund\xE2ncia ou comercializa\xE7\xE3o exigirem expans\xE3o (ex.: upgrade de vps paga, banco gerenciado dedicado ou servidor exclusivo para messaging fase 2).\n- **risco monitorado:** pol\xEDtica da oracle cloud de recolhimento de inst\xE2ncias always free ociosas por 7 dias \u2014 mitigada por monitoramento ativo (observatory) e plano de migra\xE7\xE3o cloud-agnostic pronto.\n\n### objetivos iniciais de continuidade (slos de engenharia)\n- **disponibilidade (slo):** `99,5%`\n- **rpo (perda m\xE1xima de dados):** `1 hora` *(exige backups incrementais/wal archiving al\xE9m do dump di\xE1rio)*\n- **rto (tempo m\xE1ximo de recupera\xE7\xE3o):** `4 horas`\n- **valida\xE7\xE3o:** metas sujeitas a comprova\xE7\xE3o pr\xE1tica em ensaio de restaura\xE7\xE3o isolada (3 bancos postgresql + roles + rls + segredos).\n\n---\n\n## 6. roadmap estrat\xE9gico consolidado\n\n### onda 0 \u2014 seguran\xE7a emergencial & desbloqueio de produ\xE7\xE3o (agora)\n1. fechar vulnerabilidades locais priorizadas em projetos de clientes (`moven` bfla em endpoints admin; revis\xE3o de segredos em `see you`).\n2. resolver os bloqueadores p0 de integra\xE7\xE3o **identity \u2194 console \u2194 messaging**:\n   - tela webauthn/passkey no admin realm do identity;\n   - `setresources(...)` + propaga\xE7\xE3o de `amr`/`realm_id` no phantom jwt;\n   - corre\xE7\xE3o do `/connect/token` (`basic` vs `client_id`), binding no callback e rebuild de bundles no console (`yesode@main`);\n   - token s2s no `identity.worker` + roles sql (`force rls`), `sigterm` e ingress de webhooks no messaging.\n3. executar release manual arm64 completo (testes, sbom, trivy, cosign) e subir **security center + identity + console + messaging fase 1**.\n\n### onda 1 \u2014 consolida\xE7\xE3o do ecossistema interno (curto prazo)\n1. **ordem oficial de integra\xE7\xF5es:** `security center` \u2192 `console` \u2192 `messaging` \u2192 `portal` \u2192 `fluxo`.\n2. migrar envio de e-mails do console (observatory e convites) do resend direto para o `yesode messaging`.\n3. validar ensaio completo de disaster recovery (rpo \u2264 1h, rto \u2264 4h) e auditoria de isolamento entre `fluxo` e `identity`.\n\n### onda 2 \u2014 automa\xE7\xE3o, padr\xF5es e escala (a partir de janeiro)\n1. retomar e homologar o **yesode release agent** na vps dedicada, eliminando a promo\xE7\xE3o manual.\n2. ratificar o **yesode engineering manifesto** com davi ribeiro, criar `yesodedf/engineering-standards` (templates, quality gates, pol\xEDticas execut\xE1veis) e publicar `docs.yesode.com`.\n3. iniciar **yesode messaging fase 2** (stalwart community + trusted sender network + webmail `mail.yesode.com`) e prepara\xE7\xE3o comercial multi-tenant do **yesode identity** (saas + op\xE7\xE3o dedicada).\n",headings:[{level:2,text:"1. Identidade Institucional e Filosofia",id:"1-identidade-institucional-e-filosofia"},{level:3,text:"Princ\xEDpio Estrutural do Ecossistema",id:"principio-estrutural-do-ecossistema"},{level:2,text:"2. Yesode Engineering Manifesto (Consolidado)",id:"2-yesode-engineering-manifesto-consolidado"},{level:3,text:"Os 10 Princ\xEDpios Fundamentais",id:"os-10-principios-fundamentais"},{level:3,text:"Os Tr\xEAs Perfis Arquiteturais Oficiais",id:"os-tres-perfis-arquiteturais-oficiais"},{level:2,text:"3. Portf\xF3lio e Arquitetura do Ecossistema Yesode",id:"3-portfolio-e-arquitetura-do-ecossistema-yesode"},{level:2,text:"4. Infraestrutura Oficial, Redes e Seguran\xE7a",id:"4-infraestrutura-oficial-redes-e-seguranca"},{level:3,text:"Invent\xE1rio de Infraestrutura Atual",id:"inventario-de-infraestrutura-atual"},{level:3,text:"Controles Obrigat\xF3rios de Seguran\xE7a",id:"controles-obrigatorios-de-seguranca"},{level:2,text:"5. Governan\xE7a Financeira e Continuidade Operacional",id:"5-governanca-financeira-e-continuidade-operacional"},{level:3,text:"Pol\xEDtica de Custos",id:"politica-de-custos"},{level:3,text:"Objetivos Iniciais de Continuidade (SLOs de Engenharia)",id:"objetivos-iniciais-de-continuidade-slos-de-engenharia"},{level:2,text:"6. Roadmap Estrat\xE9gico Consolidado",id:"6-roadmap-estrategico-consolidado"},{level:3,text:"Onda 0 \u2014 Seguran\xE7a Emergencial & Desbloqueio de Produ\xE7\xE3o (Agora)",id:"onda-0-seguranca-emergencial-desbloqueio-de-producao-agora"},{level:3,text:"Onda 1 \u2014 Consolida\xE7\xE3o do Ecossistema Interno (Curto Prazo)",id:"onda-1-consolidacao-do-ecossistema-interno-curto-prazo"},{level:3,text:"Onda 2 \u2014 Automa\xE7\xE3o, Padr\xF5es e Escala (A Partir de Janeiro)",id:"onda-2-automacao-padroes-e-escala-a-partir-de-janeiro"}]},{slug:"engineering/architecture-profiles",id:"engineering-architecture-profiles",title:"Perfis Arquiteturais: Core, Lean e Systems",section:"engineering",order:20,defaultVisibility:"public",sensitiveOps:!1,owner:"Filipe Nogueira",status:"Validated",lastValidatedUtc:"2026-12-27",summary:"Como escolher entre Yesode Core, Yesode Lean e Yesode Systems com base em risco, regras e efici\xEAncia.",tags:["arquitetura","ddd","lean","rust","yes"],sourcePath:"docs/engineering/architecture-profiles.md",kind:"markdown",markdown:"# Perfis Arquiteturais: Core, Lean e Systems\n\nA Yesode n\xE3o imp\xF5e uma topologia \xFAnica nem DDD t\xE1tico para tudo. Escolhemos a **menor complexidade capaz de sustentar a qualidade, a seguran\xE7a e a evolu\xE7\xE3o exigidas pelo problema**.\n\n## Matriz de decis\xE3o\n\n| Perfil | Quando escolher | Pilares t\xE9cnicos | Exemplos na Yesode |\n| :--- | :--- | :--- | :--- |\n| **Yesode Core** | Dom\xEDnios complexos ou **qualquer fator de risco cr\xEDtico** (identidade, acesso, privacidade, dinheiro) | DDD estrat\xE9gico e t\xE1tico, Clean/Hexagonal, Aggregate Roots, Value Objects, Domain Events, testes de dom\xEDnio e de arquitetura | `Yesode Identity`, `AccessControl` do Docs, futuro `Payments` |\n| **Yesode Lean** | Produtos de neg\xF3cio pragm\xE1ticos, CRUDs, portais, MVPs e leitura/consulta | Vertical Slices autocontidas, ORM/Query Builder direto, valida\xE7\xF5es expl\xEDcitas, Clean Code, SOLID, testes de integra\xE7\xE3o/E2E | `Console`, `Portal`, `Labs`, `Site`, `Fluxo`, slices de leitura do Docs |\n| **Yesode Systems** | Componentes t\xE9cnicos especializados onde lat\xEAncia, mem\xF3ria e previsibilidade s\xE3o diferenciais | Rust (Tokio, Axum, Tower, SQLx, Rustls), zero `unsafe`, `unwrap/expect` proibidos, decis\xE3o guiada por benchmarks (p50/p95/p99, RAM, CPU) | `Yesode Messaging`, agentes cr\xEDticos |\n\n## Regra pr\xE1tica de classifica\xE7\xE3o\n\n- **Dois crit\xE9rios relevantes** favorecem `Yesode Core` (invariantes cruzadas, consequ\xEAncia de falha, consist\xEAncia/concorr\xEAncia, integra\xE7\xF5es cr\xEDticas, evolu\xE7\xE3o longa).\n- **Um \xFAnico fator de risco cr\xEDtico** (ex.: controle de acesso, autentica\xE7\xE3o, movimenta\xE7\xE3o financeira) j\xE1 exige tratamento `Core`, mesmo em MVP.\n- **Core e Lean coexistem no mesmo produto** (como neste pr\xF3prio portal: `AccessControl` e `Auth` s\xE3o *Core*; `Reader`, `Search` e `Onboarding` s\xE3o *Lean*).",searchText:"perfis arquiteturais: core, lean e systems\ncomo escolher entre yesode core, yesode lean e yesode systems com base em risco, regras e efici\xEAncia.\n\n# perfis arquiteturais: core, lean e systems\n\na yesode n\xE3o imp\xF5e uma topologia \xFAnica nem ddd t\xE1tico para tudo. escolhemos a **menor complexidade capaz de sustentar a qualidade, a seguran\xE7a e a evolu\xE7\xE3o exigidas pelo problema**.\n\n## matriz de decis\xE3o\n\n| perfil | quando escolher | pilares t\xE9cnicos | exemplos na yesode |\n| :--- | :--- | :--- | :--- |\n| **yesode core** | dom\xEDnios complexos ou **qualquer fator de risco cr\xEDtico** (identidade, acesso, privacidade, dinheiro) | ddd estrat\xE9gico e t\xE1tico, clean/hexagonal, aggregate roots, value objects, domain events, testes de dom\xEDnio e de arquitetura | `yesode identity`, `accesscontrol` do docs, futuro `payments` |\n| **yesode lean** | produtos de neg\xF3cio pragm\xE1ticos, cruds, portais, mvps e leitura/consulta | vertical slices autocontidas, orm/query builder direto, valida\xE7\xF5es expl\xEDcitas, clean code, solid, testes de integra\xE7\xE3o/e2e | `console`, `portal`, `labs`, `site`, `fluxo`, slices de leitura do docs |\n| **yesode systems** | componentes t\xE9cnicos especializados onde lat\xEAncia, mem\xF3ria e previsibilidade s\xE3o diferenciais | rust (tokio, axum, tower, sqlx, rustls), zero `unsafe`, `unwrap/expect` proibidos, decis\xE3o guiada por benchmarks (p50/p95/p99, ram, cpu) | `yesode messaging`, agentes cr\xEDticos |\n\n## regra pr\xE1tica de classifica\xE7\xE3o\n\n- **dois crit\xE9rios relevantes** favorecem `yesode core` (invariantes cruzadas, consequ\xEAncia de falha, consist\xEAncia/concorr\xEAncia, integra\xE7\xF5es cr\xEDticas, evolu\xE7\xE3o longa).\n- **um \xFAnico fator de risco cr\xEDtico** (ex.: controle de acesso, autentica\xE7\xE3o, movimenta\xE7\xE3o financeira) j\xE1 exige tratamento `core`, mesmo em mvp.\n- **core e lean coexistem no mesmo produto** (como neste pr\xF3prio portal: `accesscontrol` e `auth` s\xE3o *core*; `reader`, `search` e `onboarding` s\xE3o *lean*).\n",headings:[{level:2,text:"Matriz de decis\xE3o",id:"matriz-de-decisao"},{level:2,text:"Regra pr\xE1tica de classifica\xE7\xE3o",id:"regra-pratica-de-classificacao"}]},{slug:"engineering/manifesto",id:"engineering-manifesto",title:"Yesode Engineering Manifesto",section:"engineering",order:10,defaultVisibility:"public",sensitiveOps:!1,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`Vers\xE3o: 0.2.0 \u2014 alinhamento consolidado por Filipe  
Data: 18 de dezembro de 2026  
Fundamento: ADR-001 \u2014 Padr\xE3o Arquitetural e Manifesto de Engenharia da Yesode, de 16/12/2026, po`,tags:[],sourcePath:"docs/engineering/manifesto.md",kind:"markdown",markdown:`# Yesode Engineering Manifesto

**Vers\xE3o:** 0.2.0 \u2014 alinhamento consolidado por Filipe  
**Data:** 18 de dezembro de 2026  
**Fundamento:** ADR-001 \u2014 Padr\xE3o Arquitetural e Manifesto de Engenharia da Yesode, de 16/12/2026, por Filipe Nogueira e Davi Ribeiro.  
**Escopo:** todos os softwares, bibliotecas, APIs, automa\xE7\xF5es, infraestrutura como c\xF3digo e produtos desenvolvidos ou mantidos pela Yesode.  
**Status:** decis\xF5es alinhadas com Filipe Nogueira; ratifica\xE7\xE3o conjunta com Davi Ribeiro pendente. N\xE3o substitui formalmente o ADR-001 nem ativa qualquer pol\xEDtica de bloqueio.

> Constru\xEDmos software que representa o neg\xF3cio, protege as pessoas, entrega valor e permanece compreens\xEDvel ao longo do tempo. Buscamos a menor complexidade capaz de sustentar a qualidade, a seguran\xE7a e a evolu\xE7\xE3o exigidas pelo problema.

## 1. Prop\xF3sito

A engenharia da Yesode deve produzir resultados confi\xE1veis para clientes e usu\xE1rios, sem depender de conhecimento t\xE1cito, hero\xEDsmo operacional ou da prefer\xEAncia t\xE9cnica de um \xFAnico engenheiro. Nossas decis\xF5es devem ser ensin\xE1veis, verific\xE1veis, justific\xE1veis e evolutivas.

Qualidade \xE9 a capacidade de atender a uma necessidade real com seguran\xE7a, corre\xE7\xE3o, simplicidade, desempenho, manuten\xE7\xE3o e custo proporcionais. Arquitetura serve a esse resultado; n\xE3o \xE9 um fim em si mesma.

## 2. Princ\xEDpios

### 2.1. O neg\xF3cio vem primeiro

A estrutura do software deve revelar sua finalidade. Organizamos o c\xF3digo por capacidades, contextos e casos de uso (Screaming Architecture). O vocabul\xE1rio t\xE9cnico deve refletir a linguagem do neg\xF3cio, inclusive ao traduzir conceitos para o ingl\xEAs.

### 2.2. O dom\xEDnio protege suas invariantes

Modelamos regras relevantes com DDD e dom\xEDnios ricos. Entidades t\xEAm identidade e comportamento; Value Objects representam conceitos e restri\xE7\xF5es; agregados delimitam consist\xEAncia. Estados inv\xE1lidos devem ser dif\xEDceis de construir e imposs\xEDveis de persistir por fluxos autorizados. N\xE3o introduzimos agregados, eventos e abstra\xE7\xF5es onde n\xE3o h\xE1 comportamento que os justifique.

### 2.3. Fronteiras expl\xEDcitas, depend\xEAncias conscientes

Preferimos m\xF3dulos coesos, contratos expl\xEDcitos e depend\xEAncias direcionadas para pol\xEDticas est\xE1veis. No Core, dom\xEDnio e aplica\xE7\xE3o n\xE3o dependem diretamente dos mecanismos externos. Portas e adaptadores isolam integra\xE7\xF5es. A infraestrutura \xE9 substitu\xEDvel na medida em que o contrato e as diferen\xE7as sem\xE2nticas permitem; n\xE3o prometemos substitui\xE7\xF5es gratuitas.

### 2.4. Simplicidade \xE9 disciplina

Aplicamos SOLID, Clean Code, YAGNI e separa\xE7\xE3o de responsabilidades de modo pragm\xE1tico. Nomes revelam inten\xE7\xE3o, fun\xE7\xF5es t\xEAm prop\xF3sito claro e duplica\xE7\xE3o s\xF3 \xE9 abstra\xEDda quando a sem\xE2ntica \xE9 realmente compartilhada. Preferimos uma implementa\xE7\xE3o direta e compreens\xEDvel a uma hierarquia gen\xE9rica sem necessidade concreta.

### 2.5. Corre\xE7\xE3o demonstr\xE1vel

Testes fazem parte da arquitetura. Comportamentos, invariantes, contratos, falhas esperadas, concorr\xEAncia relevante e fronteiras de confian\xE7a devem ser verific\xE1veis. A aprova\xE7\xE3o de uma su\xEDte n\xE3o elimina a necessidade de revis\xE3o ou valida\xE7\xE3o operacional. N\xE3o alteramos testes para esconder defeitos.

### 2.6. Seguran\xE7a e privacidade desde o in\xEDcio

Aplicamos menor privil\xE9gio, autentica\xE7\xE3o e autoriza\xE7\xE3o expl\xEDcitas, isolamento de ambientes e dados, valida\xE7\xE3o de entradas, prote\xE7\xE3o de credenciais e depend\xEAncias, e tratamento seguro de falhas. A criticidade orienta a profundidade de verifica\xE7\xF5es, n\xE3o a exist\xEAncia da seguran\xE7a. Consideramos amea\xE7as tanto no desenho quanto durante a opera\xE7\xE3o. N\xE3o fazemos alega\xE7\xF5es de certifica\xE7\xE3o ou conformidade sem evid\xEAncias.

### 2.7. Entregas pequenas e recuper\xE1veis

Preferimos mudan\xE7as coesas, revis\xE1veis, incrementais, com crit\xE9rios de aceita\xE7\xE3o e estrat\xE9gia de recupera\xE7\xE3o proporcionais ao risco. Um release deve ser rastre\xE1vel ao c\xF3digo, \xE0s verifica\xE7\xF5es e \xE0s aprova\xE7\xF5es pertinentes. Promo\xE7\xE3o, deploy e opera\xE7\xE3o s\xE3o etapas distintas.

### 2.8. Software \xE9 um servi\xE7o em opera\xE7\xE3o

Projetamos para diagnosticar falhas, recuperar servi\xE7o, restaurar dados e evoluir contratos. Definimos objetivos observ\xE1veis de confiabilidade conforme o contexto. Coletamos somente telemetria \xFAtil e protegemos informa\xE7\xF5es sens\xEDveis. Evitamos exigir disponibilidade ou complexidade operacional que o produto n\xE3o consegue sustentar.

### 2.9. C\xF3digo comunica

Identificadores, nomes t\xE9cnicos, contratos novos, endpoints, esquemas e commits s\xE3o escritos em ingl\xEAs. Documenta\xE7\xE3o interna, ADRs, guias de neg\xF3cio e comunica\xE7\xE3o com clientes brasileiros utilizam portugu\xEAs (PT-BR), com vers\xF5es em outros idiomas quando necess\xE1rio. Textos da interface seguem o idioma do usu\xE1rio. Nomes pr\xF3prios, termos de neg\xF3cio intraduz\xEDveis e contratos legados externos s\xE3o tratados explicitamente; n\xE3o se altera um contrato existente apenas para padronizar idioma.

### 2.10. Qualidade \xE9 coletiva e sustentabilidade importa

Avaliam-se processos e resultados de equipes e produtos, n\xE3o linhas de c\xF3digo ou rankings de pessoas. O ritmo de entrega deve ser sustent\xE1vel. Feedback \xE9 espec\xEDfico e respeitoso. Desenvolvedores e agentes de IA obedecem aos mesmos crit\xE9rios; a responsabilidade e a aprova\xE7\xE3o final s\xE3o humanas.

## 3. Arquitetura de refer\xEAncia

A Yesode n\xE3o imp\xF5e uma topologia \xFAnica. Escolhemos por problema, fronteiras de neg\xF3cio, consist\xEAncia, isolamento de falhas, escala, autonomia de entrega, capacidade operacional e custo. Mon\xF3litos modulares, microsservi\xE7os, arquiteturas orientadas a eventos, serverless e solu\xE7\xF5es mais simples s\xE3o leg\xEDtimos. Na aus\xEAncia de benef\xEDcio demonstr\xE1vel de distribui\xE7\xE3o, preferimos a menor topologia que satisfa\xE7a os requisitos. Microsservi\xE7os s\xE3o uma op\xE7\xE3o respeitada, n\xE3o uma obriga\xE7\xE3o nem sin\xF4nimo de Bounded Context. Um contexto pode permanecer como m\xF3dulo ou constituir um servi\xE7o independente; a separa\xE7\xE3o f\xEDsica exige ADR e responsabilidades operacionais expl\xEDcitas. Core/Lean \xE9 uma decis\xE3o sobre modelagem e implementa\xE7\xE3o, independente da topologia de deploy.

### Yesode Core \u2014 regras e risco relevantes

Organiza\xE7\xE3o por Bounded Contexts e m\xF3dulos na raiz do c\xF3digo de neg\xF3cio (por exemplo, src/Identity, src/Billing); dentro de cada m\xF3dulo Core, dom\xEDnio, aplica\xE7\xE3o, infraestrutura e fronteiras de apresenta\xE7\xE3o conforme a linguagem. Diret\xF3rios t\xE9cnicos de bootstrap, testes, deploy e componentes compartilhados podem existir, sem dominar a estrutura nem virar depend\xEAncias indiscriminadas. O dom\xEDnio \xE9 independente de frameworks de persist\xEAncia e transporte. Regras e invariantes ficam no modelo; a aplica\xE7\xE3o coordena casos de uso, autoriza\xE7\xE3o e transa\xE7\xF5es conforme responsabilidades. Reposit\xF3rios de escrita s\xE3o orientados a Aggregate Roots, n\xE3o a tabelas. Consultas de leitura podem usar proje\xE7\xF5es e portas espec\xEDficas sem reconstruir agregados desnecessariamente. Eventos, outbox, CQRS e outras t\xE9cnicas s\xE3o introduzidos quando h\xE1 necessidade demonstr\xE1vel.

### Yesode Lean \u2014 simplicidade com responsabilidade

Organiza\xE7\xE3o por capacidades e Vertical Slices autocontidas. Handlers coordenam opera\xE7\xF5es e podem usar ORM ou Query Builder diretamente para casos simples. N\xE3o criamos reposit\xF3rios gen\xE9ricos para ocultar consultas triviais. Regras relevantes continuam expl\xEDcitas; a l\xF3gica n\xE3o deve ficar espalhada em controllers, UI ou banco sem justificativa. Integra\xE7\xF5es com efeitos externos e limites de confian\xE7a s\xE3o tratadas com contratos apropriados. Seguran\xE7a, consist\xEAncia, tratamento de erros e testes permanecem obrigat\xF3rios.

### Evolu\xE7\xE3o h\xEDbrida

Classificamos por contexto, n\xE3o por tamanho de equipe ou linguagem. A arquitetura pode combinar Core e Lean, inclusive Vertical Slices dentro da Application de um Core. Em d\xFAvida, come\xE7amos com o modelo mais simples que controle os riscos conhecidos. M\xF3dulos evoluem quando surgem invariantes complexas, concorr\xEAncia, regras de estado, efeitos externos ou necessidade de isolamento.

| Crit\xE9rio | Favorece Core | Favorece Lean |
|---|---|---|
| Regras | Invariantes cruzadas, estados e c\xE1lculos | Cadastro, consulta, relat\xF3rio |
| Consequ\xEAncia de falha | Danos financeiros, privacidade ou integridade | Impacto reduzido, revers\xEDvel |
| Consist\xEAncia | Disputa de estado, transa\xE7\xF5es cr\xEDticas | Opera\xE7\xF5es simples |
| Integra\xE7\xF5es | Contratos complexos, efeitos cr\xEDticos | Poucas depend\xEAncias simples |
| Evolu\xE7\xE3o | Regras em expans\xE3o e longa manuten\xE7\xE3o | Valida\xE7\xE3o leve ou escopo delimitado |

**Crit\xE9rio de classifica\xE7\xE3o:** dois crit\xE9rios relevantes favorecem Core; um fator cr\xEDtico pode exigir tratamento Core ou arquitetura equivalente, mediante an\xE1lise expl\xEDcita de risco. Um dom\xEDnio sens\xEDvel n\xE3o pode ser flexibilizado apenas por ser MVP. Vida \xFAtil longa isoladamente n\xE3o torna DDD t\xE1tico obrigat\xF3rio.

### Padr\xF5es de implementa\xE7\xE3o

Aggregate Root, Value Object e Domain Events atendem \xE0 modelagem de neg\xF3cio; Repository, Adapter e Unit of Work ajudam a preservar fronteiras e consist\xEAncia; Factory, Strategy, State, Specification e Result atendem problemas espec\xEDficos; Outbox, Idempotency e Circuit Breaker s\xE3o op\xE7\xF5es para confiabilidade de integra\xE7\xF5es. Cada projeto nasce de uma Solution Base versionada por stack e perfil: estrutura inicial, configura\xE7\xE3o, CI, testes, conven\xE7\xF5es, lint, seguran\xE7a e contratos aplic\xE1veis. A base obrigat\xF3ria \xE9 uma funda\xE7\xE3o m\xEDnima, n\xE3o um pacote de abstra\xE7\xF5es. Templates Core e Lean demonstram implementa\xE7\xE3o de refer\xEAncia execut\xE1vel e podem ser usados no mesmo produto. O cat\xE1logo diferencia padr\xF5es obrigat\xF3rios quando seu gatilho se aplica, recomendados e opcionais; n\xE3o obriga patterns sem problema real. Cada ado\xE7\xE3o deve responder: qual problema resolve, qual custo introduz e como ser\xE1 validada?

## 4. Engenharia mensur\xE1vel

**Dire\xE7\xE3o alinhada com Filipe:** combinar DORA, SPACE, m\xE9tricas de qualidade orientadas por risco e indicadores de equipe/produto; nunca um ranking individual. Limites num\xE9ricos s\xE3o definidos por produto a partir de baseline, risco e objetivo, n\xE3o por imposi\xE7\xE3o universal.

### 4.1. Entrega \u2014 DORA

| Indicador | Medida operacional proposta |
|---|---|
| Frequ\xEAncia de deploy | Deploys de produ\xE7\xE3o bem-sucedidos por servi\xE7o e per\xEDodo |
| Lead time de mudan\xE7a | Tempo do commit at\xE9 a primeira implanta\xE7\xE3o bem-sucedida que o inclui; mediana e p90 |
| Recupera\xE7\xE3o de deploy com falha | Tempo entre falha detectada de deploy e recupera\xE7\xE3o verificada |
| Taxa de falha de mudan\xE7as | Deploys que exigiram rollback, corre\xE7\xE3o urgente ou interven\xE7\xE3o, sobre deploys observados |
| Taxa de retrabalho de deploy | Deploys n\xE3o planejados para remediar defeitos/incidentes, sobre deploys observados |

Definir eventos, denominadores e tratamento de hotfixes e rollbacks antes de comparar per\xEDodos. Sem dados suficientes, reportar \u201Camostra insuficiente\u201D, n\xE3o zero. DORA mede entrega, n\xE3o produtividade individual nem qualidade integral do produto.

### 4.2. Experi\xEAncia \u2014 SPACE

Consideramos satisfa\xE7\xE3o e bem-estar, performance entendida como resultado, atividade como contexto, comunica\xE7\xE3o e colabora\xE7\xE3o, e efici\xEAncia e fluxo. Usamos sinais como tempo de espera por revis\xE3o, fric\xE7\xE3o de ferramentas e percep\xE7\xE3o volunt\xE1ria da equipe. N\xE3o usamos vigil\xE2ncia individual, contagem de commits, horas conectadas ou volume de c\xF3digo como avalia\xE7\xE3o de desempenho.

### 4.3. Qualidade, arquitetura, seguran\xE7a e opera\xE7\xE3o

| Indicador | Uso |
|---|---|
| Cobertura de c\xF3digo alterado e regras cr\xEDticas testadas | Rastrear 100% das regras identificadas a testes; cobertura de linhas/branches \xE9 evid\xEAncia auxiliar |
| Viola\xE7\xF5es arquiteturais novas e exce\xE7\xF5es vencidas | Acompanhar degrada\xE7\xE3o e d\xEDvida t\xE9cnica |
| Complexidade, duplica\xE7\xE3o e acoplamento em pontos alterados | Detectar hotspots; metas por linguagem e contexto, n\xE3o por tamanho de arquivo |
| Falhas de CI, instabilidade da su\xEDte e tempo de feedback | Melhorar a confiabilidade e velocidade da valida\xE7\xE3o |
| Vulnerabilidades abertas por risco e tempo de exposi\xE7\xE3o | Priorizar remedia\xE7\xE3o e evitar acumular riscos |
| Incidentes e defeitos escapados | Avaliar qualidade percebida e aprender |
| Disponibilidade, lat\xEAncia p95, erros e consumo do error budget | Acompanhar objetivos por servi\xE7o; n\xE3o impor um SLO universal |
| Restaura\xE7\xE3o validada, RPO e RTO | Demonstrar recuperabilidade quando aplic\xE1vel |
| Tempo de entrega de valor e sucesso de fluxos principais | Conectar engenharia ao produto e ao cliente |

Medir inicialmente o baseline por produto; revisar mensalmente tend\xEAncias e causas e trimestralmente a estrat\xE9gia; s\xF3 ent\xE3o ratificar objetivos ajustados ao risco e \xE0 realidade. Consolidar futuramente as m\xE9tricas no Console/Observatory, sem misturar indiscriminadamente servi\xE7os e plataformas. Manter defini\xE7\xF5es, fontes, janelas e propriet\xE1rios versionados. N\xE3o criar uma nota global arbitr\xE1ria ou incentivos para manipular a m\xE9trica.

### 4.4. Corre\xE7\xE3o e performance em cada incremento

A excel\xEAncia compreende comportamento correto e desempenho percebido. A cada funcionalidade: (1) explicitar regras e crit\xE9rios de aceita\xE7\xE3o; (2) implementar e testar; (3) definir or\xE7amento de desempenho proporcional ao impacto; (4) medir representativamente; (5) otimizar os gargalos comprovados sem quebrar comportamento; (6) repetir testes, medidas e documentar regress\xF5es relevantes. N\xE3o se espera concluir todo o produto para iniciar esse ciclo. N\xE3o se exige microbenchmark de getters ou de cada fun\xE7\xE3o trivial; o desempenho \xE9 medido no n\xEDvel adequado ao impacto do usu\xE1rio ou da opera\xE7\xE3o: fun\xE7\xE3o cr\xEDtica, caso de uso, endpoint, tela ou fluxo. Fluxos cr\xEDticos e mudan\xE7as sens\xEDveis t\xEAm testes de desempenho obrigat\xF3rios. A otimiza\xE7\xE3o n\xE3o autoriza enfraquecer seguran\xE7a, consist\xEAncia ou integridade.

### 4.5. 100% das regras de neg\xF3cio, n\xE3o 100% artificial de linhas

Toda regra identificada, incluindo exce\xE7\xF5es, limiares, transi\xE7\xF5es, permiss\xF5es e combina\xE7\xF5es relevantes, deve ser relacionada a testes automatizados. A regra de neg\xF3cio \xE9 a refer\xEAncia: quando muda, atualizamos requisitos, exemplos, testes, dom\xEDnio e contratos afetados. No Core, invariantes s\xE3o exercitadas por testes de dom\xEDnio independentes de infraestrutura; no Lean, pelo n\xEDvel de teste que melhor comprove o comportamento. Testes de propriedades e muta\xE7\xE3o s\xE3o aplic\xE1veis em dom\xEDnios cr\xEDticos. Cobertura de 100% de linhas n\xE3o comprova a corre\xE7\xE3o de todas as regras nem garante que o invent\xE1rio seja completo.

Indicador proposto: regras identificadas com cen\xE1rios automatizados aplic\xE1veis aprovados / regras identificadas no escopo. A meta \xE9 100%; regras sem invent\xE1rio ou requisitos amb\xEDguos n\xE3o podem ser apresentadas como cobertura integral. Revis\xE3o humana verifica sufici\xEAncia dos cen\xE1rios, rastreabilidade e mudan\xE7as de requisito.

## 5. Pol\xEDtica de implementa\xE7\xE3o e Pull Requests

Este manifesto estabelece os fundamentos; o Engineering Standard transforma-os em regras identific\xE1veis com escopo, severidade, justificativa, m\xE9todo de verifica\xE7\xE3o e exce\xE7\xE3o.

Classifica\xE7\xE3o: **DEVE / N\xC3O DEVE** para requisitos; **DEVERIA** para recomenda\xE7\xF5es com justificativa quando desviadas; **PODE** para op\xE7\xF5es leg\xEDtimas.

Exemplos de regras candidatas:

| ID | Regra | Evid\xEAncia |
|---|---|---|
| ARCH-001 | Fronteiras arquiteturais respeitadas | Testes de depend\xEAncias e revis\xE3o |
| DOM-001 | Invariantes relevantes protegidas no Core | Testes de dom\xEDnio e revis\xE3o |
| TEST-001 | Mudan\xE7as de comportamentos cr\xEDticos verificadas | Testes e cen\xE1rios associados |
| SEC-001 | Segredos n\xE3o entram no c\xF3digo ou artefatos p\xFAblicos | Scanner e revis\xE3o |
| SEC-002 | Controles de acesso aplicados no lado confi\xE1vel | Testes positivos e negativos |
| API-001 | Contratos preservados ou migra\xE7\xE3o expl\xEDcita | Testes de contrato e an\xE1lise de compatibilidade |
| DB-001 | Mudan\xE7as relevantes de schema versionadas e recuper\xE1veis | Migra\xE7\xE3o validada e estrat\xE9gia de recupera\xE7\xE3o |
| LANG-001 | Novos identificadores t\xE9cnicos em ingl\xEAs | Revis\xE3o; exce\xE7\xF5es para contratos e nomes pr\xF3prios |
| DOC-001 | Mudan\xE7as estruturais registradas | ADR e documenta\xE7\xE3o atualizada |

A automa\xE7\xE3o pode verificar estrutura, depend\xEAncias, an\xE1lise est\xE1tica, build, testes, contratos e riscos detect\xE1veis. Modelagem, legibilidade, inten\xE7\xE3o e sufici\xEAncia dos testes requerem julgamento. Um resultado verde n\xE3o \xE9 prova total de qualidade. Um check ausente ou inconclusivo n\xE3o deve ser anunciado como aprovado. Seguran\xE7a, arquitetura aplic\xE1vel, prote\xE7\xE3o de regras e contratos, integridade e CI constituem bloqueios. Estilo automatiz\xE1vel segue o padr\xE3o por linguagem; prefer\xEAncias pessoais n\xE3o bloqueiam. A main \xE9 protegida: altera\xE7\xF5es por PR e revis\xE3o independente, gates aprovados e rastreabilidade; mudan\xE7as cr\xEDticas exigem aprova\xE7\xE3o adicional conforme risco. O bypass emergencial \xE9 restrito, auditado e sujeito \xE0 revis\xE3o posterior; n\xE3o autoriza ignorar controles essenciais de seguran\xE7a. A implementa\xE7\xE3o dos controles depende das capacidades do plano GitHub e da configura\xE7\xE3o efetiva; n\xE3o se presume prote\xE7\xE3o apenas por existir um workflow.

## 6. Forma\xE7\xE3o e documenta\xE7\xE3o

A trilha de onboarding parte do manifesto, passa por exemplos reais de Core e Lean, exerc\xEDcios de modelagem, teste e revis\xE3o, e termina em um primeiro PR supervisionado. O Handbook ensina decis\xF5es, exemplos corretos e antipadr\xF5es; o Standard define regras; ADRs justificam escolhas; Quality Gates comprovam verifica\xE7\xF5es.

**Dire\xE7\xE3o p\xFAblica alinhada com Filipe:** o futuro portal docs.yesode.com publica manifesto, metodologia, guias p\xFAblicos e documenta\xE7\xE3o de APIs da Yesode; pol\xEDticas operacionais sens\xEDveis permanecem privadas. Conte\xFAdo p\xFAblico deve passar por revis\xE3o de exposi\xE7\xE3o de dados. N\xE3o publicar segredos, topologia administrativa privada, credenciais, detalhes de acesso interno ou informa\xE7\xF5es de clientes sem autoriza\xE7\xE3o.

A documenta\xE7\xE3o das APIs deve ter uma fonte de contratos versionada (recomenda-se OpenAPI para HTTP), exemplos verific\xE1veis, autentica\xE7\xE3o, erros, limites quando aplic\xE1veis, compatibilidade, changelog e guias de integra\xE7\xE3o. Documentar webhooks, valida\xE7\xE3o de assinaturas e idempot\xEAncia quando oferecidos pelo produto. N\xE3o anunciar endpoints, SDKs ou funcionalidades ainda n\xE3o implementados.

## 7. Governan\xE7a e evolu\xE7\xE3o

O manifesto \xE9 a refer\xEAncia de princ\xEDpios. O AGENTS.md mestre aponta para a vers\xE3o autorizada do padr\xE3o e para a documenta\xE7\xE3o p\xFAblica em docs.yesode.com; instru\xE7\xF5es privadas e espec\xEDficas de cada projeto complementam a base. Agentes devem consultar a fonte versionada, n\xE3o depender de mem\xF3ria ou copiar pol\xEDticas desatualizadas. O contexto local n\xE3o reduz requisitos centrais sem exce\xE7\xE3o aprovada. O acesso a documentos e ferramentas segue menor privil\xE9gio.  O Engineering Standard, os ADRs, o cat\xE1logo de padr\xF5es, os padr\xF5es por linguagem e os validadores evoluem versionados. Cada reposit\xF3rio declara a vers\xE3o aplic\xE1vel e perfis por m\xF3dulo, com ado\xE7\xE3o progressiva nos legados. A fonte da pol\xEDtica e seus validadores deve ter controles independentes e proporcionais \xE0s capacidades da plataforma. N\xE3o se deve reescrever todos os produtos para adequar est\xE9tica ou estrutura.

Altera\xE7\xF5es estruturais exigem aprova\xE7\xE3o de Filipe e Davi, por PR versionado e ADR quando aplic\xE1vel. Revisar refer\xEAncias e controles de seguran\xE7a mensalmente e tratar vulnerabilidades relevantes imediatamente, sem esperar a revis\xE3o mensal. Exce\xE7\xF5es indicam regra, escopo, justificativa, risco residual, respons\xE1vel, controles compensat\xF3rios e validade. Para seguran\xE7a, somente riscos residuais baixos s\xE3o eleg\xEDveis, com comprova\xE7\xE3o, aprova\xE7\xE3o humana e acompanhamento; riscos cr\xEDticos e altos aplic\xE1veis n\xE3o s\xE3o aceitos como d\xEDvida a postergar. Expira\xE7\xE3o impede novas aprova\xE7\xF5es dentro do escopo at\xE9 a corre\xE7\xE3o ou reavalia\xE7\xE3o formal; renova\xE7\xE3o n\xE3o \xE9 autom\xE1tica. Controles essenciais n\xE3o podem ser silenciosamente ignorados.

## 8. Registro de decis\xF5es \u2014 62 itens

O quadro abaixo registra o alinhamento com Filipe. As alternativas recomendadas foram aceitas em bloco, exceto as observa\xE7\xF5es expressas, consolidadas nos itens identificados. Ainda n\xE3o representa aprova\xE7\xE3o formal conjunta.

| ID | Decis\xE3o |
|---|---|
| 01 | Topologia escolhida conforme o problema; microsservi\xE7os, mon\xF3lito modular e alternativas avaliados por ADR. |
| 02 | Core e Lean coexistem no mesmo produto. |
| 03 | Perfil por risco, regras, consist\xEAncia e custo de mudan\xE7a. |
| 04 | Dom\xEDnios ricos para regras e invariantes relevantes. |
| 05 | Bounded Contexts/m\xF3dulos na raiz de neg\xF3cio; Clean/Hexagonal dentro de cada Core. |
| 06 | Solution Base versionada com templates por stack/perfil e cat\xE1logo contextual de patterns e antipadr\xF5es. |
| 07 | Abstra\xE7\xF5es nas fronteiras e onde existe necessidade concreta. |
| 08 | C\xF3digo e commits em ingl\xEAs; documenta\xE7\xE3o interna em PT-BR; p\xFAblica preparada para internacionaliza\xE7\xE3o. |
| 09 | Stacks preferenciais; alternativas justificadas. |
| 10 | Formata\xE7\xE3o automatizada por linguagem. |
| 11 | Complexidade, coes\xE3o, acoplamento e responsabilidade contextualizados. |
| 12 | Depend\xEAncias avaliadas por necessidade, manuten\xE7\xE3o, licen\xE7a, seguran\xE7a e custo. |
| 13 | TDD preferencial, especialmente nos dom\xEDnios cr\xEDticos; testes de comportamento obrigat\xF3rios. |
| 14 | 100% das regras de neg\xF3cio identificadas rastreadas a cen\xE1rios automatizados; metas t\xE9cnicas por perfil. |
| 15 | Testes de muta\xE7\xE3o aplic\xE1veis aos dom\xEDnios cr\xEDticos. |
| 16 | Testes de arquitetura no Core; fronteiras aplic\xE1veis verificadas no Lean. |
| 17 | Integra\xE7\xE3o e E2E nos fluxos cr\xEDticos. |
| 18 | Corre\xE7\xE3o, medi\xE7\xE3o e otimiza\xE7\xE3o incrementais; testes de performance nos fluxos cr\xEDticos e mudan\xE7as relevantes. |
| 19 | OWASP ASVS e NIST SSDF como refer\xEAncias, com revis\xE3o mensal. |
| 20 | Threat Modeling para sistemas cr\xEDticos, novas fronteiras e altera\xE7\xF5es sens\xEDveis. |
| 21 | Bloquear riscos cr\xEDticos e altos aplic\xE1veis; demais riscos acompanhados com prazo. |
| 22 | Secure/Privacy by Design, menor privil\xE9gio, defesa em profundidade e abordagem Zero Trust por padr\xE3o, controles proporcionais. |
| 23 | Exce\xE7\xE3o de seguran\xE7a s\xF3 com risco residual baixo; controles essenciais n\xE3o dispensados; expira\xE7\xE3o e acompanhamento. |
| 24 | HTTP/REST quando simples e suficiente; outros protocolos conforme necessidade; nenhum API layer artificial quando desnecess\xE1rio. |
| 25 | OpenAPI para APIs HTTP aplic\xE1veis, contratos e exemplos versionados. |
| 26 | Compatibilidade retroativa, contratos expl\xEDcitos e deprecia\xE7\xE3o planejada. |
| 27 | Reposit\xF3rios por Aggregate Root no Core; consultas/proje\xE7\xF5es espec\xEDficas; ORM direto no Lean. |
| 28 | Migra\xE7\xF5es, propriedade de dados, integridade, reten\xE7\xE3o, backup e isolamento conforme risco. |
| 29 | Trunk-based adaptado a PRs curtos, branches tempor\xE1rias e main protegida. |
| 30 | Conventional Commits em ingl\xEAs. |
| 31 | Seguran\xE7a, arquitetura aplic\xE1vel, testes cr\xEDticos, contratos, integridade e CI bloqueiam aprova\xE7\xE3o. |
| 32 | Revis\xE3o humana independente; aprova\xE7\xE3o adicional em mudan\xE7as cr\xEDticas. |
| 33 | IA revisa e auxilia; humanos analisam inten\xE7\xE3o, valor e risco de neg\xF3cio e aprovam. |
| 34 | Bypass emergencial restrito, auditado e revisado; sem dispensa de controles essenciais. |
| 35 | Releases automatizados conforme risco, com gates, evid\xEAncias e aprova\xE7\xE3o quando necess\xE1ria. |
| 36 | DORA, SPACE, qualidade, confiabilidade e resultados de produto. |
| 37 | M\xE9tricas de processos, equipes e produtos; sem ranking individual. |
| 38 | Baseline e metas progressivas por risco. |
| 39 | Acoplamento, ciclos, complexidade, viola\xE7\xF5es, hotspots e d\xEDvida. |
| 40 | GitHub e validadores como fontes; futura consolida\xE7\xE3o no Console/Observatory. |
| 41 | Revis\xE3o mensal de engenharia e trimestral de estrat\xE9gia. |
| 42 | Logs estruturados, m\xE9tricas, traces e correla\xE7\xE3o conforme necessidade. |
| 43 | SLIs, SLOs e error budgets por produto e criticidade. |
| 44 | RPO/RTO proporcionais e restaura\xE7\xE3o periodicamente validada. |
| 45 | Incidentes classificados, comunica\xE7\xE3o, recupera\xE7\xE3o e post-mortem sem culpabiliza\xE7\xE3o. |
| 46 | Frontend por neg\xF3cio e funcionalidades, componentes e design system. |
| 47 | Mobile-first para produtos com UI, com experi\xEAncias espec\xEDficas para telas e dispositivos; mobile prioriza a\xE7\xF5es e concis\xE3o sem perder informa\xE7\xE3o essencial. |
| 48 | WCAG 2.2 AA como objetivo verific\xE1vel. |
| 49 | Fundamentos e componentes compartilhados; identidade pr\xF3pria por produto. |
| 50 | IA obedece \xE0s mesmas pol\xEDticas, limites de acesso e revis\xE3o humana. |
| 51 | AGENTS.md mestre versionado, consulta \xE0 documenta\xE7\xE3o autorizada e complementos locais. |
| 52 | Agentes implementam, testam e preparam PRs no escopo; opera\xE7\xF5es cr\xEDticas exigem autoriza\xE7\xE3o. |
| 53 | Classifica\xE7\xE3o de dados, controles de acesso, contexto m\xEDnimo e prote\xE7\xE3o de segredos/clientes. |
| 54 | Handbook, trilha pr\xE1tica, exemplos e primeiro PR supervisionado. |
| 55 | ADR para decis\xF5es estruturais, tecnologias relevantes e mudan\xE7as de arquitetura. |
| 56 | Filipe e Davi aprovam altera\xE7\xF5es estruturais; evolu\xE7\xE3o por PR/ADR. |
| 57 | D\xEDvida registrada por risco; bloquear novas viola\xE7\xF5es relevantes. |
| 58 | Auditoria e baseline nos legados; adequa\xE7\xE3o progressiva. |
| 59 | Manifesto, metodologia, guias e APIs p\xFAblicos; pol\xEDticas operacionais sens\xEDveis privadas. |
| 60 | Portal PT-BR por padr\xE3o, com ingl\xEAs para internacionaliza\xE7\xE3o. |
| 61 | Docs as Code, Markdown/MDX versionados e publica\xE7\xE3o automatizada. |
| 62 | Engineering Standard em reposit\xF3rio pr\xF3prio; portal independente consome conte\xFAdo versionado e autorizado. |

## 9. Pr\xF3ximas entregas

1. Ratificar esta revis\xE3o com Filipe e Davi e registrar o ADR que complementa ou substitui o original.
2. Consolidar Engineering Standard, Handbook, cat\xE1logo de padr\xF5es, matriz de revis\xE3o e templates das Solution Bases.
3. Estabelecer invent\xE1rio de regras de neg\xF3cio e evid\xEAncias por produto, validadores reproduz\xEDveis e processo de exce\xE7\xF5es.
4. Validar Quality Gates em um reposit\xF3rio piloto; garantir que o candidato avaliado n\xE3o consiga desativar seu pr\xF3prio gate.
5. Auditar reposit\xF3rios existentes em modo somente leitura antes de impor gates. Adotar controles progressivamente, sem refatora\xE7\xF5es em massa.
6. Projetar docs.yesode.com com separa\xE7\xE3o entre conte\xFAdo p\xFAblico e privado e integrar m\xE9tricas \xE0 medida que houver dados confi\xE1veis.

N\xE3o foram alterados reposit\xF3rios, DNS, workflows, infraestrutura ou regras do GitHub. Implementa\xE7\xE3o, publica\xE7\xE3o e limites num\xE9ricos espec\xEDficos ainda ser\xE3o planejados. A edi\xE7\xE3o do manifesto n\xE3o equivale \xE0 aplica\xE7\xE3o da pol\xEDtica.

## 10. Refer\xEAncias de apoio

As seguintes refer\xEAncias fundamentam a proposta sem substituir decis\xF5es pr\xF3prias da Yesode. A ado\xE7\xE3o de pr\xE1ticas n\xE3o implica certifica\xE7\xE3o ou conformidade formal.

- DORA \u2014 evolu\xE7\xE3o das m\xE9tricas de entrega: https://dora.dev/insights/dora-metrics-history/
- Forsgren et al. \u2014 The SPACE of Developer Productivity: https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/
- NIST \u2014 Secure Software Development Framework, SP 800-218: https://csrc.nist.gov/pubs/sp/800/218/final
- OWASP \u2014 Application Security Verification Standard: https://asvs.owasp.org/
- Google SRE \u2014 Embracing Risk: https://sre.google/sre-book/embracing-risk/
- OpenAPI Initiative \u2014 OpenAPI Specification: https://spec.openapis.org/oas/latest.html

---

**A arquitetura existe para servir ao neg\xF3cio. A qualidade existe para sustentar a confian\xE7a. A engenharia existe para entregar valor de maneira respons\xE1vel.**`,searchText:`yesode engineering manifesto
vers\xE3o: 0.2.0 \u2014 alinhamento consolidado por filipe  
data: 18 de dezembro de 2026  
fundamento: adr-001 \u2014 padr\xE3o arquitetural e manifesto de engenharia da yesode, de 16/12/2026, po
# yesode engineering manifesto

**vers\xE3o:** 0.2.0 \u2014 alinhamento consolidado por filipe  
**data:** 18 de dezembro de 2026  
**fundamento:** adr-001 \u2014 padr\xE3o arquitetural e manifesto de engenharia da yesode, de 16/12/2026, por filipe nogueira e davi ribeiro.  
**escopo:** todos os softwares, bibliotecas, apis, automa\xE7\xF5es, infraestrutura como c\xF3digo e produtos desenvolvidos ou mantidos pela yesode.  
**status:** decis\xF5es alinhadas com filipe nogueira; ratifica\xE7\xE3o conjunta com davi ribeiro pendente. n\xE3o substitui formalmente o adr-001 nem ativa qualquer pol\xEDtica de bloqueio.

> constru\xEDmos software que representa o neg\xF3cio, protege as pessoas, entrega valor e permanece compreens\xEDvel ao longo do tempo. buscamos a menor complexidade capaz de sustentar a qualidade, a seguran\xE7a e a evolu\xE7\xE3o exigidas pelo problema.

## 1. prop\xF3sito

a engenharia da yesode deve produzir resultados confi\xE1veis para clientes e usu\xE1rios, sem depender de conhecimento t\xE1cito, hero\xEDsmo operacional ou da prefer\xEAncia t\xE9cnica de um \xFAnico engenheiro. nossas decis\xF5es devem ser ensin\xE1veis, verific\xE1veis, justific\xE1veis e evolutivas.

qualidade \xE9 a capacidade de atender a uma necessidade real com seguran\xE7a, corre\xE7\xE3o, simplicidade, desempenho, manuten\xE7\xE3o e custo proporcionais. arquitetura serve a esse resultado; n\xE3o \xE9 um fim em si mesma.

## 2. princ\xEDpios

### 2.1. o neg\xF3cio vem primeiro

a estrutura do software deve revelar sua finalidade. organizamos o c\xF3digo por capacidades, contextos e casos de uso (screaming architecture). o vocabul\xE1rio t\xE9cnico deve refletir a linguagem do neg\xF3cio, inclusive ao traduzir conceitos para o ingl\xEAs.

### 2.2. o dom\xEDnio protege suas invariantes

modelamos regras relevantes com ddd e dom\xEDnios ricos. entidades t\xEAm identidade e comportamento; value objects representam conceitos e restri\xE7\xF5es; agregados delimitam consist\xEAncia. estados inv\xE1lidos devem ser dif\xEDceis de construir e imposs\xEDveis de persistir por fluxos autorizados. n\xE3o introduzimos agregados, eventos e abstra\xE7\xF5es onde n\xE3o h\xE1 comportamento que os justifique.

### 2.3. fronteiras expl\xEDcitas, depend\xEAncias conscientes

preferimos m\xF3dulos coesos, contratos expl\xEDcitos e depend\xEAncias direcionadas para pol\xEDticas est\xE1veis. no core, dom\xEDnio e aplica\xE7\xE3o n\xE3o dependem diretamente dos mecanismos externos. portas e adaptadores isolam integra\xE7\xF5es. a infraestrutura \xE9 substitu\xEDvel na medida em que o contrato e as diferen\xE7as sem\xE2nticas permitem; n\xE3o prometemos substitui\xE7\xF5es gratuitas.

### 2.4. simplicidade \xE9 disciplina

aplicamos solid, clean code, yagni e separa\xE7\xE3o de responsabilidades de modo pragm\xE1tico. nomes revelam inten\xE7\xE3o, fun\xE7\xF5es t\xEAm prop\xF3sito claro e duplica\xE7\xE3o s\xF3 \xE9 abstra\xEDda quando a sem\xE2ntica \xE9 realmente compartilhada. preferimos uma implementa\xE7\xE3o direta e compreens\xEDvel a uma hierarquia gen\xE9rica sem necessidade concreta.

### 2.5. corre\xE7\xE3o demonstr\xE1vel

testes fazem parte da arquitetura. comportamentos, invariantes, contratos, falhas esperadas, concorr\xEAncia relevante e fronteiras de confian\xE7a devem ser verific\xE1veis. a aprova\xE7\xE3o de uma su\xEDte n\xE3o elimina a necessidade de revis\xE3o ou valida\xE7\xE3o operacional. n\xE3o alteramos testes para esconder defeitos.

### 2.6. seguran\xE7a e privacidade desde o in\xEDcio

aplicamos menor privil\xE9gio, autentica\xE7\xE3o e autoriza\xE7\xE3o expl\xEDcitas, isolamento de ambientes e dados, valida\xE7\xE3o de entradas, prote\xE7\xE3o de credenciais e depend\xEAncias, e tratamento seguro de falhas. a criticidade orienta a profundidade de verifica\xE7\xF5es, n\xE3o a exist\xEAncia da seguran\xE7a. consideramos amea\xE7as tanto no desenho quanto durante a opera\xE7\xE3o. n\xE3o fazemos alega\xE7\xF5es de certifica\xE7\xE3o ou conformidade sem evid\xEAncias.

### 2.7. entregas pequenas e recuper\xE1veis

preferimos mudan\xE7as coesas, revis\xE1veis, incrementais, com crit\xE9rios de aceita\xE7\xE3o e estrat\xE9gia de recupera\xE7\xE3o proporcionais ao risco. um release deve ser rastre\xE1vel ao c\xF3digo, \xE0s verifica\xE7\xF5es e \xE0s aprova\xE7\xF5es pertinentes. promo\xE7\xE3o, deploy e opera\xE7\xE3o s\xE3o etapas distintas.

### 2.8. software \xE9 um servi\xE7o em opera\xE7\xE3o

projetamos para diagnosticar falhas, recuperar servi\xE7o, restaurar dados e evoluir contratos. definimos objetivos observ\xE1veis de confiabilidade conforme o contexto. coletamos somente telemetria \xFAtil e protegemos informa\xE7\xF5es sens\xEDveis. evitamos exigir disponibilidade ou complexidade operacional que o produto n\xE3o consegue sustentar.

### 2.9. c\xF3digo comunica

identificadores, nomes t\xE9cnicos, contratos novos, endpoints, esquemas e commits s\xE3o escritos em ingl\xEAs. documenta\xE7\xE3o interna, adrs, guias de neg\xF3cio e comunica\xE7\xE3o com clientes brasileiros utilizam portugu\xEAs (pt-br), com vers\xF5es em outros idiomas quando necess\xE1rio. textos da interface seguem o idioma do usu\xE1rio. nomes pr\xF3prios, termos de neg\xF3cio intraduz\xEDveis e contratos legados externos s\xE3o tratados explicitamente; n\xE3o se altera um contrato existente apenas para padronizar idioma.

### 2.10. qualidade \xE9 coletiva e sustentabilidade importa

avaliam-se processos e resultados de equipes e produtos, n\xE3o linhas de c\xF3digo ou rankings de pessoas. o ritmo de entrega deve ser sustent\xE1vel. feedback \xE9 espec\xEDfico e respeitoso. desenvolvedores e agentes de ia obedecem aos mesmos crit\xE9rios; a responsabilidade e a aprova\xE7\xE3o final s\xE3o humanas.

## 3. arquitetura de refer\xEAncia

a yesode n\xE3o imp\xF5e uma topologia \xFAnica. escolhemos por problema, fronteiras de neg\xF3cio, consist\xEAncia, isolamento de falhas, escala, autonomia de entrega, capacidade operacional e custo. mon\xF3litos modulares, microsservi\xE7os, arquiteturas orientadas a eventos, serverless e solu\xE7\xF5es mais simples s\xE3o leg\xEDtimos. na aus\xEAncia de benef\xEDcio demonstr\xE1vel de distribui\xE7\xE3o, preferimos a menor topologia que satisfa\xE7a os requisitos. microsservi\xE7os s\xE3o uma op\xE7\xE3o respeitada, n\xE3o uma obriga\xE7\xE3o nem sin\xF4nimo de bounded context. um contexto pode permanecer como m\xF3dulo ou constituir um servi\xE7o independente; a separa\xE7\xE3o f\xEDsica exige adr e responsabilidades operacionais expl\xEDcitas. core/lean \xE9 uma decis\xE3o sobre modelagem e implementa\xE7\xE3o, independente da topologia de deploy.

### yesode core \u2014 regras e risco relevantes

organiza\xE7\xE3o por bounded contexts e m\xF3dulos na raiz do c\xF3digo de neg\xF3cio (por exemplo, src/identity, src/billing); dentro de cada m\xF3dulo core, dom\xEDnio, aplica\xE7\xE3o, infraestrutura e fronteiras de apresenta\xE7\xE3o conforme a linguagem. diret\xF3rios t\xE9cnicos de bootstrap, testes, deploy e componentes compartilhados podem existir, sem dominar a estrutura nem virar depend\xEAncias indiscriminadas. o dom\xEDnio \xE9 independente de frameworks de persist\xEAncia e transporte. regras e invariantes ficam no modelo; a aplica\xE7\xE3o coordena casos de uso, autoriza\xE7\xE3o e transa\xE7\xF5es conforme responsabilidades. reposit\xF3rios de escrita s\xE3o orientados a aggregate roots, n\xE3o a tabelas. consultas de leitura podem usar proje\xE7\xF5es e portas espec\xEDficas sem reconstruir agregados desnecessariamente. eventos, outbox, cqrs e outras t\xE9cnicas s\xE3o introduzidos quando h\xE1 necessidade demonstr\xE1vel.

### yesode lean \u2014 simplicidade com responsabilidade

organiza\xE7\xE3o por capacidades e vertical slices autocontidas. handlers coordenam opera\xE7\xF5es e podem usar orm ou query builder diretamente para casos simples. n\xE3o criamos reposit\xF3rios gen\xE9ricos para ocultar consultas triviais. regras relevantes continuam expl\xEDcitas; a l\xF3gica n\xE3o deve ficar espalhada em controllers, ui ou banco sem justificativa. integra\xE7\xF5es com efeitos externos e limites de confian\xE7a s\xE3o tratadas com contratos apropriados. seguran\xE7a, consist\xEAncia, tratamento de erros e testes permanecem obrigat\xF3rios.

### evolu\xE7\xE3o h\xEDbrida

classificamos por contexto, n\xE3o por tamanho de equipe ou linguagem. a arquitetura pode combinar core e lean, inclusive vertical slices dentro da application de um core. em d\xFAvida, come\xE7amos com o modelo mais simples que controle os riscos conhecidos. m\xF3dulos evoluem quando surgem invariantes complexas, concorr\xEAncia, regras de estado, efeitos externos ou necessidade de isolamento.

| crit\xE9rio | favorece core | favorece lean |
|---|---|---|
| regras | invariantes cruzadas, estados e c\xE1lculos | cadastro, consulta, relat\xF3rio |
| consequ\xEAncia de falha | danos financeiros, privacidade ou integridade | impacto reduzido, revers\xEDvel |
| consist\xEAncia | disputa de estado, transa\xE7\xF5es cr\xEDticas | opera\xE7\xF5es simples |
| integra\xE7\xF5es | contratos complexos, efeitos cr\xEDticos | poucas depend\xEAncias simples |
| evolu\xE7\xE3o | regras em expans\xE3o e longa manuten\xE7\xE3o | valida\xE7\xE3o leve ou escopo delimitado |

**crit\xE9rio de classifica\xE7\xE3o:** dois crit\xE9rios relevantes favorecem core; um fator cr\xEDtico pode exigir tratamento core ou arquitetura equivalente, mediante an\xE1lise expl\xEDcita de risco. um dom\xEDnio sens\xEDvel n\xE3o pode ser flexibilizado apenas por ser mvp. vida \xFAtil longa isoladamente n\xE3o torna ddd t\xE1tico obrigat\xF3rio.

### padr\xF5es de implementa\xE7\xE3o

aggregate root, value object e domain events atendem \xE0 modelagem de neg\xF3cio; repository, adapter e unit of work ajudam a preservar fronteiras e consist\xEAncia; factory, strategy, state, specification e result atendem problemas espec\xEDficos; outbox, idempotency e circuit breaker s\xE3o op\xE7\xF5es para confiabilidade de integra\xE7\xF5es. cada projeto nasce de uma solution base versionada por stack e perfil: estrutura inicial, configura\xE7\xE3o, ci, testes, conven\xE7\xF5es, lint, seguran\xE7a e contratos aplic\xE1veis. a base obrigat\xF3ria \xE9 uma funda\xE7\xE3o m\xEDnima, n\xE3o um pacote de abstra\xE7\xF5es. templates core e lean demonstram implementa\xE7\xE3o de refer\xEAncia execut\xE1vel e podem ser usados no mesmo produto. o cat\xE1logo diferencia padr\xF5es obrigat\xF3rios quando seu gatilho se aplica, recomendados e opcionais; n\xE3o obriga patterns sem problema real. cada ado\xE7\xE3o deve responder: qual problema resolve, qual custo introduz e como ser\xE1 validada?

## 4. engenharia mensur\xE1vel

**dire\xE7\xE3o alinhada com filipe:** combinar dora, space, m\xE9tricas de qualidade orientadas por risco e indicadores de equipe/produto; nunca um ranking individual. limites num\xE9ricos s\xE3o definidos por produto a partir de baseline, risco e objetivo, n\xE3o por imposi\xE7\xE3o universal.

### 4.1. entrega \u2014 dora

| indicador | medida operacional proposta |
|---|---|
| frequ\xEAncia de deploy | deploys de produ\xE7\xE3o bem-sucedidos por servi\xE7o e per\xEDodo |
| lead time de mudan\xE7a | tempo do commit at\xE9 a primeira implanta\xE7\xE3o bem-sucedida que o inclui; mediana e p90 |
| recupera\xE7\xE3o de deploy com falha | tempo entre falha detectada de deploy e recupera\xE7\xE3o verificada |
| taxa de falha de mudan\xE7as | deploys que exigiram rollback, corre\xE7\xE3o urgente ou interven\xE7\xE3o, sobre deploys observados |
| taxa de retrabalho de deploy | deploys n\xE3o planejados para remediar defeitos/incidentes, sobre deploys observados |

definir eventos, denominadores e tratamento de hotfixes e rollbacks antes de comparar per\xEDodos. sem dados suficientes, reportar \u201Camostra insuficiente\u201D, n\xE3o zero. dora mede entrega, n\xE3o produtividade individual nem qualidade integral do produto.

### 4.2. experi\xEAncia \u2014 space

consideramos satisfa\xE7\xE3o e bem-estar, performance entendida como resultado, atividade como contexto, comunica\xE7\xE3o e colabora\xE7\xE3o, e efici\xEAncia e fluxo. usamos sinais como tempo de espera por revis\xE3o, fric\xE7\xE3o de ferramentas e percep\xE7\xE3o volunt\xE1ria da equipe. n\xE3o usamos vigil\xE2ncia individual, contagem de commits, horas conectadas ou volume de c\xF3digo como avalia\xE7\xE3o de desempenho.

### 4.3. qualidade, arquitetura, seguran\xE7a e opera\xE7\xE3o

| indicador | uso |
|---|---|
| cobertura de c\xF3digo alterado e regras cr\xEDticas testadas | rastrear 100% das regras identificadas a testes; cobertura de linhas/branches \xE9 evid\xEAncia auxiliar |
| viola\xE7\xF5es arquiteturais novas e exce\xE7\xF5es vencidas | acompanhar degrada\xE7\xE3o e d\xEDvida t\xE9cnica |
| complexidade, duplica\xE7\xE3o e acoplamento em pontos alterados | detectar hotspots; metas por linguagem e contexto, n\xE3o por tamanho de arquivo |
| falhas de ci, instabilidade da su\xEDte e tempo de feedback | melhorar a confiabilidade e velocidade da valida\xE7\xE3o |
| vulnerabilidades abertas por risco e tempo de exposi\xE7\xE3o | priorizar remedia\xE7\xE3o e evitar acumular riscos |
| incidentes e defeitos escapados | avaliar qualidade percebida e aprender |
| disponibilidade, lat\xEAncia p95, erros e consumo do error budget | acompanhar objetivos por servi\xE7o; n\xE3o impor um slo universal |
| restaura\xE7\xE3o validada, rpo e rto | demonstrar recuperabilidade quando aplic\xE1vel |
| tempo de entrega de valor e sucesso de fluxos principais | conectar engenharia ao produto e ao cliente |

medir inicialmente o baseline por produto; revisar mensalmente tend\xEAncias e causas e trimestralmente a estrat\xE9gia; s\xF3 ent\xE3o ratificar objetivos ajustados ao risco e \xE0 realidade. consolidar futuramente as m\xE9tricas no console/observatory, sem misturar indiscriminadamente servi\xE7os e plataformas. manter defini\xE7\xF5es, fontes, janelas e propriet\xE1rios versionados. n\xE3o criar uma nota global arbitr\xE1ria ou incentivos para manipular a m\xE9trica.

### 4.4. corre\xE7\xE3o e performance em cada incremento

a excel\xEAncia compreende comportamento correto e desempenho percebido. a cada funcionalidade: (1) explicitar regras e crit\xE9rios de aceita\xE7\xE3o; (2) implementar e testar; (3) definir or\xE7amento de desempenho proporcional ao impacto; (4) medir representativamente; (5) otimizar os gargalos comprovados sem quebrar comportamento; (6) repetir testes, medidas e documentar regress\xF5es relevantes. n\xE3o se espera concluir todo o produto para iniciar esse ciclo. n\xE3o se exige microbenchmark de getters ou de cada fun\xE7\xE3o trivial; o desempenho \xE9 medido no n\xEDvel adequado ao impacto do usu\xE1rio ou da opera\xE7\xE3o: fun\xE7\xE3o cr\xEDtica, caso de uso, endpoint, tela ou fluxo. fluxos cr\xEDticos e mudan\xE7as sens\xEDveis t\xEAm testes de desempenho obrigat\xF3rios. a otimiza\xE7\xE3o n\xE3o autoriza enfraquecer seguran\xE7a, consist\xEAncia ou integridade.

### 4.5. 100% das regras de neg\xF3cio, n\xE3o 100% artificial de linhas

toda regra identificada, incluindo exce\xE7\xF5es, limiares, transi\xE7\xF5es, permiss\xF5es e combina\xE7\xF5es relevantes, deve ser relacionada a testes automatizados. a regra de neg\xF3cio \xE9 a refer\xEAncia: quando muda, atualizamos requisitos, exemplos, testes, dom\xEDnio e contratos afetados. no core, invariantes s\xE3o exercitadas por testes de dom\xEDnio independentes de infraestrutura; no lean, pelo n\xEDvel de teste que melhor comprove o comportamento. testes de propriedades e muta\xE7\xE3o s\xE3o aplic\xE1veis em dom\xEDnios cr\xEDticos. cobertura de 100% de linhas n\xE3o comprova a corre\xE7\xE3o de todas as regras nem garante que o invent\xE1rio seja completo.

indicador proposto: regras identificadas com cen\xE1rios automatizados aplic\xE1veis aprovados / regras identificadas no escopo. a meta \xE9 100%; regras sem invent\xE1rio ou requisitos amb\xEDguos n\xE3o podem ser apresentadas como cobertura integral. revis\xE3o humana verifica sufici\xEAncia dos cen\xE1rios, rastreabilidade e mudan\xE7as de requisito.

## 5. pol\xEDtica de implementa\xE7\xE3o e pull requests

este manifesto estabelece os fundamentos; o engineering standard transforma-os em regras identific\xE1veis com escopo, severidade, justificativa, m\xE9todo de verifica\xE7\xE3o e exce\xE7\xE3o.

classifica\xE7\xE3o: **deve / n\xE3o deve** para requisitos; **deveria** para recomenda\xE7\xF5es com justificativa quando desviadas; **pode** para op\xE7\xF5es leg\xEDtimas.

exemplos de regras candidatas:

| id | regra | evid\xEAncia |
|---|---|---|
| arch-001 | fronteiras arquiteturais respeitadas | testes de depend\xEAncias e revis\xE3o |
| dom-001 | invariantes relevantes protegidas no core | testes de dom\xEDnio e revis\xE3o |
| test-001 | mudan\xE7as de comportamentos cr\xEDticos verificadas | testes e cen\xE1rios associados |
| sec-001 | segredos n\xE3o entram no c\xF3digo ou artefatos p\xFAblicos | scanner e revis\xE3o |
| sec-002 | controles de acesso aplicados no lado confi\xE1vel | testes positivos e negativos |
| api-001 | contratos preservados ou migra\xE7\xE3o expl\xEDcita | testes de contrato e an\xE1lise de compatibilidade |
| db-001 | mudan\xE7as relevantes de schema versionadas e recuper\xE1veis | migra\xE7\xE3o validada e estrat\xE9gia de recupera\xE7\xE3o |
| lang-001 | novos identificadores t\xE9cnicos em ingl\xEAs | revis\xE3o; exce\xE7\xF5es para contratos e nomes pr\xF3prios |
| doc-001 | mudan\xE7as estruturais registradas | adr e documenta\xE7\xE3o atualizada |

a automa\xE7\xE3o pode verificar estrutura, depend\xEAncias, an\xE1lise est\xE1tica, build, testes, contratos e riscos detect\xE1veis. modelagem, legibilidade, inten\xE7\xE3o e sufici\xEAncia dos testes requerem julgamento. um resultado verde n\xE3o \xE9 prova total de qualidade. um check ausente ou inconclusivo n\xE3o deve ser anunciado como aprovado. seguran\xE7a, arquitetura aplic\xE1vel, prote\xE7\xE3o de regras e contratos, integridade e ci constituem bloqueios. estilo automatiz\xE1vel segue o padr\xE3o por linguagem; prefer\xEAncias pessoais n\xE3o bloqueiam. a main \xE9 protegida: altera\xE7\xF5es por pr e revis\xE3o independente, gates aprovados e rastreabilidade; mudan\xE7as cr\xEDticas exigem aprova\xE7\xE3o adicional conforme risco. o bypass emergencial \xE9 restrito, auditado e sujeito \xE0 revis\xE3o posterior; n\xE3o autoriza ignorar controles essenciais de seguran\xE7a. a implementa\xE7\xE3o dos controles depende das capacidades do plano github e da configura\xE7\xE3o efetiva; n\xE3o se presume prote\xE7\xE3o apenas por existir um workflow.

## 6. forma\xE7\xE3o e documenta\xE7\xE3o

a trilha de onboarding parte do manifesto, passa por exemplos reais de core e lean, exerc\xEDcios de modelagem, teste e revis\xE3o, e termina em um primeiro pr supervisionado. o handbook ensina decis\xF5es, exemplos corretos e antipadr\xF5es; o standard define regras; adrs justificam escolhas; quality gates comprovam verifica\xE7\xF5es.

**dire\xE7\xE3o p\xFAblica alinhada com filipe:** o futuro portal docs.yesode.com publica manifesto, metodologia, guias p\xFAblicos e documenta\xE7\xE3o de apis da yesode; pol\xEDticas operacionais sens\xEDveis permanecem privadas. conte\xFAdo p\xFAblico deve passar por revis\xE3o de exposi\xE7\xE3o de dados. n\xE3o publicar segredos, topologia administrativa privada, credenciais, detalhes de acesso interno ou informa\xE7\xF5es de clientes sem autoriza\xE7\xE3o.

a documenta\xE7\xE3o das apis deve ter uma fonte de contratos versionada (recomenda-se openapi para http), exemplos verific\xE1veis, autentica\xE7\xE3o, erros, limites quando aplic\xE1veis, compatibilidade, changelog e guias de integra\xE7\xE3o. documentar webhooks, valida\xE7\xE3o de assinaturas e idempot\xEAncia quando oferecidos pelo produto. n\xE3o anunciar endpoints, sdks ou funcionalidades ainda n\xE3o implementados.

## 7. governan\xE7a e evolu\xE7\xE3o

o manifesto \xE9 a refer\xEAncia de princ\xEDpios. o agents.md mestre aponta para a vers\xE3o autorizada do padr\xE3o e para a documenta\xE7\xE3o p\xFAblica em docs.yesode.com; instru\xE7\xF5es privadas e espec\xEDficas de cada projeto complementam a base. agentes devem consultar a fonte versionada, n\xE3o depender de mem\xF3ria ou copiar pol\xEDticas desatualizadas. o contexto local n\xE3o reduz requisitos centrais sem exce\xE7\xE3o aprovada. o acesso a documentos e ferramentas segue menor privil\xE9gio.  o engineering standard, os adrs, o cat\xE1logo de padr\xF5es, os padr\xF5es por linguagem e os validadores evoluem versionados. cada reposit\xF3rio declara a vers\xE3o aplic\xE1vel e perfis por m\xF3dulo, com ado\xE7\xE3o progressiva nos legados. a fonte da pol\xEDtica e seus validadores deve ter controles independentes e proporcionais \xE0s capacidades da plataforma. n\xE3o se deve reescrever todos os produtos para adequar est\xE9tica ou estrutura.

altera\xE7\xF5es estruturais exigem aprova\xE7\xE3o de filipe e davi, por pr versionado e adr quando aplic\xE1vel. revisar refer\xEAncias e controles de seguran\xE7a mensalmente e tratar vulnerabilidades relevantes imediatamente, sem esperar a revis\xE3o mensal. exce\xE7\xF5es indicam regra, escopo, justificativa, risco residual, respons\xE1vel, controles compensat\xF3rios e validade. para seguran\xE7a, somente riscos residuais baixos s\xE3o eleg\xEDveis, com comprova\xE7\xE3o, aprova\xE7\xE3o humana e acompanhamento; riscos cr\xEDticos e altos aplic\xE1veis n\xE3o s\xE3o aceitos como d\xEDvida a postergar. expira\xE7\xE3o impede novas aprova\xE7\xF5es dentro do escopo at\xE9 a corre\xE7\xE3o ou reavalia\xE7\xE3o formal; renova\xE7\xE3o n\xE3o \xE9 autom\xE1tica. controles essenciais n\xE3o podem ser silenciosamente ignorados.

## 8. registro de decis\xF5es \u2014 62 itens

o quadro abaixo registra o alinhamento com filipe. as alternativas recomendadas foram aceitas em bloco, exceto as observa\xE7\xF5es expressas, consolidadas nos itens identificados. ainda n\xE3o representa aprova\xE7\xE3o formal conjunta.

| id | decis\xE3o |
|---|---|
| 01 | topologia escolhida conforme o problema; microsservi\xE7os, mon\xF3lito modular e alternativas avaliados por adr. |
| 02 | core e lean coexistem no mesmo produto. |
| 03 | perfil por risco, regras, consist\xEAncia e custo de mudan\xE7a. |
| 04 | dom\xEDnios ricos para regras e invariantes relevantes. |
| 05 | bounded contexts/m\xF3dulos na raiz de neg\xF3cio; clean/hexagonal dentro de cada core. |
| 06 | solution base versionada com templates por stack/perfil e cat\xE1logo contextual de patterns e antipadr\xF5es. |
| 07 | abstra\xE7\xF5es nas fronteiras e onde existe necessidade concreta. |
| 08 | c\xF3digo e commits em ingl\xEAs; documenta\xE7\xE3o interna em pt-br; p\xFAblica preparada para internacionaliza\xE7\xE3o. |
| 09 | stacks preferenciais; alternativas justificadas. |
| 10 | formata\xE7\xE3o automatizada por linguagem. |
| 11 | complexidade, coes\xE3o, acoplamento e responsabilidade contextualizados. |
| 12 | depend\xEAncias avaliadas por necessidade, manuten\xE7\xE3o, licen\xE7a, seguran\xE7a e custo. |
| 13 | tdd preferencial, especialmente nos dom\xEDnios cr\xEDticos; testes de comportamento obrigat\xF3rios. |
| 14 | 100% das regras de neg\xF3cio identificadas rastreadas a cen\xE1rios automatizados; metas t\xE9cnicas por perfil. |
| 15 | testes de muta\xE7\xE3o aplic\xE1veis aos dom\xEDnios cr\xEDticos. |
| 16 | testes de arquitetura no core; fronteiras aplic\xE1veis verificadas no lean. |
| 17 | integra\xE7\xE3o e e2e nos fluxos cr\xEDticos. |
| 18 | corre\xE7\xE3o, medi\xE7\xE3o e otimiza\xE7\xE3o incrementais; testes de performance nos fluxos cr\xEDticos e mudan\xE7as relevantes. |
| 19 | owasp asvs e nist ssdf como refer\xEAncias, com revis\xE3o mensal. |
| 20 | threat modeling para sistemas cr\xEDticos, novas fronteiras e altera\xE7\xF5es sens\xEDveis. |
| 21 | bloquear riscos cr\xEDticos e altos aplic\xE1veis; demais riscos acompanhados com prazo. |
| 22 | secure/privacy by design, menor privil\xE9gio, defesa em profundidade e abordagem zero trust por padr\xE3o, controles proporcionais. |
| 23 | exce\xE7\xE3o de seguran\xE7a s\xF3 com risco residual baixo; controles essenciais n\xE3o dispensados; expira\xE7\xE3o e acompanhamento. |
| 24 | http/rest quando simples e suficiente; outros protocolos conforme necessidade; nenhum api layer artificial quando desnecess\xE1rio. |
| 25 | openapi para apis http aplic\xE1veis, contratos e exemplos versionados. |
| 26 | compatibilidade retroativa, contratos expl\xEDcitos e deprecia\xE7\xE3o planejada. |
| 27 | reposit\xF3rios por aggregate root no core; consultas/proje\xE7\xF5es espec\xEDficas; orm direto no lean. |
| 28 | migra\xE7\xF5es, propriedade de dados, integridade, reten\xE7\xE3o, backup e isolamento conforme risco. |
| 29 | trunk-based adaptado a prs curtos, branches tempor\xE1rias e main protegida. |
| 30 | conventional commits em ingl\xEAs. |
| 31 | seguran\xE7a, arquitetura aplic\xE1vel, testes cr\xEDticos, contratos, integridade e ci bloqueiam aprova\xE7\xE3o. |
| 32 | revis\xE3o humana independente; aprova\xE7\xE3o adicional em mudan\xE7as cr\xEDticas. |
| 33 | ia revisa e auxilia; humanos analisam inten\xE7\xE3o, valor e risco de neg\xF3cio e aprovam. |
| 34 | bypass emergencial restrito, auditado e revisado; sem dispensa de controles essenciais. |
| 35 | releases automatizados conforme risco, com gates, evid\xEAncias e aprova\xE7\xE3o quando necess\xE1ria. |
| 36 | dora, space, qualidade, confiabilidade e resultados de produto. |
| 37 | m\xE9tricas de processos, equipes e produtos; sem ranking individual. |
| 38 | baseline e metas progressivas por risco. |
| 39 | acoplamento, ciclos, complexidade, viola\xE7\xF5es, hotspots e d\xEDvida. |
| 40 | github e validadores como fontes; futura consolida\xE7\xE3o no console/observatory. |
| 41 | revis\xE3o mensal de engenharia e trimestral de estrat\xE9gia. |
| 42 | logs estruturados, m\xE9tricas, traces e correla\xE7\xE3o conforme necessidade. |
| 43 | slis, slos e error budgets por produto e criticidade. |
| 44 | rpo/rto proporcionais e restaura\xE7\xE3o periodicamente validada. |
| 45 | incidentes classificados, comunica\xE7\xE3o, recupera\xE7\xE3o e post-mortem sem culpabiliza\xE7\xE3o. |
| 46 | frontend por neg\xF3cio e funcionalidades, componentes e design system. |
| 47 | mobile-first para produtos com ui, com experi\xEAncias espec\xEDficas para telas e dispositivos; mobile prioriza a\xE7\xF5es e concis\xE3o sem perder informa\xE7\xE3o essencial. |
| 48 | wcag 2.2 aa como objetivo verific\xE1vel. |
| 49 | fundamentos e componentes compartilhados; identidade pr\xF3pria por produto. |
| 50 | ia obedece \xE0s mesmas pol\xEDticas, limites de acesso e revis\xE3o humana. |
| 51 | agents.md mestre versionado, consulta \xE0 documenta\xE7\xE3o autorizada e complementos locais. |
| 52 | agentes implementam, testam e preparam prs no escopo; opera\xE7\xF5es cr\xEDticas exigem autoriza\xE7\xE3o. |
| 53 | classifica\xE7\xE3o de dados, controles de acesso, contexto m\xEDnimo e prote\xE7\xE3o de segredos/clientes. |
| 54 | handbook, trilha pr\xE1tica, exemplos e primeiro pr supervisionado. |
| 55 | adr para decis\xF5es estruturais, tecnologias relevantes e mudan\xE7as de arquitetura. |
| 56 | filipe e davi aprovam altera\xE7\xF5es estruturais; evolu\xE7\xE3o por pr/adr. |
| 57 | d\xEDvida registrada por risco; bloquear novas viola\xE7\xF5es relevantes. |
| 58 | auditoria e baseline nos legados; adequa\xE7\xE3o progressiva. |
| 59 | manifesto, metodologia, guias e apis p\xFAblicos; pol\xEDticas operacionais sens\xEDveis privadas. |
| 60 | portal pt-br por padr\xE3o, com ingl\xEAs para internacionaliza\xE7\xE3o. |
| 61 | docs as code, markdown/mdx versionados e publica\xE7\xE3o automatizada. |
| 62 | engineering standard em reposit\xF3rio pr\xF3prio; portal independente consome conte\xFAdo versionado e autorizado. |

## 9. pr\xF3ximas entregas

1. ratificar esta revis\xE3o com filipe e davi e registrar o adr que complementa ou substitui o original.
2. consolidar engineering standard, handbook, cat\xE1logo de padr\xF5es, matriz de revis\xE3o e templates das solution bases.
3. estabelecer invent\xE1rio de regras de neg\xF3cio e evid\xEAncias por produto, validadores reproduz\xEDveis e processo de exce\xE7\xF5es.
4. validar quality gates em um reposit\xF3rio piloto; garantir que o candidato avaliado n\xE3o consiga desativar seu pr\xF3prio gate.
5. auditar reposit\xF3rios existentes em modo somente leitura antes de impor gates. adotar controles progressivamente, sem refatora\xE7\xF5es em massa.
6. projetar docs.yesode.com com separa\xE7\xE3o entre conte\xFAdo p\xFAblico e privado e integrar m\xE9tricas \xE0 medida que houver dados confi\xE1veis.

n\xE3o foram alterados reposit\xF3rios, dns, workflows, infraestrutura ou regras do github. implementa\xE7\xE3o, publica\xE7\xE3o e limites num\xE9ricos espec\xEDficos ainda ser\xE3o planejados. a edi\xE7\xE3o do manifesto n\xE3o equivale \xE0 aplica\xE7\xE3o da pol\xEDtica.

## 10. refer\xEAncias de apoio

as seguintes refer\xEAncias fundamentam a proposta sem substituir decis\xF5es pr\xF3prias da yesode. a ado\xE7\xE3o de pr\xE1ticas n\xE3o implica certifica\xE7\xE3o ou conformidade formal.

- dora \u2014 evolu\xE7\xE3o das m\xE9tricas de entrega: https://dora.dev/insights/dora-metrics-history/
- forsgren et al. \u2014 the space of developer productivity: https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/
- nist \u2014 secure software development framework, sp 800-218: https://csrc.nist.gov/pubs/sp/800/218/final
- owasp \u2014 application security verification standard: https://asvs.owasp.org/
- google sre \u2014 embracing risk: https://sre.google/sre-book/embracing-risk/
- openapi initiative \u2014 openapi specification: https://spec.openapis.org/oas/latest.html

---

**a arquitetura existe para servir ao neg\xF3cio. a qualidade existe para sustentar a confian\xE7a. a engenharia existe para entregar valor de maneira respons\xE1vel.**
`,headings:[{level:2,text:"1. Prop\xF3sito",id:"1-proposito"},{level:2,text:"2. Princ\xEDpios",id:"2-principios"},{level:3,text:"2.1. O neg\xF3cio vem primeiro",id:"2-1-o-negocio-vem-primeiro"},{level:3,text:"2.2. O dom\xEDnio protege suas invariantes",id:"2-2-o-dominio-protege-suas-invariantes"},{level:3,text:"2.3. Fronteiras expl\xEDcitas, depend\xEAncias conscientes",id:"2-3-fronteiras-explicitas-dependencias-conscientes"},{level:3,text:"2.4. Simplicidade \xE9 disciplina",id:"2-4-simplicidade-e-disciplina"},{level:3,text:"2.5. Corre\xE7\xE3o demonstr\xE1vel",id:"2-5-correcao-demonstravel"},{level:3,text:"2.6. Seguran\xE7a e privacidade desde o in\xEDcio",id:"2-6-seguranca-e-privacidade-desde-o-inicio"},{level:3,text:"2.7. Entregas pequenas e recuper\xE1veis",id:"2-7-entregas-pequenas-e-recuperaveis"},{level:3,text:"2.8. Software \xE9 um servi\xE7o em opera\xE7\xE3o",id:"2-8-software-e-um-servico-em-operacao"},{level:3,text:"2.9. C\xF3digo comunica",id:"2-9-codigo-comunica"},{level:3,text:"2.10. Qualidade \xE9 coletiva e sustentabilidade importa",id:"2-10-qualidade-e-coletiva-e-sustentabilidade-importa"},{level:2,text:"3. Arquitetura de refer\xEAncia",id:"3-arquitetura-de-referencia"},{level:3,text:"Yesode Core \u2014 regras e risco relevantes",id:"yesode-core-regras-e-risco-relevantes"},{level:3,text:"Yesode Lean \u2014 simplicidade com responsabilidade",id:"yesode-lean-simplicidade-com-responsabilidade"},{level:3,text:"Evolu\xE7\xE3o h\xEDbrida",id:"evolucao-hibrida"},{level:3,text:"Padr\xF5es de implementa\xE7\xE3o",id:"padroes-de-implementacao"},{level:2,text:"4. Engenharia mensur\xE1vel",id:"4-engenharia-mensuravel"},{level:3,text:"4.1. Entrega \u2014 DORA",id:"4-1-entrega-dora"},{level:3,text:"4.2. Experi\xEAncia \u2014 SPACE",id:"4-2-experiencia-space"},{level:3,text:"4.3. Qualidade, arquitetura, seguran\xE7a e opera\xE7\xE3o",id:"4-3-qualidade-arquitetura-seguranca-e-operacao"},{level:3,text:"4.4. Corre\xE7\xE3o e performance em cada incremento",id:"4-4-correcao-e-performance-em-cada-incremento"},{level:3,text:"4.5. 100% das regras de neg\xF3cio, n\xE3o 100% artificial de linhas",id:"4-5-100-das-regras-de-negocio-nao-100-artificial-de-linhas"},{level:2,text:"5. Pol\xEDtica de implementa\xE7\xE3o e Pull Requests",id:"5-politica-de-implementacao-e-pull-requests"},{level:2,text:"6. Forma\xE7\xE3o e documenta\xE7\xE3o",id:"6-formacao-e-documentacao"},{level:2,text:"7. Governan\xE7a e evolu\xE7\xE3o",id:"7-governanca-e-evolucao"},{level:2,text:"8. Registro de decis\xF5es \u2014 62 itens",id:"8-registro-de-decisoes-62-itens"},{level:2,text:"9. Pr\xF3ximas entregas",id:"9-proximas-entregas"},{level:2,text:"10. Refer\xEAncias de apoio",id:"10-referencias-de-apoio"}]},{slug:"engineering/pull-request-policy",id:"engineering-pr-policy",title:"Pol\xEDtica de Engenharia, Regras e Pull Requests",section:"engineering",order:30,defaultVisibility:"public",sensitiveOps:!1,owner:"Filipe Nogueira",status:"Validated",lastValidatedUtc:"2026-12-27",summary:"Regras identific\xE1veis (ARCH, DOM, TEST, SEC, API, DB, LANG, DOC) e crit\xE9rios de aprova\xE7\xE3o de PRs.",tags:["qualidade","pr","seguranca","yes"],sourcePath:"docs/engineering/pull-request-policy.md",kind:"markdown",markdown:"# Pol\xEDtica de Engenharia, Regras e Pull Requests\n\nO **Manifesto** define princ\xEDpios; o **Engineering Standard** transforma esses princ\xEDpios em regras verific\xE1veis por humanos e automa\xE7\xE3o.\n\n## Cat\xE1logo base de regras\n\n| ID | Regra | Evid\xEAncia esperada |\n| :--- | :--- | :--- |\n| `ARCH-001` | Fronteiras arquiteturais respeitadas | Testes de depend\xEAncia e revis\xE3o |\n| `DOM-001` | Invariantes relevantes protegidas no Core | Testes de dom\xEDnio sem infraestrutura |\n| `TEST-001` | 100% das regras de neg\xF3cio identificadas cobertas por testes | Cen\xE1rios automatizados positivos e negativos |\n| `SEC-001` | Segredos e dados privados fora de c\xF3digo/bundles p\xFAblicos | Secret scanner + `verify-bundle-isolation` |\n| `SEC-002` | Controles de acesso aplicados sempre no servidor (fail-closed) | Testes de bypass, CSRF e `404`/`403` |\n| `API-001` | Contratos preservados ou migra\xE7\xE3o expl\xEDcita | Testes de contrato / OpenAPI |\n| `DB-001` | Mudan\xE7as de schema versionadas e recuper\xE1veis | Migrations SQL idempotentes |\n| `LANG-001` | Novos identificadores t\xE9cnicos e commits em ingl\xEAs | Revis\xE3o e conven\xE7\xE3o |\n| `DOC-001` | Mudan\xE7as estruturais documentadas | ADR / Docs atualizados |\n\n## Crit\xE9rio de aprova\xE7\xE3o\n- **Bloqueiam merge:** seguran\xE7a, fronteira arquitetural, testes cr\xEDticos, integridade de contratos e CI vermelho/inconclusivo.\n- **N\xE3o bloqueiam merge:** prefer\xEAncias pessoais de estilo j\xE1 cobertas por lint/formatter.\n- **Responsabilidade final:** IA auxilia na escrita e revis\xE3o; a decis\xE3o e aprova\xE7\xE3o s\xE3o sempre humanas.",searchText:`pol\xEDtica de engenharia, regras e pull requests
regras identific\xE1veis (arch, dom, test, sec, api, db, lang, doc) e crit\xE9rios de aprova\xE7\xE3o de prs.

# pol\xEDtica de engenharia, regras e pull requests

o **manifesto** define princ\xEDpios; o **engineering standard** transforma esses princ\xEDpios em regras verific\xE1veis por humanos e automa\xE7\xE3o.

## cat\xE1logo base de regras

| id | regra | evid\xEAncia esperada |
| :--- | :--- | :--- |
| \`arch-001\` | fronteiras arquiteturais respeitadas | testes de depend\xEAncia e revis\xE3o |
| \`dom-001\` | invariantes relevantes protegidas no core | testes de dom\xEDnio sem infraestrutura |
| \`test-001\` | 100% das regras de neg\xF3cio identificadas cobertas por testes | cen\xE1rios automatizados positivos e negativos |
| \`sec-001\` | segredos e dados privados fora de c\xF3digo/bundles p\xFAblicos | secret scanner + \`verify-bundle-isolation\` |
| \`sec-002\` | controles de acesso aplicados sempre no servidor (fail-closed) | testes de bypass, csrf e \`404\`/\`403\` |
| \`api-001\` | contratos preservados ou migra\xE7\xE3o expl\xEDcita | testes de contrato / openapi |
| \`db-001\` | mudan\xE7as de schema versionadas e recuper\xE1veis | migrations sql idempotentes |
| \`lang-001\` | novos identificadores t\xE9cnicos e commits em ingl\xEAs | revis\xE3o e conven\xE7\xE3o |
| \`doc-001\` | mudan\xE7as estruturais documentadas | adr / docs atualizados |

## crit\xE9rio de aprova\xE7\xE3o
- **bloqueiam merge:** seguran\xE7a, fronteira arquitetural, testes cr\xEDticos, integridade de contratos e ci vermelho/inconclusivo.
- **n\xE3o bloqueiam merge:** prefer\xEAncias pessoais de estilo j\xE1 cobertas por lint/formatter.
- **responsabilidade final:** ia auxilia na escrita e revis\xE3o; a decis\xE3o e aprova\xE7\xE3o s\xE3o sempre humanas.
`,headings:[{level:2,text:"Cat\xE1logo base de regras",id:"catalogo-base-de-regras"},{level:2,text:"Crit\xE9rio de aprova\xE7\xE3o",id:"criterio-de-aprovacao"}]},{slug:"onboarding/first-pr",id:"onboarding-first-pr",title:"Primeiro Pull Request Supervisionado",section:"onboarding",order:20,defaultVisibility:"internal",sensitiveOps:!1,owner:"Filipe Nogueira",status:"Validated",lastValidatedUtc:"2026-12-27",summary:"Passo a passo para abrir seu primeiro PR na Yesode seguindo Quality Gates, testes e revis\xE3o independente.",tags:["onboarding","git","pr","ci"],sourcePath:"docs/onboarding/first-pr.md",kind:"markdown",markdown:"# Primeiro Pull Request Supervisionado\n\nNa Yesode, a branch `main` \xE9 protegida: toda mudan\xE7a entra por **Pull Request curto**, rastre\xE1vel, testado e revisado por outro integrante humano (humanos e agentes de IA seguem os mesmos crit\xE9rios).\n\n## Fluxo padr\xE3o\n\n1. **Crie uma branch tempor\xE1ria** com prefixo claro:\n   - `feat/<escopo-curto>` \u2014 nova funcionalidade\n   - `fix/<escopo-curto>` \u2014 corre\xE7\xE3o de bug\n   - `docs/<escopo-curto>` \u2014 documenta\xE7\xE3o\n   - `refactor/<escopo-curto>` \u2014 refatora\xE7\xE3o sem mudan\xE7a de comportamento\n2. **Implemente de forma coesa e m\xEDnima:**\n   - Respeite as fronteiras do perfil do m\xF3dulo (`Core`, `Lean` ou `Systems`).\n   - Adicione testes automatizados para toda regra de neg\xF3cio criada ou alterada.\n   - Nunca inclua credenciais, tokens, chaves privadas ou dumps sens\xEDveis (`SEC-001`).\n3. **Use Conventional Commits em ingl\xEAs:**\n   ```text\n   feat(docs): add search keyboard shortcut support\n   fix(access): fail closed on malformed admin binding config\n   docs(onboarding): clarify local setup prerequisites\n   ```\n4. **Rode as verifica\xE7\xF5es locais antes do push:**\n   - `typecheck` / build / testes unit\xE1rios e de integra\xE7\xE3o.\n   - Para este portal (`Docs-yesode`): `npm run verify` (inclui `verify-bundle-isolation`).\n5. **Abra o Pull Request** descrevendo:\n   - **Problema / objetivo**\n   - **O que mudou**\n   - **Como foi verificado** (comandos e resultados reais)\n   - **Riscos e plano de rollback** (quando aplic\xE1vel)\n6. **Revis\xE3o e merge:** Aguarde revis\xE3o independente e checks verdes antes do merge.",searchText:`primeiro pull request supervisionado
passo a passo para abrir seu primeiro pr na yesode seguindo quality gates, testes e revis\xE3o independente.

# primeiro pull request supervisionado

na yesode, a branch \`main\` \xE9 protegida: toda mudan\xE7a entra por **pull request curto**, rastre\xE1vel, testado e revisado por outro integrante humano (humanos e agentes de ia seguem os mesmos crit\xE9rios).

## fluxo padr\xE3o

1. **crie uma branch tempor\xE1ria** com prefixo claro:
   - \`feat/<escopo-curto>\` \u2014 nova funcionalidade
   - \`fix/<escopo-curto>\` \u2014 corre\xE7\xE3o de bug
   - \`docs/<escopo-curto>\` \u2014 documenta\xE7\xE3o
   - \`refactor/<escopo-curto>\` \u2014 refatora\xE7\xE3o sem mudan\xE7a de comportamento
2. **implemente de forma coesa e m\xEDnima:**
   - respeite as fronteiras do perfil do m\xF3dulo (\`core\`, \`lean\` ou \`systems\`).
   - adicione testes automatizados para toda regra de neg\xF3cio criada ou alterada.
   - nunca inclua credenciais, tokens, chaves privadas ou dumps sens\xEDveis (\`sec-001\`).
3. **use conventional commits em ingl\xEAs:**
   \`\`\`text
   feat(docs): add search keyboard shortcut support
   fix(access): fail closed on malformed admin binding config
   docs(onboarding): clarify local setup prerequisites
   \`\`\`
4. **rode as verifica\xE7\xF5es locais antes do push:**
   - \`typecheck\` / build / testes unit\xE1rios e de integra\xE7\xE3o.
   - para este portal (\`docs-yesode\`): \`npm run verify\` (inclui \`verify-bundle-isolation\`).
5. **abra o pull request** descrevendo:
   - **problema / objetivo**
   - **o que mudou**
   - **como foi verificado** (comandos e resultados reais)
   - **riscos e plano de rollback** (quando aplic\xE1vel)
6. **revis\xE3o e merge:** aguarde revis\xE3o independente e checks verdes antes do merge.
`,headings:[{level:2,text:"Fluxo padr\xE3o",id:"fluxo-padrao"}]},{slug:"onboarding/welcome",id:"onboarding-welcome",title:"Bem-vindo \xE0 Yesode \u2014 Trilha de Onboarding",section:"onboarding",order:10,defaultVisibility:"internal",sensitiveOps:!1,owner:"Filipe Nogueira",status:"Validated",lastValidatedUtc:"2026-12-27",summary:"Guia inicial para novos integrantes: cultura de engenharia, ecossistema, acessos e primeiros passos.",tags:["onboarding","cultura","inicio"],sourcePath:"docs/onboarding/welcome.md",kind:"markdown",markdown:"# Bem-vindo \xE0 Yesode\n\nEste guia conduz novos integrantes pela vis\xE3o da empresa, pelos padr\xF5es de engenharia (**YES \u2014 Yesode Engineering Standard**) e pela prepara\xE7\xE3o pr\xE1tica at\xE9 o primeiro Pull Request supervisionado.\n\n> **Filosofia central:** *Orientada ao neg\xF3cio. Governada pela arquitetura. Comprovada por testes. Aprimorada por m\xE9tricas. Comprometida com seguran\xE7a, desempenho e simplicidade.*\n\n## Sua trilha recomendada\n\n1. **Entenda como pensamos:** Leia o **Yesode Engineering Manifesto** (`Engenharia & Manifesto`) e os **Perfis Arquiteturais** (`Core`, `Lean` e `Systems`).\n2. **Conhe\xE7a a empresa e os produtos:** Consulte o **Plano Geral da Empresa** (com download do PDF executivo) e os **Master Plans** (`Identity`, `Messaging` e `Integra\xE7\xE3o`).\n3. **Prepare seu ambiente de trabalho:**\n   - Node.js 24 LTS e `pnpm`/`npm` para projetos web (`Yesode` monorepo, `Docs-yesode`).\n   - .NET 10 SDK para `YesodeDF/identity`.\n   - Rust (`cargo`) para `YesodeDF/messaging`.\n   - Git configurado com seu nome e e-mail corporativo `@yesode.com`.\n4. **Conven\xE7\xE3o de idioma (LANG-001):**\n   - C\xF3digo, identificadores, rotas, tabelas SQL e commits (*Conventional Commits*): **ingl\xEAs**.\n   - Documenta\xE7\xE3o interna, ADRs e comunica\xE7\xE3o de neg\xF3cio: **portugu\xEAs (PT-BR)**.\n5. **Conclua seu primeiro PR supervisionado:** Siga o guia [Primeiro PR Supervisionado](first-pr.md).\n\n## Checklist pr\xE1tico (progresso salvo localmente no seu navegador)\n\n- [ ] Li os 10 princ\xEDpios do **Yesode Engineering Manifesto**.\n- [ ] Entendi quando usar **Yesode Core**, **Yesode Lean** e **Yesode Systems**.\n- [ ] Consultei o **Plano Geral da Empresa** (PDF ou resumo estruturado).\n- [ ] Validei meu acesso ao GitHub da organiza\xE7\xE3o `YesodeDF`.\n- [ ] Fiz meu primeiro PR curto seguindo *Conventional Commits* e revis\xE3o humana.\n\n## Sobre acessos operacionais\n\nRunbooks sens\xEDveis de infraestrutura (VPS OCI, Cloudflare Access, Bastion, segredos e backup/restore) t\xEAm visibilidade padr\xE3o `admin_only` e ficam liberados exclusivamente para administradores autenticados com **Passkey (`amr=hwk`)** pelo **Yesode Identity**.",searchText:"bem-vindo \xE0 yesode \u2014 trilha de onboarding\nguia inicial para novos integrantes: cultura de engenharia, ecossistema, acessos e primeiros passos.\n\n# bem-vindo \xE0 yesode\n\neste guia conduz novos integrantes pela vis\xE3o da empresa, pelos padr\xF5es de engenharia (**yes \u2014 yesode engineering standard**) e pela prepara\xE7\xE3o pr\xE1tica at\xE9 o primeiro pull request supervisionado.\n\n> **filosofia central:** *orientada ao neg\xF3cio. governada pela arquitetura. comprovada por testes. aprimorada por m\xE9tricas. comprometida com seguran\xE7a, desempenho e simplicidade.*\n\n## sua trilha recomendada\n\n1. **entenda como pensamos:** leia o **yesode engineering manifesto** (`engenharia & manifesto`) e os **perfis arquiteturais** (`core`, `lean` e `systems`).\n2. **conhe\xE7a a empresa e os produtos:** consulte o **plano geral da empresa** (com download do pdf executivo) e os **master plans** (`identity`, `messaging` e `integra\xE7\xE3o`).\n3. **prepare seu ambiente de trabalho:**\n   - node.js 24 lts e `pnpm`/`npm` para projetos web (`yesode` monorepo, `docs-yesode`).\n   - .net 10 sdk para `yesodedf/identity`.\n   - rust (`cargo`) para `yesodedf/messaging`.\n   - git configurado com seu nome e e-mail corporativo `@yesode.com`.\n4. **conven\xE7\xE3o de idioma (lang-001):**\n   - c\xF3digo, identificadores, rotas, tabelas sql e commits (*conventional commits*): **ingl\xEAs**.\n   - documenta\xE7\xE3o interna, adrs e comunica\xE7\xE3o de neg\xF3cio: **portugu\xEAs (pt-br)**.\n5. **conclua seu primeiro pr supervisionado:** siga o guia [primeiro pr supervisionado](first-pr.md).\n\n## checklist pr\xE1tico (progresso salvo localmente no seu navegador)\n\n- [ ] li os 10 princ\xEDpios do **yesode engineering manifesto**.\n- [ ] entendi quando usar **yesode core**, **yesode lean** e **yesode systems**.\n- [ ] consultei o **plano geral da empresa** (pdf ou resumo estruturado).\n- [ ] validei meu acesso ao github da organiza\xE7\xE3o `yesodedf`.\n- [ ] fiz meu primeiro pr curto seguindo *conventional commits* e revis\xE3o humana.\n\n## sobre acessos operacionais\n\nrunbooks sens\xEDveis de infraestrutura (vps oci, cloudflare access, bastion, segredos e backup/restore) t\xEAm visibilidade padr\xE3o `admin_only` e ficam liberados exclusivamente para administradores autenticados com **passkey (`amr=hwk`)** pelo **yesode identity**.\n",headings:[{level:2,text:"Sua trilha recomendada",id:"sua-trilha-recomendada"},{level:2,text:"Checklist pr\xE1tico (progresso salvo localmente no seu navegador)",id:"checklist-pratico-progresso-salvo-localmente-no-seu-navegador"},{level:2,text:"Sobre acessos operacionais",id:"sobre-acessos-operacionais"}]},{slug:"products/identity",id:"products-identity",title:"YESODE IDENTITY \u2014 MASTER PLAN",section:"products",order:10,defaultVisibility:"internal",sensitiveOps:!1,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`Vers\xE3o: 1.0 (Consolidado Definitivo)  
Data: 25 de dezembro de 2026  
Respons\xE1veis: Filipe Nogueira \xB7 Davi Ribeiro  
Reposit\xF3rio: YesodeDF/identity (commit auditado: a460c6c)  
Sta`,tags:[],sourcePath:"docs/products/identity.md",kind:"markdown",markdown:'# YESODE IDENTITY \u2014 MASTER PLAN\n\n**Vers\xE3o:** 1.0 (Consolidado Definitivo)  \n**Data:** 25 de dezembro de 2026  \n**Respons\xE1veis:** Filipe Nogueira \xB7 Davi Ribeiro  \n**Reposit\xF3rio:** `YesodeDF/identity` (commit auditado: `a460c6c`)  \n**Status:** Fonte \xFAnica de verdade \u2014 consolida as 6 decis\xF5es executivas finais, o Manifesto de Engenharia da Yesode, os ADRs 001\u2013017 e a auditoria real do c\xF3digo-fonte.\n\n---\n\n## 1. Vis\xE3o Executiva e Decis\xF5es Fechadas\n\nO **Yesode Identity** \xE9 a plataforma de **Identidade e Confian\xE7a Digital (Identity & Digital Trust Platform)** da Yesode. Ele deixou a fase de concep\xE7\xE3o e entra na fase de **homologa\xE7\xE3o integrada e entrada em produ\xE7\xE3o**, preservando o princ\xEDpio de governan\xE7a centralizada com autonomia de dom\xEDnio dos produtos.\n\n### As 6 Decis\xF5es Executivas Definitivas (25/12/2026)\n\n| # | Tema | Decis\xE3o Oficial |\n| :-: | :--- | :--- |\n| 1 | **Posicionamento comercial** | **Uso interno primeiro, comercializa\xE7\xE3o futura.** |\n| 2 | **Ordem das integra\xE7\xF5es** | **Security Center \u2192 Console \u2192 Messaging \u2192 Portal \u2192 Fluxo.** |\n| 3 | **Modelo de entrega comercial futuro** | **SaaS multi-tenant com op\xE7\xE3o de inst\xE2ncia dedicada.** |\n| 4 | **Infraestrutura inicial** | **OCI atual (`yesode-identity-01`), custo adicional R$ 0, teto de R$ 250/m\xEAs para evolu\xE7\xE3o.** |\n| 5 | **Release Agent** | **Retomar em janeiro; desenvolver e validar localmente (VM Hyper-V) at\xE9 l\xE1.** |\n| 6 | **Objetivos iniciais de continuidade** | **SLO 99,5% \xB7 RPO 1 hora \xB7 RTO 4 horas** *(metas de engenharia sujeitas a valida\xE7\xE3o pr\xE1tica).* |\n\n> **Independ\xEAncia tecnol\xF3gica:** O Yesode Identity \xE9 100% independente e autoral da Yesode, sem incorpora\xE7\xE3o de c\xF3digo ou detalhes propriet\xE1rios de terceiros ou empregadores.\n\n---\n\n## 2. Arquitetura de Produto \u2014 Os Quatro Pilares + Security Center\n\nO produto \xE9 organizado em quatro pilares t\xE9cnicos sob o perfil arquitetural **Yesode Core** (DDD estrat\xE9gico/t\xE1tico, Clean Architecture, Ports & Adapters, dom\xEDnios ricos, `TreatWarningsAsErrors=true`), operados pelo **Security Center**:\n\n1. **Core:** Identidades humanas e de servi\xE7o, credenciais, Passkeys/WebAuthn, MFA (TOTP + c\xF3digos de recupera\xE7\xE3o), organiza\xE7\xF5es, multi-tenancy, convites, autentica\xE7\xE3o OAuth 2.1 / OpenID Connect e ciclo de vida de sess\xF5es.\n2. **Shield (`Identity.Gateway`):** API Gateway (YARP), **Phantom Token Pattern (ADR-017)**, troca mTLS interna de tokens opacos por `at+jwt` de curta dura\xE7\xE3o (\u2264 60s), autoriza\xE7\xE3o na borda, revoga\xE7\xE3o em tempo real via Valkey Pub/Sub e prote\xE7\xE3o contra abuso.\n3. **Trust:** Gest\xE3o criptogr\xE1fica com **OCI Vault / HSM** (chaves P-256 n\xE3o export\xE1veis via `OciRemoteEcdsa`), envelope AES-256 para OpenIddict, mTLS interno com CA privada ECDSA P-256 e identidade de servi\xE7os (S2S).\n4. **Governance:** Auditoria imut\xE1vel com cadeia SHA-256 verific\xE1vel, pol\xEDticas RBAC/ABAC determin\xEDsticas (deny-by-default), eleva\xE7\xE3o tempor\xE1ria de privil\xE9gio (JIT), gest\xE3o de incidentes, privacidade e compliance.\n5. **Security Center (`apps/security-center`):** Painel administrativo dedicado em `security.yesode.com` para operar os quatro pilares com sess\xE3o BFF host-only e prote\xE7\xE3o CSRF.\n\n---\n\n## 3. Stack Tecnol\xF3gica e Topologia de Servi\xE7os\n\n- **Backend:** `.NET 10`, OpenIddict `7.10.1`, ASP.NET Core Identity `10.0.16`, YARP `2.3.0`, EF Core (`Yesode.Identity.sln` \u2014 25 projetos).\n- **Frontends:** React 19 + Vite 6 (`apps/account-ui` embutido em `Identity.Server/wwwroot/account/`, `apps/security-center` servido por Nginx).\n- **Dados e Cache:** PostgreSQL `16.16` com **3 bancos isolados** (`yesode_identity`, `yesode_identity_auth_customer`, `yesode_identity_auth_admin`), `FORCE ROW LEVEL SECURITY` e matriz de 10 roles least-privilege; Valkey `8.1.13` com ACL.\n- **KMS / HSM:** OCI Vault (`sa-saopaulo-1`) com bloqueio de IMDS (`169.254.0.0/16`) e credenciais expl\xEDcitas montadas somente nos containers que exigem acesso.\n\n### Servi\xE7os e Exposi\xE7\xE3o em Produ\xE7\xE3o (`yesode-identity-01` \u2014 OCI ARM64)\n\n| Container | Bind Local | Dom\xEDnio P\xFAblico (Cloudflare Tunnel) | Responsabilidade |\n| :--- | :--- | :--- | :--- |\n| `identity-server-customer` | `127.0.0.1:8081` | `https://identity.yesode.com` | Realm `customer` (OIDC/OAuth2 + Account UI) |\n| `identity-server-admin` | `127.0.0.1:8082` | `https://admin-id.yesode.com` | Realm `admin` (OIDC/OAuth2 Passkey `amr=hwk`) |\n| `security-center` | `127.0.0.1:8083` | `https://security.yesode.com/` | SPA administrativa (Nginx) |\n| `identity-admin-api` | `127.0.0.1:8084` | `https://security.yesode.com/api/admin/*` | BFF + API administrativa e governan\xE7a |\n| `identity-gateway` | `127.0.0.1:8085` | `https://shield.yesode.com` | Yesode Shield (YARP + Phantom Token Exchange) |\n| `identity-worker` | Interno (sem porta) | \u2014 | Outbox transacional \u2192 Yesode Messaging |\n| `identity-migrator` | Job ef\xEAmero | \u2014 | Migrations EF Core + RLS + bootstrap de clientes |\n\n---\n\n## 4. Isolamento de Realms, Protocolos e Contratos de Token\n\n### Realms Oficiais (ADR-003)\n- **Customer Realm (`https://identity.yesode.com`):** Banco `yesode_identity_auth_customer`. Clientes previstos: `yesode-portal-bff`, `yesode-identity-outbox`, `yesode-messaging-s2s`. Autentica\xE7\xE3o humana com MFA (`amr=mfa`, `acr=PasswordPlusTotp` / Passkey).\n- **Admin Realm (`https://admin-id.yesode.com`):** Banco `yesode_identity_auth_admin`. Clientes previstos: `yesode-security-center-bff`, `yesode-console-bff`. Exige Passkey resistente a phishing (`amr=hwk`, `acr=PhishingResistantPasskey`). Grant `client_credentials` bloqueado neste realm.\n\n### Modelo de Tokens (ADR-005 e ADR-017)\n- **Access Token externo:** Reference token opaco (TTL 300s) armazenado exclusivamente no BFF do cliente (nunca exposto ao navegador).\n- **Refresh Token externo:** Reference token opaco (TTL 7 dias) com rota\xE7\xE3o.\n- **ID Token:** JWT assinado via OCI HSM (`ES256`, `kid` = vers\xE3o ativa no OCI Vault).\n- **Phantom Token interno (`at+jwt`):** Emitido somente via canal mTLS interno (`POST :8443/internal/phantom-token/exchange`), TTL m\xE1ximo de 60s, restrito \xE0 audi\xEAncia (`aud`) e escopos efetivos da rota no Shield.\n\n### Clientes OAuth/OIDC do Ecossistema\n\n| Client ID | Realm | Tipo / Grant | Redirect URI Oficial | Escopos Principais |\n| :--- | :--- | :--- | :--- | :--- |\n| `yesode-security-center-bff` | `admin` | Confidential + PKCE (`authorization_code`, `refresh_token`) | `https://security.yesode.com/api/admin/auth/callback` | `openid profile email offline_access` + escopos granulares `admin.*` |\n| `yesode-console-bff` | `admin` | Confidential + PKCE (`authorization_code`, `refresh_token`) | `https://console.yesode.com/api/auth/callback` | `openid profile email offline_access console.access console.observatory.* console.crm.* console.internal.os.* console.seo.* console.audit.read` |\n| `yesode-portal-bff` | `customer` | Confidential + PKCE (`authorization_code`, `refresh_token`) | `https://portal.yesode.com/api/auth/callback` | `openid profile email offline_access projects.read` |\n| `yesode-identity-outbox` | `customer` | Confidential (`client_credentials`) | \u2014 | `messaging.send` (`aud: api://yesode-messaging`) |\n| `yesode-messaging-s2s` | `customer` | Confidential (`client_credentials`) | \u2014 | `messaging.send` (`aud: api://yesode-messaging`) |\n\n---\n\n## 5. Estado Atual Auditado e Lacunas P0 para Produ\xE7\xE3o\n\n### Evid\xEAncias Verificadas Localmente (`a460c6c`)\n- **Build .NET Release:** 25/25 projetos compilados (`0 warnings`, `0 errors`).\n- **Testes .NET (locais/in-memory):** 112/112 aprovados (`UnitTests` 26, `SecurityTests` 75, `IntegrationTests` 6, `ArchitectureTests` 2, `ConformanceTests` 2, `EndToEndTests` 1).\n- **Frontends:** `account-ui` (3/3 testes + build) e `security-center` (3/3 testes + build) aprovados.\n- **Infraestrutura OCI:** VPS `yesode-identity-01` provisionada, 3 bancos PostgreSQL + Valkey ativos, OCI Vault/HSM validado (7/7 testes reais), backup Restic + Object Storage testado.\n\n### Bloqueadores P0 Identificados na Auditoria Real do C\xF3digo (Obrigat\xF3rios Antes do Go-Live)\n\n1. **Login interativo do Admin Realm retorna `404`:**\n   - `ProtocolEndpoints.cs` desafia `/Account/Login`, mas `CustomerLoginEndpoints.cs` retorna `404` quando `ActiveRealm != "customer"`, e n\xE3o existe interface WebAuthn (`navigator.credentials`) em `account-ui` ou `security-center` para concluir o login Passkey e retornar a `/connect/authorize`.\n2. **`SetResources(...)` ausente em `ProtocolEndpoints.cs`:**\n   - Os escopos concedidos n\xE3o est\xE3o sendo mapeados para resources (`aud`), deixando `Audiences` vazio e fazendo o `PhantomTokenExchangeValidator` rejeitar trocas com `403 audience_not_authorized`.\n3. **Claims ausentes no Phantom JWT (`PhantomTokenExchangeValidator.cs`):**\n   - N\xE3o propaga `amr` (exigido pelo `GatewayJwtVerifier` do Console: `amr=hwk`) nem `realm_id` (exigido obrigatoriamente pelo `messaging-api`).\n4. **Incompatibilidade de token no `Identity.Worker` \u2192 Messaging:**\n   - `Identity.Worker` usa `Messaging:BearerToken` est\xE1tico sem adquirir token via `client_credentials`, est\xE1 isolado na rede `--internal` sem acesso \xE0 rede `yesode_messaging_identity`, e `/connect/token` emite token opaco enquanto o Messaging exige JWT assinado com `aud` e `realm_id`.\n5. **Desalinhamento de escopos e config de produ\xE7\xE3o:**\n   - `Identity.Migrator` semeia `admin`/`audit.read` para `yesode-security-center-bff`, enquanto `AdminBffAuthEndpoints` exige escopos granulares `admin.*`.\n   - `migrate.sh` n\xE3o executa `--bootstrap-internal-clients=true` nem injeta `Clients:*Secret`.\n   - `appsettings.Production.json` n\xE3o \xE9 montado/copiado nos containers do `compose.yaml`.\n   - `identity-admin-api` carece de `UseForwardedHeaders()`, `AddDataProtection()` persistente, `AdminBff:ClientSecret`/`RedirectUri` e acesso controlado aos stores OpenIddict dos dois realms.\n   - `identity-gateway` carece de `PhantomTokens:ExchangeEndpointUrl` (roteando `customer` e `admin`) e rotas YARP configuradas.\n6. **Onboarding Customer e protocolos auxiliares:**\n   - Depend\xEAncia circular de TOTP (login exige `TwoFactorEnabled=true`, mas `/auth/customer/mfa/totp/enroll` exige sess\xE3o autenticada).\n   - `/connect/userinfo` falha no realm `admin` (consulta `CustomerSessionStore`).\n   - `GET /connect/logout` retorna `400 logout_confirmation_required` sem p\xE1gina de confirma\xE7\xE3o.\n\n---\n\n## 6. Roadmap de Entrega e Crit\xE9rios de Aceite\n\n### Etapa 1 \u2014 Fechamento de P0s e Valida\xE7\xE3o Local/ARM64 (Imediata)\n- [ ] Implementar p\xE1gina de autentica\xE7\xE3o Passkey (WebAuthn) para o Admin Realm com retorno a `ReturnUrl`.\n- [ ] Resolver `identity.SetResources(...)` em `ProtocolEndpoints.cs` e propagar `amr` + `realm_id` no Phantom JWT.\n- [ ] Alinhar escopos granulares `admin.*` entre `Identity.Migrator` e `Identity.Admin.Api`, corrigir `DataProtection`, `ForwardedHeaders` e `appsettings.Production.json` no `compose.yaml`.\n- [ ] Corrigir onboarding TOTP do Customer e `/connect/userinfo` no Admin Realm.\n- [ ] Implementar aquisi\xE7\xE3o de token S2S no `Identity.Worker` e conectar \xE0 rede `yesode_messaging_identity`.\n- [ ] Executar `manual-arm64-release.sh` na VM Hyper-V (`yesode-ci-local-01`): testes x64, build das 6 imagens `linux/arm64`, SBOM CycloneDX, Trivy (`HIGH/CRITICAL`), assinatura Cosign e testes nativos ARM64.\n\n### Etapa 2 \u2014 Go-Live em Produ\xE7\xE3o (Ordem Oficial)\n1. **Security Center:** Deploy das 6 imagens assinadas na `yesode-identity-01`, migrations nos 3 bancos + `--bootstrap-internal-clients=true`, valida\xE7\xE3o completa no navegador (bootstrap Passkey \u2192 Security Center \u2192 revoga\xE7\xE3o via Valkey).\n2. **Console:** Ativar `YESODE_OIDC_ENABLED=true` ap\xF3s corrigir `client_id` duplicado no `/connect/token` e regenerar bundles do Console.\n3. **Messaging:** Validar disparo real de e-mails de confirma\xE7\xE3o, convite, recupera\xE7\xE3o e alertas de seguran\xE7a via Outbox \u2192 `messaging-api` \u2192 Resend.\n4. **Portal & Fluxo:** Integrar `yesode-portal-bff` e `Fluxo` mantendo fluxos p\xFAblicos independentes de indisponibilidade do Identity.\n\n### Etapa 3 \u2014 Evolu\xE7\xE3o (A Partir de Janeiro)\n- Retomar homologa\xE7\xE3o do **Yesode Release Agent** (substituindo promo\xE7\xE3o manual).\n- Ensaio peri\xF3dico de Disaster Recovery (restaura\xE7\xE3o dos 3 bancos + roles globais + RLS em ambiente isolado validando RPO \u2264 1h e RTO \u2264 4h).\n- Prepara\xE7\xE3o comercial multi-tenant (onboarding automatizado de clientes externos, dom\xEDnios customizados, SLA comercial).\n\n---\n\n## 7. Registro Consolidado de ADRs\n\n| ADR | Decis\xE3o Arquitetural |\n| :--- | :--- |\n| ADR-001 / 002 | Modular Monolith (`Yesode Core`) + posse de protocolo com OpenIddict |\n| ADR-003 / 004 | Isolamento f\xEDsico de Realms/Issuers e 3 bancos PostgreSQL com `FORCE RLS` |\n| ADR-005 / 017 | Sess\xF5es BFF host-only + Phantom Token Pattern via mTLS interno (\u2264 60s) |\n| ADR-006 / 012 | OCI Vault HSM para assinatura/envelopes + agilidade criptogr\xE1fica (PQ-ready) |\n| ADR-007 / 008 | Autoriza\xE7\xE3o determin\xEDstica RBAC/ABAC + revoga\xE7\xE3o distribu\xEDda via Valkey |\n| ADR-009 / 010 | Auditoria imut\xE1vel encadeada (SHA-256) + Outbox transacional + LGPD/reten\xE7\xE3o |\n| ADR-011 / 014 | Modelo de custo zero inicial / SLO 99,5% + migrations aditivas e rollback seguro |\n| ADR-013 / 015 / 016 | Delega\xE7\xE3o de workloads/agentes + evid\xEAncias de compliance + distribui\xE7\xE3o de SDKs |',searchText:'yesode identity \u2014 master plan\nvers\xE3o: 1.0 (consolidado definitivo)  \ndata: 25 de dezembro de 2026  \nrespons\xE1veis: filipe nogueira \xB7 davi ribeiro  \nreposit\xF3rio: yesodedf/identity (commit auditado: a460c6c)  \nsta\n# yesode identity \u2014 master plan\n\n**vers\xE3o:** 1.0 (consolidado definitivo)  \n**data:** 25 de dezembro de 2026  \n**respons\xE1veis:** filipe nogueira \xB7 davi ribeiro  \n**reposit\xF3rio:** `yesodedf/identity` (commit auditado: `a460c6c`)  \n**status:** fonte \xFAnica de verdade \u2014 consolida as 6 decis\xF5es executivas finais, o manifesto de engenharia da yesode, os adrs 001\u2013017 e a auditoria real do c\xF3digo-fonte.\n\n---\n\n## 1. vis\xE3o executiva e decis\xF5es fechadas\n\no **yesode identity** \xE9 a plataforma de **identidade e confian\xE7a digital (identity & digital trust platform)** da yesode. ele deixou a fase de concep\xE7\xE3o e entra na fase de **homologa\xE7\xE3o integrada e entrada em produ\xE7\xE3o**, preservando o princ\xEDpio de governan\xE7a centralizada com autonomia de dom\xEDnio dos produtos.\n\n### as 6 decis\xF5es executivas definitivas (25/12/2026)\n\n| # | tema | decis\xE3o oficial |\n| :-: | :--- | :--- |\n| 1 | **posicionamento comercial** | **uso interno primeiro, comercializa\xE7\xE3o futura.** |\n| 2 | **ordem das integra\xE7\xF5es** | **security center \u2192 console \u2192 messaging \u2192 portal \u2192 fluxo.** |\n| 3 | **modelo de entrega comercial futuro** | **saas multi-tenant com op\xE7\xE3o de inst\xE2ncia dedicada.** |\n| 4 | **infraestrutura inicial** | **oci atual (`yesode-identity-01`), custo adicional r$ 0, teto de r$ 250/m\xEAs para evolu\xE7\xE3o.** |\n| 5 | **release agent** | **retomar em janeiro; desenvolver e validar localmente (vm hyper-v) at\xE9 l\xE1.** |\n| 6 | **objetivos iniciais de continuidade** | **slo 99,5% \xB7 rpo 1 hora \xB7 rto 4 horas** *(metas de engenharia sujeitas a valida\xE7\xE3o pr\xE1tica).* |\n\n> **independ\xEAncia tecnol\xF3gica:** o yesode identity \xE9 100% independente e autoral da yesode, sem incorpora\xE7\xE3o de c\xF3digo ou detalhes propriet\xE1rios de terceiros ou empregadores.\n\n---\n\n## 2. arquitetura de produto \u2014 os quatro pilares + security center\n\no produto \xE9 organizado em quatro pilares t\xE9cnicos sob o perfil arquitetural **yesode core** (ddd estrat\xE9gico/t\xE1tico, clean architecture, ports & adapters, dom\xEDnios ricos, `treatwarningsaserrors=true`), operados pelo **security center**:\n\n1. **core:** identidades humanas e de servi\xE7o, credenciais, passkeys/webauthn, mfa (totp + c\xF3digos de recupera\xE7\xE3o), organiza\xE7\xF5es, multi-tenancy, convites, autentica\xE7\xE3o oauth 2.1 / openid connect e ciclo de vida de sess\xF5es.\n2. **shield (`identity.gateway`):** api gateway (yarp), **phantom token pattern (adr-017)**, troca mtls interna de tokens opacos por `at+jwt` de curta dura\xE7\xE3o (\u2264 60s), autoriza\xE7\xE3o na borda, revoga\xE7\xE3o em tempo real via valkey pub/sub e prote\xE7\xE3o contra abuso.\n3. **trust:** gest\xE3o criptogr\xE1fica com **oci vault / hsm** (chaves p-256 n\xE3o export\xE1veis via `ociremoteecdsa`), envelope aes-256 para openiddict, mtls interno com ca privada ecdsa p-256 e identidade de servi\xE7os (s2s).\n4. **governance:** auditoria imut\xE1vel com cadeia sha-256 verific\xE1vel, pol\xEDticas rbac/abac determin\xEDsticas (deny-by-default), eleva\xE7\xE3o tempor\xE1ria de privil\xE9gio (jit), gest\xE3o de incidentes, privacidade e compliance.\n5. **security center (`apps/security-center`):** painel administrativo dedicado em `security.yesode.com` para operar os quatro pilares com sess\xE3o bff host-only e prote\xE7\xE3o csrf.\n\n---\n\n## 3. stack tecnol\xF3gica e topologia de servi\xE7os\n\n- **backend:** `.net 10`, openiddict `7.10.1`, asp.net core identity `10.0.16`, yarp `2.3.0`, ef core (`yesode.identity.sln` \u2014 25 projetos).\n- **frontends:** react 19 + vite 6 (`apps/account-ui` embutido em `identity.server/wwwroot/account/`, `apps/security-center` servido por nginx).\n- **dados e cache:** postgresql `16.16` com **3 bancos isolados** (`yesode_identity`, `yesode_identity_auth_customer`, `yesode_identity_auth_admin`), `force row level security` e matriz de 10 roles least-privilege; valkey `8.1.13` com acl.\n- **kms / hsm:** oci vault (`sa-saopaulo-1`) com bloqueio de imds (`169.254.0.0/16`) e credenciais expl\xEDcitas montadas somente nos containers que exigem acesso.\n\n### servi\xE7os e exposi\xE7\xE3o em produ\xE7\xE3o (`yesode-identity-01` \u2014 oci arm64)\n\n| container | bind local | dom\xEDnio p\xFAblico (cloudflare tunnel) | responsabilidade |\n| :--- | :--- | :--- | :--- |\n| `identity-server-customer` | `127.0.0.1:8081` | `https://identity.yesode.com` | realm `customer` (oidc/oauth2 + account ui) |\n| `identity-server-admin` | `127.0.0.1:8082` | `https://admin-id.yesode.com` | realm `admin` (oidc/oauth2 passkey `amr=hwk`) |\n| `security-center` | `127.0.0.1:8083` | `https://security.yesode.com/` | spa administrativa (nginx) |\n| `identity-admin-api` | `127.0.0.1:8084` | `https://security.yesode.com/api/admin/*` | bff + api administrativa e governan\xE7a |\n| `identity-gateway` | `127.0.0.1:8085` | `https://shield.yesode.com` | yesode shield (yarp + phantom token exchange) |\n| `identity-worker` | interno (sem porta) | \u2014 | outbox transacional \u2192 yesode messaging |\n| `identity-migrator` | job ef\xEAmero | \u2014 | migrations ef core + rls + bootstrap de clientes |\n\n---\n\n## 4. isolamento de realms, protocolos e contratos de token\n\n### realms oficiais (adr-003)\n- **customer realm (`https://identity.yesode.com`):** banco `yesode_identity_auth_customer`. clientes previstos: `yesode-portal-bff`, `yesode-identity-outbox`, `yesode-messaging-s2s`. autentica\xE7\xE3o humana com mfa (`amr=mfa`, `acr=passwordplustotp` / passkey).\n- **admin realm (`https://admin-id.yesode.com`):** banco `yesode_identity_auth_admin`. clientes previstos: `yesode-security-center-bff`, `yesode-console-bff`. exige passkey resistente a phishing (`amr=hwk`, `acr=phishingresistantpasskey`). grant `client_credentials` bloqueado neste realm.\n\n### modelo de tokens (adr-005 e adr-017)\n- **access token externo:** reference token opaco (ttl 300s) armazenado exclusivamente no bff do cliente (nunca exposto ao navegador).\n- **refresh token externo:** reference token opaco (ttl 7 dias) com rota\xE7\xE3o.\n- **id token:** jwt assinado via oci hsm (`es256`, `kid` = vers\xE3o ativa no oci vault).\n- **phantom token interno (`at+jwt`):** emitido somente via canal mtls interno (`post :8443/internal/phantom-token/exchange`), ttl m\xE1ximo de 60s, restrito \xE0 audi\xEAncia (`aud`) e escopos efetivos da rota no shield.\n\n### clientes oauth/oidc do ecossistema\n\n| client id | realm | tipo / grant | redirect uri oficial | escopos principais |\n| :--- | :--- | :--- | :--- | :--- |\n| `yesode-security-center-bff` | `admin` | confidential + pkce (`authorization_code`, `refresh_token`) | `https://security.yesode.com/api/admin/auth/callback` | `openid profile email offline_access` + escopos granulares `admin.*` |\n| `yesode-console-bff` | `admin` | confidential + pkce (`authorization_code`, `refresh_token`) | `https://console.yesode.com/api/auth/callback` | `openid profile email offline_access console.access console.observatory.* console.crm.* console.internal.os.* console.seo.* console.audit.read` |\n| `yesode-portal-bff` | `customer` | confidential + pkce (`authorization_code`, `refresh_token`) | `https://portal.yesode.com/api/auth/callback` | `openid profile email offline_access projects.read` |\n| `yesode-identity-outbox` | `customer` | confidential (`client_credentials`) | \u2014 | `messaging.send` (`aud: api://yesode-messaging`) |\n| `yesode-messaging-s2s` | `customer` | confidential (`client_credentials`) | \u2014 | `messaging.send` (`aud: api://yesode-messaging`) |\n\n---\n\n## 5. estado atual auditado e lacunas p0 para produ\xE7\xE3o\n\n### evid\xEAncias verificadas localmente (`a460c6c`)\n- **build .net release:** 25/25 projetos compilados (`0 warnings`, `0 errors`).\n- **testes .net (locais/in-memory):** 112/112 aprovados (`unittests` 26, `securitytests` 75, `integrationtests` 6, `architecturetests` 2, `conformancetests` 2, `endtoendtests` 1).\n- **frontends:** `account-ui` (3/3 testes + build) e `security-center` (3/3 testes + build) aprovados.\n- **infraestrutura oci:** vps `yesode-identity-01` provisionada, 3 bancos postgresql + valkey ativos, oci vault/hsm validado (7/7 testes reais), backup restic + object storage testado.\n\n### bloqueadores p0 identificados na auditoria real do c\xF3digo (obrigat\xF3rios antes do go-live)\n\n1. **login interativo do admin realm retorna `404`:**\n   - `protocolendpoints.cs` desafia `/account/login`, mas `customerloginendpoints.cs` retorna `404` quando `activerealm != "customer"`, e n\xE3o existe interface webauthn (`navigator.credentials`) em `account-ui` ou `security-center` para concluir o login passkey e retornar a `/connect/authorize`.\n2. **`setresources(...)` ausente em `protocolendpoints.cs`:**\n   - os escopos concedidos n\xE3o est\xE3o sendo mapeados para resources (`aud`), deixando `audiences` vazio e fazendo o `phantomtokenexchangevalidator` rejeitar trocas com `403 audience_not_authorized`.\n3. **claims ausentes no phantom jwt (`phantomtokenexchangevalidator.cs`):**\n   - n\xE3o propaga `amr` (exigido pelo `gatewayjwtverifier` do console: `amr=hwk`) nem `realm_id` (exigido obrigatoriamente pelo `messaging-api`).\n4. **incompatibilidade de token no `identity.worker` \u2192 messaging:**\n   - `identity.worker` usa `messaging:bearertoken` est\xE1tico sem adquirir token via `client_credentials`, est\xE1 isolado na rede `--internal` sem acesso \xE0 rede `yesode_messaging_identity`, e `/connect/token` emite token opaco enquanto o messaging exige jwt assinado com `aud` e `realm_id`.\n5. **desalinhamento de escopos e config de produ\xE7\xE3o:**\n   - `identity.migrator` semeia `admin`/`audit.read` para `yesode-security-center-bff`, enquanto `adminbffauthendpoints` exige escopos granulares `admin.*`.\n   - `migrate.sh` n\xE3o executa `--bootstrap-internal-clients=true` nem injeta `clients:*secret`.\n   - `appsettings.production.json` n\xE3o \xE9 montado/copiado nos containers do `compose.yaml`.\n   - `identity-admin-api` carece de `useforwardedheaders()`, `adddataprotection()` persistente, `adminbff:clientsecret`/`redirecturi` e acesso controlado aos stores openiddict dos dois realms.\n   - `identity-gateway` carece de `phantomtokens:exchangeendpointurl` (roteando `customer` e `admin`) e rotas yarp configuradas.\n6. **onboarding customer e protocolos auxiliares:**\n   - depend\xEAncia circular de totp (login exige `twofactorenabled=true`, mas `/auth/customer/mfa/totp/enroll` exige sess\xE3o autenticada).\n   - `/connect/userinfo` falha no realm `admin` (consulta `customersessionstore`).\n   - `get /connect/logout` retorna `400 logout_confirmation_required` sem p\xE1gina de confirma\xE7\xE3o.\n\n---\n\n## 6. roadmap de entrega e crit\xE9rios de aceite\n\n### etapa 1 \u2014 fechamento de p0s e valida\xE7\xE3o local/arm64 (imediata)\n- [ ] implementar p\xE1gina de autentica\xE7\xE3o passkey (webauthn) para o admin realm com retorno a `returnurl`.\n- [ ] resolver `identity.setresources(...)` em `protocolendpoints.cs` e propagar `amr` + `realm_id` no phantom jwt.\n- [ ] alinhar escopos granulares `admin.*` entre `identity.migrator` e `identity.admin.api`, corrigir `dataprotection`, `forwardedheaders` e `appsettings.production.json` no `compose.yaml`.\n- [ ] corrigir onboarding totp do customer e `/connect/userinfo` no admin realm.\n- [ ] implementar aquisi\xE7\xE3o de token s2s no `identity.worker` e conectar \xE0 rede `yesode_messaging_identity`.\n- [ ] executar `manual-arm64-release.sh` na vm hyper-v (`yesode-ci-local-01`): testes x64, build das 6 imagens `linux/arm64`, sbom cyclonedx, trivy (`high/critical`), assinatura cosign e testes nativos arm64.\n\n### etapa 2 \u2014 go-live em produ\xE7\xE3o (ordem oficial)\n1. **security center:** deploy das 6 imagens assinadas na `yesode-identity-01`, migrations nos 3 bancos + `--bootstrap-internal-clients=true`, valida\xE7\xE3o completa no navegador (bootstrap passkey \u2192 security center \u2192 revoga\xE7\xE3o via valkey).\n2. **console:** ativar `yesode_oidc_enabled=true` ap\xF3s corrigir `client_id` duplicado no `/connect/token` e regenerar bundles do console.\n3. **messaging:** validar disparo real de e-mails de confirma\xE7\xE3o, convite, recupera\xE7\xE3o e alertas de seguran\xE7a via outbox \u2192 `messaging-api` \u2192 resend.\n4. **portal & fluxo:** integrar `yesode-portal-bff` e `fluxo` mantendo fluxos p\xFAblicos independentes de indisponibilidade do identity.\n\n### etapa 3 \u2014 evolu\xE7\xE3o (a partir de janeiro)\n- retomar homologa\xE7\xE3o do **yesode release agent** (substituindo promo\xE7\xE3o manual).\n- ensaio peri\xF3dico de disaster recovery (restaura\xE7\xE3o dos 3 bancos + roles globais + rls em ambiente isolado validando rpo \u2264 1h e rto \u2264 4h).\n- prepara\xE7\xE3o comercial multi-tenant (onboarding automatizado de clientes externos, dom\xEDnios customizados, sla comercial).\n\n---\n\n## 7. registro consolidado de adrs\n\n| adr | decis\xE3o arquitetural |\n| :--- | :--- |\n| adr-001 / 002 | modular monolith (`yesode core`) + posse de protocolo com openiddict |\n| adr-003 / 004 | isolamento f\xEDsico de realms/issuers e 3 bancos postgresql com `force rls` |\n| adr-005 / 017 | sess\xF5es bff host-only + phantom token pattern via mtls interno (\u2264 60s) |\n| adr-006 / 012 | oci vault hsm para assinatura/envelopes + agilidade criptogr\xE1fica (pq-ready) |\n| adr-007 / 008 | autoriza\xE7\xE3o determin\xEDstica rbac/abac + revoga\xE7\xE3o distribu\xEDda via valkey |\n| adr-009 / 010 | auditoria imut\xE1vel encadeada (sha-256) + outbox transacional + lgpd/reten\xE7\xE3o |\n| adr-011 / 014 | modelo de custo zero inicial / slo 99,5% + migrations aditivas e rollback seguro |\n| adr-013 / 015 / 016 | delega\xE7\xE3o de workloads/agentes + evid\xEAncias de compliance + distribui\xE7\xE3o de sdks |\n',headings:[{level:2,text:"1. Vis\xE3o Executiva e Decis\xF5es Fechadas",id:"1-visao-executiva-e-decisoes-fechadas"},{level:3,text:"As 6 Decis\xF5es Executivas Definitivas (25/12/2026)",id:"as-6-decisoes-executivas-definitivas-25-12-2026"},{level:2,text:"2. Arquitetura de Produto \u2014 Os Quatro Pilares + Security Center",id:"2-arquitetura-de-produto-os-quatro-pilares-security-center"},{level:2,text:"3. Stack Tecnol\xF3gica e Topologia de Servi\xE7os",id:"3-stack-tecnologica-e-topologia-de-servicos"},{level:3,text:"Servi\xE7os e Exposi\xE7\xE3o em Produ\xE7\xE3o (yesode-identity-01 \u2014 OCI ARM64)",id:"servicos-e-exposicao-em-producao-yesode-identity-01-oci-arm64"},{level:2,text:"4. Isolamento de Realms, Protocolos e Contratos de Token",id:"4-isolamento-de-realms-protocolos-e-contratos-de-token"},{level:3,text:"Realms Oficiais (ADR-003)",id:"realms-oficiais-adr-003"},{level:3,text:"Modelo de Tokens (ADR-005 e ADR-017)",id:"modelo-de-tokens-adr-005-e-adr-017"},{level:3,text:"Clientes OAuth/OIDC do Ecossistema",id:"clientes-oauth-oidc-do-ecossistema"},{level:2,text:"5. Estado Atual Auditado e Lacunas P0 para Produ\xE7\xE3o",id:"5-estado-atual-auditado-e-lacunas-p0-para-producao"},{level:3,text:"Evid\xEAncias Verificadas Localmente (a460c6c)",id:"evidencias-verificadas-localmente-a460c6c"},{level:3,text:"Bloqueadores P0 Identificados na Auditoria Real do C\xF3digo (Obrigat\xF3rios Antes do Go-Live)",id:"bloqueadores-p0-identificados-na-auditoria-real-do-codigo-obrigatorios-antes-do-go-live"},{level:2,text:"6. Roadmap de Entrega e Crit\xE9rios de Aceite",id:"6-roadmap-de-entrega-e-criterios-de-aceite"},{level:3,text:"Etapa 1 \u2014 Fechamento de P0s e Valida\xE7\xE3o Local/ARM64 (Imediata)",id:"etapa-1-fechamento-de-p0s-e-validacao-local-arm64-imediata"},{level:3,text:"Etapa 2 \u2014 Go-Live em Produ\xE7\xE3o (Ordem Oficial)",id:"etapa-2-go-live-em-producao-ordem-oficial"},{level:3,text:"Etapa 3 \u2014 Evolu\xE7\xE3o (A Partir de Janeiro)",id:"etapa-3-evolucao-a-partir-de-janeiro"},{level:2,text:"7. Registro Consolidado de ADRs",id:"7-registro-consolidado-de-adrs"}]},{slug:"products/integration-identity-console-messaging",id:"products-integration-identity-console-messaging",title:"YESODE \u2014 PLANO DE INTEGRA\xC7\xC3O: IDENTITY \u2194 CONSOLE \u2194 MESSAGING",section:"products",order:10,defaultVisibility:"internal",sensitiveOps:!1,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`Vers\xE3o: 1.0 (Execut\xE1vel)  
Data: 25 de dezembro de 2026  
Base Documental: [YESODE-IDENTITY-MASTER-PLAN.md](file:///c:/Repos/Me/YESODE-IDENTITY-MASTER-PLAN.md) \xB7 [YESODE-MESSAGING-`,tags:[],sourcePath:"docs/products/integration-identity-console-messaging.md",kind:"markdown",markdown:'# YESODE \u2014 PLANO DE INTEGRA\xC7\xC3O: IDENTITY \u2194 CONSOLE \u2194 MESSAGING\n\n**Vers\xE3o:** 1.0 (Execut\xE1vel)  \n**Data:** 25 de dezembro de 2026  \n**Base Documental:** [YESODE-IDENTITY-MASTER-PLAN.md](file:///c:/Repos/Me/YESODE-IDENTITY-MASTER-PLAN.md) \xB7 [YESODE-MESSAGING-MASTER-PLAN.md](file:///c:/Repos/Me/YESODE-MESSAGING-MASTER-PLAN.md) \xB7 [YESODE-MASTER-PLAN.md](file:///c:/Repos/Me/YESODE-MASTER-PLAN.md)  \n**Reposit\xF3rios Alvo:** `YesodeDF/identity` (`a460c6c`) \xB7 `YesodeDF/Yesode` (`origin/main: 31612bd`) \xB7 `YesodeDF/messaging` (`b43c89e`)  \n**Ordem Oficial de Go-Live:** `Security Center` \u2192 `Console` \u2192 `Messaging (Fase 1)`\n\n---\n\n## 1. Objetivo e Escopo\n\nConectar em produ\xE7\xE3o, de ponta a ponta e sem lacunas de seguran\xE7a:\n1. **Yesode Console \u2194 Yesode Identity (Admin Realm):** Login administrativo via OIDC + PKCE (`S256`) + Passkey resistente a phishing (`amr=hwk`), callback BFF (`/api/auth/callback`), sess\xE3o criptografada AES-256-GCM e v\xEDnculo expl\xEDcito 1:1 (`CONSOLE_ADMIN_BINDINGS_JSON`), compat\xEDvel tamb\xE9m com o **Yesode Shield (Gateway / Phantom Token)**.\n2. **Yesode Identity \u2194 Yesode Messaging (S2S):** Envio real de e-mails transacionais do Identity (confirma\xE7\xE3o, recupera\xE7\xE3o de senha, convite administrativo, alertas de seguran\xE7a, recupera\xE7\xE3o de passkey) via Outbox \u2192 `Identity.Worker` \u2192 JWT S2S (`ES256`, `aud=api://yesode-messaging`, `realm_id`) \u2192 `messaging-api` (Rust) \u2192 `messaging-worker` \u2192 Resend Free (cotas 80+20/dia, 3.000/m\xEAs) + webhooks Svix.\n3. **Fora do escopo bloqueante de hoje (Onda 2):** Migra\xE7\xE3o dos e-mails diretos do Console (Observatory e convites de reuni\xE3o) para `messaging-api`, logout back-channel distribu\xEDdo e Messaging Fase 2 (Stalwart/Webmail).\n\n---\n\n## 2. Arquitetura e Fluxos Ponta a Ponta\n\n### Fluxo A \u2014 Login & Callback OIDC (Console \u2194 Identity Admin Realm)\n\n```mermaid\nsequenceDiagram\n    autonumber\n    participant Browser as Navegador (Admin)\n    participant Console as Console BFF (Vercel)<br/>console.yesode.com\n    participant IdAdmin as Identity Server Admin (OCI)<br/>admin-id.yesode.com\n    participant DBConsole as Neon Postgres<br/>(console_auth)\n\n    Browser->>Console: GET /api/auth/login?returnTo=/\n    Console->>DBConsole: INSERT oidc_transactions (txHash, state, nonce, codeVerifier)\n    Console-->>Browser: 302 /connect/authorize + cookie __Host-yesode_console_tx\n    Browser->>IdAdmin: GET /connect/authorize (PKCE S256, scope=console.*)\n    IdAdmin-->>Browser: 302 /Account/AdminLogin?ReturnUrl=/connect/authorize?...\n    Browser->>IdAdmin: WebAuthn Passkey (POST /auth/admin/passkey/options + /verify)\n    IdAdmin-->>Browser: Cookie __Host-yesode-login (realm=admin, amr=hwk) + redirect ReturnUrl\n    Browser->>IdAdmin: GET /connect/authorize (autenticado)\n    IdAdmin-->>Browser: 302 https://console.yesode.com/api/auth/callback?code=...&state=...\n    Browser->>Console: GET /api/auth/callback\n    Console->>DBConsole: DELETE ... RETURNING oidc_transactions (at\xF4mico)\n    Console->>IdAdmin: POST /connect/token (Basic auth, SEM client_id no body, code_verifier)\n    IdAdmin-->>Console: access_token (opaco) + refresh_token + id_token (ES256)\n    Console->>IdAdmin: GET /.well-known/jwks.json\n    Console->>Console: Valida ES256, iss, aud, nonce, realm=admin, amr=hwk + CONSOLE_ADMIN_BINDINGS_JSON\n    Console->>DBConsole: INSERT oidc_sessions (AES-256-GCM, AAD=sessionIdHash)\n    Console-->>Browser: 302 / + cookie __Host-yesode_console_session\n```\n\n### Fluxo B \u2014 Disparo Transacional S2S (Identity \u2194 Messaging \u2194 Resend)\n\n```mermaid\nsequenceDiagram\n    autonumber\n    participant IdCore as Identity Server / Admin API\n    participant Outbox as Postgres (messaging.outbox_messages)\n    participant Worker as Identity.Worker (OCI)\n    participant IdToken as Identity Token / Shield\n    participant MsgAPI as messaging-api (Rust)<br/>yesode_messaging_identity\n    participant MsgWorker as messaging-worker (Rust)<br/>yesode_messaging_egress\n    participant Resend as Resend API / Webhooks\n\n    IdCore->>Outbox: Enfileira evento transacional na mesma transa\xE7\xE3o\n    Worker->>Outbox: L\xEA lote pendente\n    Worker->>IdToken: Obt\xE9m JWT S2S (client=yesode-identity-outbox, aud=api://yesode-messaging, realm_id, scope=messaging.send)\n    Worker->>MsgAPI: POST /api/v1/messages (Authorization: Bearer <JWT>)\n    MsgAPI->>IdToken: Valida assinatura ES256 via IDENTITY_JWKS_URL + iss/aud/realm_id/scope\n    MsgAPI->>MsgAPI: Cifra payload AES-256-GCM (AAD=realm_id:message_id) + checa cotas (80+20/dia)\n    MsgAPI-->>Worker: 202 Accepted\n    MsgWorker->>Resend: POST /emails (HTTPS egress exclusivo)\n    Resend-->>MsgAPI: POST /api/v1/webhooks/resend (HMAC Svix via Cloudflare Tunnel)\n    MsgAPI->>MsgAPI: Deduplica webhook + atualiza status + redige payload terminal\n```\n\n---\n\n## 3. Matriz de Contratos T\xE9cnicos (Alinhamento Obrigat\xF3rio)\n\n| Contrato | Emissor / Cliente | Receptor / Validador | Alinhamento Exigido |\n| :--- | :--- | :--- | :--- |\n| **Issuer Admin** | `identity-server-admin` | `Console BFF` & `GatewayJwtVerifier` | `https://admin-id.yesode.com` (sem `/` final) |\n| **Issuer Customer** | `identity-server-customer` | `messaging-api` (`IDENTITY_ISSUER`) | `https://identity.yesode.com` (sem `/` final) |\n| **Client Console** | `Identity.Migrator` (`yesode-console-bff`) | `Console BFF` (`IDENTITY_CONSOLE_CLIENT_ID`) | Confidential + PKCE S256 \xB7 `redirect_uri`: `https://console.yesode.com/api/auth/callback` |\n| **Auth `/connect/token`** | `Console BFF` (`authBffHandlers.ts`) | OpenIddict (`Identity.Server`) | Usar **somente** `Authorization: Basic` quando `clientSecret` existir (**remover** `client_id` do form body \u2014 RFC 6749 \xA72.3) |\n| **Claims ID Token (Console)** | `ProtocolEndpoints.cs` | `OidcCryptoVerifier.ts` | `alg=ES256`, `iss`, `aud=yesode-console-bff`, `sub`, `nonce`, `realm="admin"`, `amr=["hwk"]`, `sid` |\n| **Claims Phantom JWT (Console)** | `PhantomTokenExchangeValidator.cs` | `GatewayJwtVerifier.ts` | `typ="at+jwt"`, `alg=ES256`, `aud="yesode-console-api"`, `realm="admin"`, **`amr="hwk"`**, `scope` contendo `console.access` |\n| **Claims JWT S2S (Messaging)** | `Identity.Server` / `Shield` | `messaging/crates/infrastructure/src/auth.rs` | `typ="at+jwt"` ou `"JWT"`, `alg=ES256`, `iss="https://identity.yesode.com"`, **`aud="api://yesode-messaging"`**, **`realm_id="<UUID>"`**, `scope` contendo `messaging.send` |\n| **JWKS Endpoint** | `Identity.Server` | `Console BFF` & `messaging-api` | Expor chaves ativas OCI HSM em `/.well-known/jwks.json` (e alinhar `SetJsonWebKeySetEndpointUris` no OpenIddict para consist\xEAncia com discovery) |\n| **Templates `v1`** | `Identity.Worker` | `messaging/crates/domain/src/templates` | `email-confirmation`, `password-recovery`, `admin-invite`, `security-alert`, `passkey-recovery` |\n\n---\n\n## 4. Plano de Execu\xE7\xE3o por Fase\n\n### Fase 0 \u2014 Sincroniza\xE7\xE3o e Baseline de Workspace\n1. **Atualizar reposit\xF3rio `Yesode` para `main`:**\n   - Hoje `c:\\Repos\\Me\\Yesode` est\xE1 em `feat/labs-utility-first` (`da53e7a`), atr\xE1s de `origin/main` (`31612bd`, PRs #31\u2013#34).\n   - Executar `git checkout main && git pull --ff-only origin main` antes de editar qualquer arquivo do Console.\n2. **Confirmar clean baseline:**\n   - `identity`: `a460c6c` (`main`)\n   - `messaging`: `b43c89e` (`main`)\n   - `Yesode`: `31612bd` (`main`)\n\n---\n\n### Fase 1 \u2014 Corre\xE7\xF5es P0 no `YesodeDF/identity`\n\n| # | Tarefa | Arquivos Alvo | Mudan\xE7a Concreta |\n| :-: | :--- | :--- | :--- |\n| **1.1** | **Tela de Login Passkey no Admin Realm (resolve `404`)** | `src/Hosts/Identity.Server/Endpoints/CustomerLoginEndpoints.cs`<br>`src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs`<br>`apps/account-ui` (ou p\xE1gina dedicada em `wwwroot/admin-login/`) | Quando `ActiveRealm == "admin"`, servir p\xE1gina de login Passkey em `/Account/Login` (validando `ReturnUrl` estrito para `/connect/authorize?...`) que execute `POST /auth/admin/passkey/options` \u2192 `navigator.credentials.get(...)` \u2192 `POST /auth/admin/passkey/verify` e redirecione via `window.location.assign(ReturnUrl)`. |\n| **1.2** | **Resolver Resources (`aud`) no OpenIddict** | `src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs` | Em `HandleAuthorizeAsync` e `HandleTokenAsync` (`client_credentials`, `authorization_code`, `refresh_token`), consultar `IOpenIddictScopeManager.ListResourcesAsync(identity.GetScopes())` e chamar `identity.SetResources(resources)` para preencher `aud` (`yesode-console-api`, `api://yesode-messaging`, `api://yesode-portal`). |\n| **1.3** | **Propagar `amr` e `realm_id` no Phantom JWT** | `src/Hosts/Identity.Server/Endpoints/PhantomTokenExchangeValidator.cs`<br>`src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs` | Incluir `amr` (ex.: `"hwk"` no realm `admin`) e `realm_id` (UUID) nos metadados validados e na lista de claims do `at+jwt` emitido por `BuildSignedInternalJwtAsync`. |\n| **1.4** | **Alinhar JWKS no Discovery** | `src/Hosts/Identity.Server/Program.cs` | Configurar `options.SetJsonWebKeySetEndpointUris("/.well-known/jwks.json")` (ou alinhar o handler customizado) garantindo que discovery e endpoint direto apontem para a mesma chave OCI HSM. |\n| **1.5** | **Alinhar escopos do Security Center & Bootstrap de Clientes** | `src/Hosts/Identity.Migrator/Program.cs`<br>`infrastructure/production/scripts/migrate.sh` | Semear todos os escopos granulares `admin.*` em `yesode-security-center-bff`; atualizar `migrate.sh` para suportar `--bootstrap-internal-clients=true` com leitura segura de `Clients:*Secret` via `/run/secrets`. |\n| **1.6** | **Corrigir `Identity.Worker` \u2192 Messaging S2S** | `src/Hosts/Identity.Worker/Program.cs`<br>`src/Hosts/Identity.Server/Endpoints/ProtocolEndpoints.cs`<br>`infrastructure/production/compose.yaml` | (a) Emitir `realm_id` (UUID do customer realm) e `aud=api://yesode-messaging` para o client `yesode-identity-outbox` (via JWT assinado no `client_credentials` ou troca via Gateway interno); (b) Implementar aquisi\xE7\xE3o e cache de token OAuth2 no `Identity.Worker` (substituindo `Messaging:BearerToken` est\xE1tico); (c) Conectar `identity-worker` na rede `yesode_messaging_identity` e configurar `Messaging:BaseUrl=http://messaging-api:8090`. |\n| **1.7** | **Hardening de Produ\xE7\xE3o no Compose** | `infrastructure/production/compose.yaml`<br>`src/Hosts/Identity.Admin.Api/Program.cs` | Montar `appsettings.Production.json` nos containers; adicionar `UseForwardedHeaders()` e `AddDataProtection()` persistente na `Identity.Admin.Api`; configurar `PhantomTokens:ExchangeEndpointUrl` (suportando roteamento por realm `customer`/`admin`) e rotas YARP no `identity-gateway`. |\n| **1.8** | **Testes de Contrato** | `tests/Yesode.Identity.SecurityTests` / `IntegrationTests` | Cobrir: (a) fluxo `authorization_code` + PKCE do `yesode-console-bff` emitindo `aud`, `realm=admin`, `amr=hwk`; (b) Phantom Exchange devolvendo `aud=yesode-console-api` + `amr=hwk`; (c) token S2S do `yesode-identity-outbox` com `aud=api://yesode-messaging`, `realm_id` UUID e `scope=messaging.send`. |\n\n---\n\n### Fase 2 \u2014 Corre\xE7\xF5es P0 no `YesodeDF/Yesode` (Console)\n\n| # | Tarefa | Arquivos Alvo | Mudan\xE7a Concreta |\n| :-: | :--- | :--- | :--- |\n| **2.1** | **Corrigir envio duplicado de `client_id` no `/connect/token`** | `apps/console/src/auth/bff/authBffHandlers.ts` | Em `handleOidcCallback` e `handleOidcRefresh`: quando `cfg.clientSecret` estiver definido, autenticar **apenas** via `Authorization: Basic` e **n\xE3o** incluir `client_id` no `URLSearchParams` do body (incluir `client_id` no body somente se `clientSecret` estiver vazio). |\n| **2.2** | **Validar Admin Binding e escopo j\xE1 no Callback e Session** | `apps/console/src/auth/bff/authBffHandlers.ts` | Em `handleOidcCallback`, `handleOidcSession` e `handleOidcRefresh`: verificar `scopes.includes(\'console.access\')`, `resolveAdminBinding(issuer, subject)` e `storage.getActiveAdminById(adminId)` \u2014 rejeitando com `403 admin_not_bound` antes de criar/retornar sess\xE3o autenticada (elimina loop de `401`). |\n| **2.3** | **Ativar Sliding Idle Timeout e Preservar Absolute Timeout** | `apps/console/src/auth/bff/authBffHandlers.ts`<br>`apps/console/src/observatory/infrastructure/security/AdminCookieSessionManager.ts` | Chamar `store.touchIdle(sessionIdHash)` em requests autenticados v\xE1lidos e **n\xE3o** estender `expires_at` (absoluto de 8h) durante `/api/auth/refresh` (atualizar apenas `idle_expires_at`). |\n| **2.4** | **Fallback de Connection String** | `apps/console/src/auth/bff/authBffHandlers.ts` | Aceitar `process.env.DATABASE_URL \\|\\| process.env.OBSERVATORY_DATABASE_URL \\|\\| process.env.POSTGRES_URL` para evitar `500` na Vercel. |\n| **2.5** | **Fechar brechas do modo legado (`410 OIDC_ONLY_MODE`)** | `apps/console/src/observatory/infrastructure/http/adminHandler.ts` | Substituir o typo `totp-setup` pelos nomes reais `setup-2fa`, `verify-2fa`, `disable-2fa`, e bloquear tamb\xE9m `reset-admin-password`, `create-admin` e `refresh` legado quando `YESODE_OIDC_ENABLED=true`. |\n| **2.6** | **Regerar Bundles + Rodar Testes Completos** | `scripts/bundle-api.ts`<br>`apps/console/generated/auth/*.js`<br>`apps/console/api/*.js`<br>`package.json` | Executar `pnpm --filter @yesode/console run build` (atualizando os bundles que ainda est\xE3o com `adminId: 1`), incluir `tests/integration/console-auth-router.test.mjs` no script `test` e validar `console-oidc-bff.test.ts`, `console-admin-binding.test.ts` e `console-auth-router.test.mjs`. |\n\n---\n\n### Fase 3 \u2014 Corre\xE7\xF5es P0 no `YesodeDF/messaging`\n\n| # | Tarefa | Arquivos Alvo | Mudan\xE7a Concreta |\n| :-: | :--- | :--- | :--- |\n| **3.1** | **Roles Least-Privilege + `FORCE ROW LEVEL SECURITY`** | `migrations/0001_initial_schema.sql` (ou nova migration `0002_rls_and_roles.sql`)<br>`infrastructure/production/scripts/provision-infra.sh` | Criar script SQL idempotente para roles `yesode_messaging_api`, `yesode_messaging_worker`, `yesode_messaging_migrator` com grants m\xEDnimos; adicionar `FORCE ROW LEVEL SECURITY` nas tabelas multi-realm; completar `provision-infra.sh` para gerar/validar todos os 8 arquivos de `/etc/yesode/messaging/secrets/` e `/etc/yesode/messaging/production.env`. |\n| **3.2** | **Graceful Shutdown (`SIGTERM`)** | `crates/messaging-api/src/main.rs`<br>`crates/messaging-worker/src/main.rs` | Ouvir `tokio::signal::unix::SignalKind::terminate()` (al\xE9m de `ctrl_c()`) em builds Unix para encerrar requisi\xE7\xF5es e batches sem `SIGKILL`. |\n| **3.3** | **Configura\xE7\xE3o Interna de JWKS e Cotas** | `infrastructure/production/.env.example`<br>`crates/infrastructure/src/auth.rs` | Documentar e definir `IDENTITY_JWKS_URL=http://identity-server-customer:8080/.well-known/jwks.json` (com `IDENTITY_ISSUER=https://identity.yesode.com`, `IDENTITY_AUDIENCE=api://yesode-messaging`), adicionar `.error_for_status()` na busca de JWKS e garantir os limites Resend Free (`80` n\xE3o-cr\xEDtico + `20` reserva Identity/dia, `3000`/m\xEAs). |\n| **3.4** | **Corrigir `restore.sh` e `correlate_provider_event`** | `infrastructure/production/scripts/restore.sh`<br>`crates/infrastructure/src/postgres.rs` | Passar `--env-file /opt/yesode/releases/messaging/release.env` no `docker compose up -d` do `restore.sh`; n\xE3o gravar eventos de sucesso (`email.sent`/`email.delivered`) na coluna `last_error_code`. |\n| **3.5** | **Publicar Ingress Seguro para Webhooks Resend** | Configura\xE7\xE3o Cloudflare Tunnel (`yesode-prod-01`) | Expor **somente** `POST https://messaging.yesode.com/api/v1/webhooks/resend` \u2192 `http://127.0.0.1:8090/api/v1/webhooks/resend`; bloquear `/openapi.json`, `/health/*` e `/api/v1/messages` na borda p\xFAblica. |\n\n---\n\n### Fase 4 \u2014 Build ARM64, Deploy Coordenado e Valida\xE7\xE3o End-to-End\n\n1. **Build & Assinatura (VM Hyper-V `yesode-ci-local-01`):**\n   - Rodar `manual-arm64-release.sh` para `YesodeDF/identity` (6 imagens `linux/arm64` + SBOM + Trivy + Cosign + `release.env`).\n   - Rodar `manual-arm64-release.sh` para `YesodeDF/messaging` (3 imagens `linux/arm64` + SBOM + Trivy + Cosign + `release.env`).\n2. **Deploy na VPS (`yesode-identity-01`):**\n   - Garantir rede compartilhada `yesode_messaging_identity` criada.\n   - Subir `messaging` (`verify-release.sh` \u2192 `deploy.sh`, validando `/health/ready`).\n   - Executar `migrate.sh` do `identity` nos 3 bancos com `--bootstrap-internal-clients=true` (registrando `yesode-security-center-bff`, `yesode-console-bff`, `yesode-portal-bff`, `yesode-identity-outbox`).\n   - Subir os 6 containers do `identity` e validar conectividade interna `identity-worker` \u2192 `http://messaging-api:8090/health/ready` e `messaging-api` \u2192 `IDENTITY_JWKS_URL`.\n3. **Bootstrap do Primeiro Admin & Binding do Console:**\n   - Executar cerim\xF4nia de bootstrap de Passkey no `admin-id.yesode.com` e validar login no `security.yesode.com`.\n   - Capturar o `sub` do usu\xE1rio admin no `admin-id.yesode.com` e o `id` ativo correspondente em `public.observatory_admin_users` no banco do Console.\n   - Configurar `CONSOLE_ADMIN_BINDINGS_JSON` e demais vari\xE1veis na Vercel e fazer deploy da `main` do `Yesode`.\n\n---\n\n## 5. Checklist de Vari\xE1veis de Ambiente e Segredos (Sanitizado)\n\n### A. Console na Vercel (`console.yesode.com`)\n- `YESODE_OIDC_ENABLED=true`\n- `DATABASE_URL` (Postgres do Console com permiss\xE3o `CREATE SCHEMA` para `console_auth`)\n- `CONSOLE_SESSION_KEY_B64` (32 bytes aleat\xF3rios em Base64)\n- `CONSOLE_SESSION_KEY_ID=v1`\n- `IDENTITY_ADMIN_ISSUER=https://admin-id.yesode.com`\n- `IDENTITY_CONSOLE_CLIENT_ID=yesode-console-bff`\n- `IDENTITY_CONSOLE_CLIENT_SECRET` (mesmo segredo provisionado no `Identity.Migrator`)\n- `CONSOLE_PUBLIC_ORIGIN=https://console.yesode.com`\n- `CONSOLE_API_AUDIENCE=yesode-console-api`\n- `CONSOLE_ADMIN_BINDINGS_JSON=[{"issuer":"https://admin-id.yesode.com","subject":"<SUB_ADMIN>","adminId":<ID_ATIVO>}]`\n- `OBSERVATORY_ENFORCE_CONSOLE_HOST=true`\n\n### B. Identity na VPS (`yesode-identity-01`)\n- `/etc/yesode/identity/production.env`: `REALMS__CUSTOMERISSUER=https://identity.yesode.com`, `REALMS__ADMINISSUER=https://admin-id.yesode.com`, `KMS__PROVIDER=OciVault`, `KMS__REGION=sa-saopaulo-1`, endpoints OCI Crypto/Management, `Messaging__BaseUrl=http://messaging-api:8090`.\n- `/etc/yesode/secrets/*` (modo `0400`): connection strings dos 3 bancos + Valkey, chaves OCI HSM, certificados mTLS internos, `Clients__ConsoleSecret`, `Clients__SecurityCenterSecret`, `Clients__IdentityOutboxSecret`.\n\n### C. Messaging na VPS (`yesode-identity-01`)\n- `/etc/yesode/messaging/production.env`: `IDENTITY_ISSUER=https://identity.yesode.com`, `IDENTITY_AUDIENCE=api://yesode-messaging`, `IDENTITY_JWKS_URL=http://identity-server-customer:8080/.well-known/jwks.json`.\n- `/etc/yesode/messaging/secrets/*`: `postgres_password`, `encryption_key_b64`, `api_database_url`, `worker_database_url`, `migrator_database_url`, `resend_api_key`, `resend_webhook_secret`, `cosign.pub`.\n\n---\n\n## 6. Crit\xE9rios de Aceite (Definition of Done)\n\n### 1. Console \u2194 Identity\n- [ ] Acessar `https://console.yesode.com` sem sess\xE3o redireciona para `/api/auth/login` \u2192 `https://admin-id.yesode.com/connect/authorize` \u2192 tela Passkey (sem `404`).\n- [ ] Autentica\xE7\xE3o com Passkey retorna `302` para `https://console.yesode.com/api/auth/callback?code=...&state=...`, troca o c\xF3digo em `/connect/token` com `200`, grava sess\xE3o cifrada em `console_auth.oidc_sessions` e abre o painel autenticado.\n- [ ] Usu\xE1rio do `admin-id.yesode.com` **sem** entrada em `CONSOLE_ADMIN_BINDINGS_JSON` \xE9 bloqueado com `403` no callback (sem loop de dashboard).\n- [ ] Chamadas protegidas (`/api/observatory/admin`, `/api/internal/os`, `/api/seo`) funcionam com sess\xE3o BFF e com Bearer Phantom JWT emitido pelo `Identity.Gateway` (`aud=yesode-console-api`, `amr=hwk`).\n- [ ] Endpoints legados de senha/2FA no Console retornam `410 OIDC_ONLY_MODE`.\n\n### 2. Identity \u2194 Messaging\n- [ ] Disparar um fluxo real do Identity (ex.: convite administrativo ou recupera\xE7\xE3o) cria registro em `messaging.outbox_messages`.\n- [ ] `Identity.Worker` obt\xE9m JWT S2S v\xE1lido (`ES256`, `aud=api://yesode-messaging`, `realm_id` UUID, `scope=messaging.send`) e recebe `202 Accepted` de `POST /api/v1/messages`.\n- [ ] `messaging-worker` entrega o e-mail real via Resend; webhook Svix em `POST https://messaging.yesode.com/api/v1/webhooks/resend` retorna `200`, atualiza status sem poluir `last_error_code` e redige o payload sens\xEDvel.\n- [ ] `https://messaging.yesode.com/openapi.json` e `/api/v1/messages` est\xE3o inacess\xEDveis pela internet p\xFAblica; container responde a `SIGTERM` com shutdown limpo.\n\n---\n\n## 7. Plano de Rollback Seguro\n\n- **Console:** Em caso de falha no login OIDC ap\xF3s virada, definir `YESODE_OIDC_ENABLED=false` na Vercel restaura imediatamente o fluxo anterior sem perda de dados (tabelas `console_auth.*` s\xE3o aditivas).\n- **Identity & Messaging:** Manter `release.env` anterior salvo em `/opt/yesode/releases/<servico>/release.env.prev`; rollback consiste em restaurar o `release.env.prev` e reexecutar `deploy.sh` (migrations seguem ADR-014 aditivo).\n- **Pr\xF3xima etapa p\xF3s-estabiliza\xE7\xE3o (Onda 2):** Criar endpoint/adapter S2S para o Console enviar alertas do Observatory e convites de reuni\xE3o via `Yesode Messaging`, aposentando o uso direto da Resend no Console.',searchText:'yesode \u2014 plano de integra\xE7\xE3o: identity \u2194 console \u2194 messaging\nvers\xE3o: 1.0 (execut\xE1vel)  \ndata: 25 de dezembro de 2026  \nbase documental: [yesode-identity-master-plan.md](file:///c:/repos/me/yesode-identity-master-plan.md) \xB7 [yesode-messaging-\n# yesode \u2014 plano de integra\xE7\xE3o: identity \u2194 console \u2194 messaging\n\n**vers\xE3o:** 1.0 (execut\xE1vel)  \n**data:** 25 de dezembro de 2026  \n**base documental:** [yesode-identity-master-plan.md](file:///c:/repos/me/yesode-identity-master-plan.md) \xB7 [yesode-messaging-master-plan.md](file:///c:/repos/me/yesode-messaging-master-plan.md) \xB7 [yesode-master-plan.md](file:///c:/repos/me/yesode-master-plan.md)  \n**reposit\xF3rios alvo:** `yesodedf/identity` (`a460c6c`) \xB7 `yesodedf/yesode` (`origin/main: 31612bd`) \xB7 `yesodedf/messaging` (`b43c89e`)  \n**ordem oficial de go-live:** `security center` \u2192 `console` \u2192 `messaging (fase 1)`\n\n---\n\n## 1. objetivo e escopo\n\nconectar em produ\xE7\xE3o, de ponta a ponta e sem lacunas de seguran\xE7a:\n1. **yesode console \u2194 yesode identity (admin realm):** login administrativo via oidc + pkce (`s256`) + passkey resistente a phishing (`amr=hwk`), callback bff (`/api/auth/callback`), sess\xE3o criptografada aes-256-gcm e v\xEDnculo expl\xEDcito 1:1 (`console_admin_bindings_json`), compat\xEDvel tamb\xE9m com o **yesode shield (gateway / phantom token)**.\n2. **yesode identity \u2194 yesode messaging (s2s):** envio real de e-mails transacionais do identity (confirma\xE7\xE3o, recupera\xE7\xE3o de senha, convite administrativo, alertas de seguran\xE7a, recupera\xE7\xE3o de passkey) via outbox \u2192 `identity.worker` \u2192 jwt s2s (`es256`, `aud=api://yesode-messaging`, `realm_id`) \u2192 `messaging-api` (rust) \u2192 `messaging-worker` \u2192 resend free (cotas 80+20/dia, 3.000/m\xEAs) + webhooks svix.\n3. **fora do escopo bloqueante de hoje (onda 2):** migra\xE7\xE3o dos e-mails diretos do console (observatory e convites de reuni\xE3o) para `messaging-api`, logout back-channel distribu\xEDdo e messaging fase 2 (stalwart/webmail).\n\n---\n\n## 2. arquitetura e fluxos ponta a ponta\n\n### fluxo a \u2014 login & callback oidc (console \u2194 identity admin realm)\n\n```mermaid\nsequencediagram\n    autonumber\n    participant browser as navegador (admin)\n    participant console as console bff (vercel)<br/>console.yesode.com\n    participant idadmin as identity server admin (oci)<br/>admin-id.yesode.com\n    participant dbconsole as neon postgres<br/>(console_auth)\n\n    browser->>console: get /api/auth/login?returnto=/\n    console->>dbconsole: insert oidc_transactions (txhash, state, nonce, codeverifier)\n    console-->>browser: 302 /connect/authorize + cookie __host-yesode_console_tx\n    browser->>idadmin: get /connect/authorize (pkce s256, scope=console.*)\n    idadmin-->>browser: 302 /account/adminlogin?returnurl=/connect/authorize?...\n    browser->>idadmin: webauthn passkey (post /auth/admin/passkey/options + /verify)\n    idadmin-->>browser: cookie __host-yesode-login (realm=admin, amr=hwk) + redirect returnurl\n    browser->>idadmin: get /connect/authorize (autenticado)\n    idadmin-->>browser: 302 https://console.yesode.com/api/auth/callback?code=...&state=...\n    browser->>console: get /api/auth/callback\n    console->>dbconsole: delete ... returning oidc_transactions (at\xF4mico)\n    console->>idadmin: post /connect/token (basic auth, sem client_id no body, code_verifier)\n    idadmin-->>console: access_token (opaco) + refresh_token + id_token (es256)\n    console->>idadmin: get /.well-known/jwks.json\n    console->>console: valida es256, iss, aud, nonce, realm=admin, amr=hwk + console_admin_bindings_json\n    console->>dbconsole: insert oidc_sessions (aes-256-gcm, aad=sessionidhash)\n    console-->>browser: 302 / + cookie __host-yesode_console_session\n```\n\n### fluxo b \u2014 disparo transacional s2s (identity \u2194 messaging \u2194 resend)\n\n```mermaid\nsequencediagram\n    autonumber\n    participant idcore as identity server / admin api\n    participant outbox as postgres (messaging.outbox_messages)\n    participant worker as identity.worker (oci)\n    participant idtoken as identity token / shield\n    participant msgapi as messaging-api (rust)<br/>yesode_messaging_identity\n    participant msgworker as messaging-worker (rust)<br/>yesode_messaging_egress\n    participant resend as resend api / webhooks\n\n    idcore->>outbox: enfileira evento transacional na mesma transa\xE7\xE3o\n    worker->>outbox: l\xEA lote pendente\n    worker->>idtoken: obt\xE9m jwt s2s (client=yesode-identity-outbox, aud=api://yesode-messaging, realm_id, scope=messaging.send)\n    worker->>msgapi: post /api/v1/messages (authorization: bearer <jwt>)\n    msgapi->>idtoken: valida assinatura es256 via identity_jwks_url + iss/aud/realm_id/scope\n    msgapi->>msgapi: cifra payload aes-256-gcm (aad=realm_id:message_id) + checa cotas (80+20/dia)\n    msgapi-->>worker: 202 accepted\n    msgworker->>resend: post /emails (https egress exclusivo)\n    resend-->>msgapi: post /api/v1/webhooks/resend (hmac svix via cloudflare tunnel)\n    msgapi->>msgapi: deduplica webhook + atualiza status + redige payload terminal\n```\n\n---\n\n## 3. matriz de contratos t\xE9cnicos (alinhamento obrigat\xF3rio)\n\n| contrato | emissor / cliente | receptor / validador | alinhamento exigido |\n| :--- | :--- | :--- | :--- |\n| **issuer admin** | `identity-server-admin` | `console bff` & `gatewayjwtverifier` | `https://admin-id.yesode.com` (sem `/` final) |\n| **issuer customer** | `identity-server-customer` | `messaging-api` (`identity_issuer`) | `https://identity.yesode.com` (sem `/` final) |\n| **client console** | `identity.migrator` (`yesode-console-bff`) | `console bff` (`identity_console_client_id`) | confidential + pkce s256 \xB7 `redirect_uri`: `https://console.yesode.com/api/auth/callback` |\n| **auth `/connect/token`** | `console bff` (`authbffhandlers.ts`) | openiddict (`identity.server`) | usar **somente** `authorization: basic` quando `clientsecret` existir (**remover** `client_id` do form body \u2014 rfc 6749 \xA72.3) |\n| **claims id token (console)** | `protocolendpoints.cs` | `oidccryptoverifier.ts` | `alg=es256`, `iss`, `aud=yesode-console-bff`, `sub`, `nonce`, `realm="admin"`, `amr=["hwk"]`, `sid` |\n| **claims phantom jwt (console)** | `phantomtokenexchangevalidator.cs` | `gatewayjwtverifier.ts` | `typ="at+jwt"`, `alg=es256`, `aud="yesode-console-api"`, `realm="admin"`, **`amr="hwk"`**, `scope` contendo `console.access` |\n| **claims jwt s2s (messaging)** | `identity.server` / `shield` | `messaging/crates/infrastructure/src/auth.rs` | `typ="at+jwt"` ou `"jwt"`, `alg=es256`, `iss="https://identity.yesode.com"`, **`aud="api://yesode-messaging"`**, **`realm_id="<uuid>"`**, `scope` contendo `messaging.send` |\n| **jwks endpoint** | `identity.server` | `console bff` & `messaging-api` | expor chaves ativas oci hsm em `/.well-known/jwks.json` (e alinhar `setjsonwebkeysetendpointuris` no openiddict para consist\xEAncia com discovery) |\n| **templates `v1`** | `identity.worker` | `messaging/crates/domain/src/templates` | `email-confirmation`, `password-recovery`, `admin-invite`, `security-alert`, `passkey-recovery` |\n\n---\n\n## 4. plano de execu\xE7\xE3o por fase\n\n### fase 0 \u2014 sincroniza\xE7\xE3o e baseline de workspace\n1. **atualizar reposit\xF3rio `yesode` para `main`:**\n   - hoje `c:\\repos\\me\\yesode` est\xE1 em `feat/labs-utility-first` (`da53e7a`), atr\xE1s de `origin/main` (`31612bd`, prs #31\u2013#34).\n   - executar `git checkout main && git pull --ff-only origin main` antes de editar qualquer arquivo do console.\n2. **confirmar clean baseline:**\n   - `identity`: `a460c6c` (`main`)\n   - `messaging`: `b43c89e` (`main`)\n   - `yesode`: `31612bd` (`main`)\n\n---\n\n### fase 1 \u2014 corre\xE7\xF5es p0 no `yesodedf/identity`\n\n| # | tarefa | arquivos alvo | mudan\xE7a concreta |\n| :-: | :--- | :--- | :--- |\n| **1.1** | **tela de login passkey no admin realm (resolve `404`)** | `src/hosts/identity.server/endpoints/customerloginendpoints.cs`<br>`src/hosts/identity.server/endpoints/protocolendpoints.cs`<br>`apps/account-ui` (ou p\xE1gina dedicada em `wwwroot/admin-login/`) | quando `activerealm == "admin"`, servir p\xE1gina de login passkey em `/account/login` (validando `returnurl` estrito para `/connect/authorize?...`) que execute `post /auth/admin/passkey/options` \u2192 `navigator.credentials.get(...)` \u2192 `post /auth/admin/passkey/verify` e redirecione via `window.location.assign(returnurl)`. |\n| **1.2** | **resolver resources (`aud`) no openiddict** | `src/hosts/identity.server/endpoints/protocolendpoints.cs` | em `handleauthorizeasync` e `handletokenasync` (`client_credentials`, `authorization_code`, `refresh_token`), consultar `iopeniddictscopemanager.listresourcesasync(identity.getscopes())` e chamar `identity.setresources(resources)` para preencher `aud` (`yesode-console-api`, `api://yesode-messaging`, `api://yesode-portal`). |\n| **1.3** | **propagar `amr` e `realm_id` no phantom jwt** | `src/hosts/identity.server/endpoints/phantomtokenexchangevalidator.cs`<br>`src/hosts/identity.server/endpoints/protocolendpoints.cs` | incluir `amr` (ex.: `"hwk"` no realm `admin`) e `realm_id` (uuid) nos metadados validados e na lista de claims do `at+jwt` emitido por `buildsignedinternaljwtasync`. |\n| **1.4** | **alinhar jwks no discovery** | `src/hosts/identity.server/program.cs` | configurar `options.setjsonwebkeysetendpointuris("/.well-known/jwks.json")` (ou alinhar o handler customizado) garantindo que discovery e endpoint direto apontem para a mesma chave oci hsm. |\n| **1.5** | **alinhar escopos do security center & bootstrap de clientes** | `src/hosts/identity.migrator/program.cs`<br>`infrastructure/production/scripts/migrate.sh` | semear todos os escopos granulares `admin.*` em `yesode-security-center-bff`; atualizar `migrate.sh` para suportar `--bootstrap-internal-clients=true` com leitura segura de `clients:*secret` via `/run/secrets`. |\n| **1.6** | **corrigir `identity.worker` \u2192 messaging s2s** | `src/hosts/identity.worker/program.cs`<br>`src/hosts/identity.server/endpoints/protocolendpoints.cs`<br>`infrastructure/production/compose.yaml` | (a) emitir `realm_id` (uuid do customer realm) e `aud=api://yesode-messaging` para o client `yesode-identity-outbox` (via jwt assinado no `client_credentials` ou troca via gateway interno); (b) implementar aquisi\xE7\xE3o e cache de token oauth2 no `identity.worker` (substituindo `messaging:bearertoken` est\xE1tico); (c) conectar `identity-worker` na rede `yesode_messaging_identity` e configurar `messaging:baseurl=http://messaging-api:8090`. |\n| **1.7** | **hardening de produ\xE7\xE3o no compose** | `infrastructure/production/compose.yaml`<br>`src/hosts/identity.admin.api/program.cs` | montar `appsettings.production.json` nos containers; adicionar `useforwardedheaders()` e `adddataprotection()` persistente na `identity.admin.api`; configurar `phantomtokens:exchangeendpointurl` (suportando roteamento por realm `customer`/`admin`) e rotas yarp no `identity-gateway`. |\n| **1.8** | **testes de contrato** | `tests/yesode.identity.securitytests` / `integrationtests` | cobrir: (a) fluxo `authorization_code` + pkce do `yesode-console-bff` emitindo `aud`, `realm=admin`, `amr=hwk`; (b) phantom exchange devolvendo `aud=yesode-console-api` + `amr=hwk`; (c) token s2s do `yesode-identity-outbox` com `aud=api://yesode-messaging`, `realm_id` uuid e `scope=messaging.send`. |\n\n---\n\n### fase 2 \u2014 corre\xE7\xF5es p0 no `yesodedf/yesode` (console)\n\n| # | tarefa | arquivos alvo | mudan\xE7a concreta |\n| :-: | :--- | :--- | :--- |\n| **2.1** | **corrigir envio duplicado de `client_id` no `/connect/token`** | `apps/console/src/auth/bff/authbffhandlers.ts` | em `handleoidccallback` e `handleoidcrefresh`: quando `cfg.clientsecret` estiver definido, autenticar **apenas** via `authorization: basic` e **n\xE3o** incluir `client_id` no `urlsearchparams` do body (incluir `client_id` no body somente se `clientsecret` estiver vazio). |\n| **2.2** | **validar admin binding e escopo j\xE1 no callback e session** | `apps/console/src/auth/bff/authbffhandlers.ts` | em `handleoidccallback`, `handleoidcsession` e `handleoidcrefresh`: verificar `scopes.includes(\'console.access\')`, `resolveadminbinding(issuer, subject)` e `storage.getactiveadminbyid(adminid)` \u2014 rejeitando com `403 admin_not_bound` antes de criar/retornar sess\xE3o autenticada (elimina loop de `401`). |\n| **2.3** | **ativar sliding idle timeout e preservar absolute timeout** | `apps/console/src/auth/bff/authbffhandlers.ts`<br>`apps/console/src/observatory/infrastructure/security/admincookiesessionmanager.ts` | chamar `store.touchidle(sessionidhash)` em requests autenticados v\xE1lidos e **n\xE3o** estender `expires_at` (absoluto de 8h) durante `/api/auth/refresh` (atualizar apenas `idle_expires_at`). |\n| **2.4** | **fallback de connection string** | `apps/console/src/auth/bff/authbffhandlers.ts` | aceitar `process.env.database_url \\|\\| process.env.observatory_database_url \\|\\| process.env.postgres_url` para evitar `500` na vercel. |\n| **2.5** | **fechar brechas do modo legado (`410 oidc_only_mode`)** | `apps/console/src/observatory/infrastructure/http/adminhandler.ts` | substituir o typo `totp-setup` pelos nomes reais `setup-2fa`, `verify-2fa`, `disable-2fa`, e bloquear tamb\xE9m `reset-admin-password`, `create-admin` e `refresh` legado quando `yesode_oidc_enabled=true`. |\n| **2.6** | **regerar bundles + rodar testes completos** | `scripts/bundle-api.ts`<br>`apps/console/generated/auth/*.js`<br>`apps/console/api/*.js`<br>`package.json` | executar `pnpm --filter @yesode/console run build` (atualizando os bundles que ainda est\xE3o com `adminid: 1`), incluir `tests/integration/console-auth-router.test.mjs` no script `test` e validar `console-oidc-bff.test.ts`, `console-admin-binding.test.ts` e `console-auth-router.test.mjs`. |\n\n---\n\n### fase 3 \u2014 corre\xE7\xF5es p0 no `yesodedf/messaging`\n\n| # | tarefa | arquivos alvo | mudan\xE7a concreta |\n| :-: | :--- | :--- | :--- |\n| **3.1** | **roles least-privilege + `force row level security`** | `migrations/0001_initial_schema.sql` (ou nova migration `0002_rls_and_roles.sql`)<br>`infrastructure/production/scripts/provision-infra.sh` | criar script sql idempotente para roles `yesode_messaging_api`, `yesode_messaging_worker`, `yesode_messaging_migrator` com grants m\xEDnimos; adicionar `force row level security` nas tabelas multi-realm; completar `provision-infra.sh` para gerar/validar todos os 8 arquivos de `/etc/yesode/messaging/secrets/` e `/etc/yesode/messaging/production.env`. |\n| **3.2** | **graceful shutdown (`sigterm`)** | `crates/messaging-api/src/main.rs`<br>`crates/messaging-worker/src/main.rs` | ouvir `tokio::signal::unix::signalkind::terminate()` (al\xE9m de `ctrl_c()`) em builds unix para encerrar requisi\xE7\xF5es e batches sem `sigkill`. |\n| **3.3** | **configura\xE7\xE3o interna de jwks e cotas** | `infrastructure/production/.env.example`<br>`crates/infrastructure/src/auth.rs` | documentar e definir `identity_jwks_url=http://identity-server-customer:8080/.well-known/jwks.json` (com `identity_issuer=https://identity.yesode.com`, `identity_audience=api://yesode-messaging`), adicionar `.error_for_status()` na busca de jwks e garantir os limites resend free (`80` n\xE3o-cr\xEDtico + `20` reserva identity/dia, `3000`/m\xEAs). |\n| **3.4** | **corrigir `restore.sh` e `correlate_provider_event`** | `infrastructure/production/scripts/restore.sh`<br>`crates/infrastructure/src/postgres.rs` | passar `--env-file /opt/yesode/releases/messaging/release.env` no `docker compose up -d` do `restore.sh`; n\xE3o gravar eventos de sucesso (`email.sent`/`email.delivered`) na coluna `last_error_code`. |\n| **3.5** | **publicar ingress seguro para webhooks resend** | configura\xE7\xE3o cloudflare tunnel (`yesode-prod-01`) | expor **somente** `post https://messaging.yesode.com/api/v1/webhooks/resend` \u2192 `http://127.0.0.1:8090/api/v1/webhooks/resend`; bloquear `/openapi.json`, `/health/*` e `/api/v1/messages` na borda p\xFAblica. |\n\n---\n\n### fase 4 \u2014 build arm64, deploy coordenado e valida\xE7\xE3o end-to-end\n\n1. **build & assinatura (vm hyper-v `yesode-ci-local-01`):**\n   - rodar `manual-arm64-release.sh` para `yesodedf/identity` (6 imagens `linux/arm64` + sbom + trivy + cosign + `release.env`).\n   - rodar `manual-arm64-release.sh` para `yesodedf/messaging` (3 imagens `linux/arm64` + sbom + trivy + cosign + `release.env`).\n2. **deploy na vps (`yesode-identity-01`):**\n   - garantir rede compartilhada `yesode_messaging_identity` criada.\n   - subir `messaging` (`verify-release.sh` \u2192 `deploy.sh`, validando `/health/ready`).\n   - executar `migrate.sh` do `identity` nos 3 bancos com `--bootstrap-internal-clients=true` (registrando `yesode-security-center-bff`, `yesode-console-bff`, `yesode-portal-bff`, `yesode-identity-outbox`).\n   - subir os 6 containers do `identity` e validar conectividade interna `identity-worker` \u2192 `http://messaging-api:8090/health/ready` e `messaging-api` \u2192 `identity_jwks_url`.\n3. **bootstrap do primeiro admin & binding do console:**\n   - executar cerim\xF4nia de bootstrap de passkey no `admin-id.yesode.com` e validar login no `security.yesode.com`.\n   - capturar o `sub` do usu\xE1rio admin no `admin-id.yesode.com` e o `id` ativo correspondente em `public.observatory_admin_users` no banco do console.\n   - configurar `console_admin_bindings_json` e demais vari\xE1veis na vercel e fazer deploy da `main` do `yesode`.\n\n---\n\n## 5. checklist de vari\xE1veis de ambiente e segredos (sanitizado)\n\n### a. console na vercel (`console.yesode.com`)\n- `yesode_oidc_enabled=true`\n- `database_url` (postgres do console com permiss\xE3o `create schema` para `console_auth`)\n- `console_session_key_b64` (32 bytes aleat\xF3rios em base64)\n- `console_session_key_id=v1`\n- `identity_admin_issuer=https://admin-id.yesode.com`\n- `identity_console_client_id=yesode-console-bff`\n- `identity_console_client_secret` (mesmo segredo provisionado no `identity.migrator`)\n- `console_public_origin=https://console.yesode.com`\n- `console_api_audience=yesode-console-api`\n- `console_admin_bindings_json=[{"issuer":"https://admin-id.yesode.com","subject":"<sub_admin>","adminid":<id_ativo>}]`\n- `observatory_enforce_console_host=true`\n\n### b. identity na vps (`yesode-identity-01`)\n- `/etc/yesode/identity/production.env`: `realms__customerissuer=https://identity.yesode.com`, `realms__adminissuer=https://admin-id.yesode.com`, `kms__provider=ocivault`, `kms__region=sa-saopaulo-1`, endpoints oci crypto/management, `messaging__baseurl=http://messaging-api:8090`.\n- `/etc/yesode/secrets/*` (modo `0400`): connection strings dos 3 bancos + valkey, chaves oci hsm, certificados mtls internos, `clients__consolesecret`, `clients__securitycentersecret`, `clients__identityoutboxsecret`.\n\n### c. messaging na vps (`yesode-identity-01`)\n- `/etc/yesode/messaging/production.env`: `identity_issuer=https://identity.yesode.com`, `identity_audience=api://yesode-messaging`, `identity_jwks_url=http://identity-server-customer:8080/.well-known/jwks.json`.\n- `/etc/yesode/messaging/secrets/*`: `postgres_password`, `encryption_key_b64`, `api_database_url`, `worker_database_url`, `migrator_database_url`, `resend_api_key`, `resend_webhook_secret`, `cosign.pub`.\n\n---\n\n## 6. crit\xE9rios de aceite (definition of done)\n\n### 1. console \u2194 identity\n- [ ] acessar `https://console.yesode.com` sem sess\xE3o redireciona para `/api/auth/login` \u2192 `https://admin-id.yesode.com/connect/authorize` \u2192 tela passkey (sem `404`).\n- [ ] autentica\xE7\xE3o com passkey retorna `302` para `https://console.yesode.com/api/auth/callback?code=...&state=...`, troca o c\xF3digo em `/connect/token` com `200`, grava sess\xE3o cifrada em `console_auth.oidc_sessions` e abre o painel autenticado.\n- [ ] usu\xE1rio do `admin-id.yesode.com` **sem** entrada em `console_admin_bindings_json` \xE9 bloqueado com `403` no callback (sem loop de dashboard).\n- [ ] chamadas protegidas (`/api/observatory/admin`, `/api/internal/os`, `/api/seo`) funcionam com sess\xE3o bff e com bearer phantom jwt emitido pelo `identity.gateway` (`aud=yesode-console-api`, `amr=hwk`).\n- [ ] endpoints legados de senha/2fa no console retornam `410 oidc_only_mode`.\n\n### 2. identity \u2194 messaging\n- [ ] disparar um fluxo real do identity (ex.: convite administrativo ou recupera\xE7\xE3o) cria registro em `messaging.outbox_messages`.\n- [ ] `identity.worker` obt\xE9m jwt s2s v\xE1lido (`es256`, `aud=api://yesode-messaging`, `realm_id` uuid, `scope=messaging.send`) e recebe `202 accepted` de `post /api/v1/messages`.\n- [ ] `messaging-worker` entrega o e-mail real via resend; webhook svix em `post https://messaging.yesode.com/api/v1/webhooks/resend` retorna `200`, atualiza status sem poluir `last_error_code` e redige o payload sens\xEDvel.\n- [ ] `https://messaging.yesode.com/openapi.json` e `/api/v1/messages` est\xE3o inacess\xEDveis pela internet p\xFAblica; container responde a `sigterm` com shutdown limpo.\n\n---\n\n## 7. plano de rollback seguro\n\n- **console:** em caso de falha no login oidc ap\xF3s virada, definir `yesode_oidc_enabled=false` na vercel restaura imediatamente o fluxo anterior sem perda de dados (tabelas `console_auth.*` s\xE3o aditivas).\n- **identity & messaging:** manter `release.env` anterior salvo em `/opt/yesode/releases/<servico>/release.env.prev`; rollback consiste em restaurar o `release.env.prev` e reexecutar `deploy.sh` (migrations seguem adr-014 aditivo).\n- **pr\xF3xima etapa p\xF3s-estabiliza\xE7\xE3o (onda 2):** criar endpoint/adapter s2s para o console enviar alertas do observatory e convites de reuni\xE3o via `yesode messaging`, aposentando o uso direto da resend no console.\n',headings:[{level:2,text:"1. Objetivo e Escopo",id:"1-objetivo-e-escopo"},{level:2,text:"2. Arquitetura e Fluxos Ponta a Ponta",id:"2-arquitetura-e-fluxos-ponta-a-ponta"},{level:3,text:"Fluxo A \u2014 Login & Callback OIDC (Console \u2194 Identity Admin Realm)",id:"fluxo-a-login-callback-oidc-console-identity-admin-realm"},{level:3,text:"Fluxo B \u2014 Disparo Transacional S2S (Identity \u2194 Messaging \u2194 Resend)",id:"fluxo-b-disparo-transacional-s2s-identity-messaging-resend"},{level:2,text:"3. Matriz de Contratos T\xE9cnicos (Alinhamento Obrigat\xF3rio)",id:"3-matriz-de-contratos-tecnicos-alinhamento-obrigatorio"},{level:2,text:"4. Plano de Execu\xE7\xE3o por Fase",id:"4-plano-de-execucao-por-fase"},{level:3,text:"Fase 0 \u2014 Sincroniza\xE7\xE3o e Baseline de Workspace",id:"fase-0-sincronizacao-e-baseline-de-workspace"},{level:3,text:"Fase 1 \u2014 Corre\xE7\xF5es P0 no YesodeDF/identity",id:"fase-1-correcoes-p0-no-yesodedf-identity"},{level:3,text:"Fase 2 \u2014 Corre\xE7\xF5es P0 no YesodeDF/Yesode (Console)",id:"fase-2-correcoes-p0-no-yesodedf-yesode-console"},{level:3,text:"Fase 3 \u2014 Corre\xE7\xF5es P0 no YesodeDF/messaging",id:"fase-3-correcoes-p0-no-yesodedf-messaging"},{level:3,text:"Fase 4 \u2014 Build ARM64, Deploy Coordenado e Valida\xE7\xE3o End-to-End",id:"fase-4-build-arm64-deploy-coordenado-e-validacao-end-to-end"},{level:2,text:"5. Checklist de Vari\xE1veis de Ambiente e Segredos (Sanitizado)",id:"5-checklist-de-variaveis-de-ambiente-e-segredos-sanitizado"},{level:3,text:"A. Console na Vercel (console.yesode.com)",id:"a-console-na-vercel-console-yesode-com"},{level:3,text:"B. Identity na VPS (yesode-identity-01)",id:"b-identity-na-vps-yesode-identity-01"},{level:3,text:"C. Messaging na VPS (yesode-identity-01)",id:"c-messaging-na-vps-yesode-identity-01"},{level:2,text:"6. Crit\xE9rios de Aceite (Definition of Done)",id:"6-criterios-de-aceite-definition-of-done"},{level:3,text:"1. Console \u2194 Identity",id:"1-console-identity"},{level:3,text:"2. Identity \u2194 Messaging",id:"2-identity-messaging"},{level:2,text:"7. Plano de Rollback Seguro",id:"7-plano-de-rollback-seguro"}]},{slug:"products/messaging",id:"products-messaging",title:"YESODE MESSAGING \u2014 MASTER PLAN",section:"products",order:20,defaultVisibility:"internal",sensitiveOps:!1,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`Vers\xE3o: 1.0 (Consolidado Definitivo)  
Data: 25 de dezembro de 2026  
Respons\xE1veis: Filipe Nogueira \xB7 Davi Ribeiro  
Reposit\xF3rio: YesodeDF/messaging (commit auditado: b43c89e)  
Pe`,tags:[],sourcePath:"docs/products/messaging.md",kind:"markdown",markdown:'# YESODE MESSAGING \u2014 MASTER PLAN\n\n**Vers\xE3o:** 1.0 (Consolidado Definitivo)  \n**Data:** 25 de dezembro de 2026  \n**Respons\xE1veis:** Filipe Nogueira \xB7 Davi Ribeiro  \n**Reposit\xF3rio:** `YesodeDF/messaging` (commit auditado: `b43c89e`)  \n**Perfil Arquitetural:** **Yesode Systems** (Rust 2024 \u2014 baixa lat\xEAncia, efici\xEAncia extrema de mem\xF3ria/CPU, seguran\xE7a de mem\xF3ria sem `unsafe`).\n\n---\n\n## 1. Vis\xE3o de Produto e Posicionamento\n\nO **Yesode Messaging** \xE9 um produto independente do ecossistema Yesode, concebido como uma **plataforma de comunica\xE7\xE3o transacional e e-mail corporativo privado, seguro e administrado pela Yesode**.\n\nEm vez de criar depend\xEAncia permanente de provedores terceiros, a plataforma adota uma arquitetura hexagonal (Ports & Adapters) na qual provedores externos (como a Resend) s\xE3o **adaptadores substitu\xEDveis**, evoluindo em **duas fases claras**:\n\n1. **Fase 1 \u2014 Internal Edition (Imediata \xB7 Custo adicional R$ 0/m\xEAs):** Motor transacional em Rust hospedado na VPS atual (`yesode-identity-01`) atendendo Identity e produtos internos dentro da cota gratuita da Resend (3 dom\xEDnios, 100 e-mails/dia, 3.000/m\xEAs) + recebimento via Cloudflare Email Routing.\n2. **Fase 2 \u2014 Private Mail Platform (Evolu\xE7\xE3o Comercial):** Plataforma completa de e-mail corporativo privado para organiza\xE7\xF5es clientes, com motor SMTP/IMAP/JMAP pr\xF3prio (candidato principal: **Stalwart Community**, licen\xE7a AGPL-3.0, sem fork), **Trusted Sender Network** (e-mail privado por padr\xE3o), webmail premium em React + TypeScript e gest\xE3o multi-organiza\xE7\xE3o pelo Yesode Console.\n\n---\n\n## 2. Arquitetura T\xE9cnica (Yesode Systems \u2014 Rust)\n\n### Princ\xEDpios Obrigat\xF3rios\n- **Screaming Architecture & DDD:** Separa\xE7\xE3o expl\xEDcita por fronteira de dom\xEDnio (`messages`, `templates`, `delivery`, `governance`, `suppressions`, `webhooks`).\n- **Seguran\xE7a de Mem\xF3ria e Rigor Est\xE1tico:** `unsafe_code = "forbid"`, `clippy::unwrap_used = "deny"`, `clippy::expect_used = "deny"` em todo o workspace Cargo.\n- **Criptografia em Repouso:** Payload sens\xEDvel (`recipient_email` e `variables`) cifrado com **AES-256-GCM** usando AAD vinculado (`"{realm_id}:{message_id}"`) antes da persist\xEAncia no PostgreSQL, com reda\xE7\xE3o autom\xE1tica para `[REDACTED_AFTER_COMPLETION]` em estados terminais.\n- **Sem Redis/broker extra:** Fila persistente transacional no pr\xF3prio PostgreSQL com `FOR UPDATE SKIP LOCKED` + recupera\xE7\xE3o de leases expirados (`ADR-001`).\n\n### Estrutura do Workspace (`YesodeDF/messaging`)\n\n| Crate | Papel | Status Atual |\n| :--- | :--- | :--- |\n| `contracts` | DTOs HTTP, schemas OpenAPI (Utoipa) e contratos de requisi\xE7\xE3o/resposta | Ativo |\n| `domain` | Entidades, invariantes, templates (`v1`), estados de entrega e regras de supress\xE3o | Ativo |\n| `application` | Casos de uso (`EnqueueMessageUseCase`, `GetMessageStatusUseCase`, etc.) e traits/ports | Ativo |\n| `infrastructure` | `PgMessagingStore` (SQLx), `Aes256GcmPayloadCipher`, `IdentityJwtVerifier`, `ResendEmailProvider`, `SvixSignatureVerifier` | Ativo |\n| `messaging-api` | API HTTP (Axum + Tower), limite `256 KiB`, timeout `15s`, distroless non-root | Ativo |\n| `messaging-worker` | Worker ass\xEDncrono (Tokio) de processamento da fila e envio HTTPS via Resend | Ativo |\n| `messaging-migrator` | Executor dedicado de migrations SQLx antes do start de API/worker | Ativo |\n| `mailboxes`, `quotas`, `receiving` | Bibliotecas preparat\xF3rias de recebimento/caixas postais (Cloudflare Worker) | Estacionadas (Fase 1.5 / Fase 2) |\n\n---\n\n## 3. Contratos de Seguran\xE7a, Integra\xE7\xE3o e Endpoints\n\n### Endpoints HTTP Expostos (`messaging-api`, bind `127.0.0.1:8090`)\n- `GET /health/live` \u2014 Liveness probe (n\xE3o autenticado).\n- `GET /health/ready` \u2014 Readiness probe com `SELECT 1` no PostgreSQL (n\xE3o autenticado).\n- `GET /openapi.json` \u2014 Especifica\xE7\xE3o OpenAPI (deve permanecer interno, fora do ingress p\xFAblico).\n- `POST /api/v1/messages` \u2014 Enfileira e-mail transacional (`202 Accepted`). Exige Bearer JWT com escopo `messaging.send` e acesso ao `realm_id`.\n- `GET /api/v1/messages/{id}` \u2014 Consulta status da entrega. Exige Bearer JWT com `messaging.send` ou `messages.read`.\n- `POST /api/v1/webhooks/resend` \u2014 Recebe eventos de entrega/bounce/reclama\xE7\xE3o com valida\xE7\xE3o HMAC Svix (`svix-id`, `svix-timestamp`, `svix-signature`) e deduplica\xE7\xE3o em `webhooks.webhook_receipts`.\n\n### Contrato de Autentica\xE7\xE3o com o Yesode Identity\nO Messaging atua exclusivamente como **Resource Server S2S** (n\xE3o possui login OIDC nem callback OIDC):\n- **Algoritmos aceitos:** `ES256` e `RS256` exclusivamente (rejeita `HS256` e `none`).\n- **Tipo de token (`typ`):** `"at+jwt"`, `"JWT"` ou `"application/at+jwt"`.\n- **Claims obrigat\xF3rias:**\n  - `iss`: deve coincidir com `IDENTITY_ISSUER` (`https://identity.yesode.com`).\n  - `aud`: deve coincidir com `IDENTITY_AUDIENCE` (`api://yesode-messaging`).\n  - `sub`: sujeito autenticado.\n  - `realm_id`: **UUID obrigat\xF3rio** (aus\xEAncia retorna `403 Forbidden`).\n  - `scope` / `scp`: `messaging.send` (envio) ou `messages.read` (consulta).\n- **Prote\xE7\xE3o contra realm admin:** Tokens com `realm == "admin"` s\xE3o rejeitados com `403`, exceto quando carregam `delegated_realms` n\xE3o vazio.\n- **Templates `v1` embutidos para o Identity:** `email-confirmation`, `password-recovery`, `admin-invite`, `security-alert`, `passkey-recovery`.\n\n### Endere\xE7os Planejados no Ecossistema\n\n| Endere\xE7o | Finalidade | Fase |\n| :--- | :--- | :-: |\n| `messaging.yesode.com` | API de comunica\xE7\xE3o e webhooks p\xFAblicos (`/api/v1/webhooks/resend`) | Fase 1 |\n| `mail.yesode.com` | Webmail exclusivo da Yesode (React + TypeScript) | Fase 1.5 / 2 |\n| `mx.yesode.com` | Recebimento SMTP direto | Fase 2 |\n| `smtp.yesode.com` | Submiss\xE3o SMTP autenticada | Fase 2 |\n\n---\n\n## 4. Isolamento de Redes, Custos e Controle de Cotas (Fase 1)\n\n### Topologia de Redes Docker (`infrastructure/production/compose.yaml`)\n- `yesode_messaging_internal` (`--internal`): PostgreSQL 17 Alpine + API + Worker + Migrator (sem acesso \xE0 internet).\n- `yesode_messaging_identity`: Comunica\xE7\xE3o S2S restrita entre Identity (`identity-worker` / `identity-gateway`) e `messaging-api`.\n- `yesode_messaging_egress`: Sa\xEDda HTTPS exclusiva do `messaging-worker` para `api.resend.com` (com bloqueio de IMDS `169.254.0.0/16`).\n\n### Governan\xE7a de Cotas Resend Free (Meta: R$ 0/m\xEAs)\n\n| Controle | Limite Definido | Objetivo |\n| :--- | :---: | :--- |\n| Envio di\xE1rio n\xE3o cr\xEDtico | **80 / dia** | Impedir que notifica\xE7\xF5es comuns esgotem a cota |\n| Reserva di\xE1ria obrigat\xF3ria para Identity | **20 / dia** | Garantir e-mails cr\xEDticos (MFA, recupera\xE7\xE3o, convites) |\n| Alerta preventivo mensal | **2.400 / m\xEAs** | Aviso antecipado antes do teto gratuito (80%) |\n| Teto mensal r\xEDgido | **3.000 / m\xEAs** | Respeitar plano gratuito da Resend |\n| Upgrade autom\xE1tico de plano | **Desabilitado** | Custo adicional zero garantido |\n\n---\n\n## 5. Estado Atual Auditado e Bloqueadores P0 para Produ\xE7\xE3o\n\n### O que j\xE1 est\xE1 s\xF3lido no reposit\xF3rio (`b43c89e`)\n- Imagens multi-stage distroless non-root (`UID 65532`), `read_only: true`, `cap_drop: [ALL]`, `pids_limit: 128`, limites estritos de CPU/RAM (`0.50/256m` API, `0.25/192m` worker).\n- Pipeline de release manual ARM64 (`manual-arm64-release.sh`) com SBOM CycloneDX, gate Trivy (`HIGH/CRITICAL`) e assinatura Cosign, al\xE9m de `verify-release.sh`, `deploy.sh` e `backup.sh` (Restic).\n- Criptografia AES-256-GCM com AAD, reda\xE7\xE3o p\xF3s-entrega e verifica\xE7\xE3o Svix implementadas.\n\n### Bloqueadores P0 Identificados na Auditoria Real\n\n1. **Roles SQL e segredos incompletos:** `provision-infra.sh` gera apenas 2 dos 8 segredos exigidos pelo `compose.yaml`/`deploy.sh` e **n\xE3o existe script SQL criando as roles `api`, `worker` e `migrator`**. Al\xE9m disso, `0001_initial_schema.sql` usa `ENABLE ROW LEVEL SECURITY` sem `FORCE ROW LEVEL SECURITY` (risco de bypass se rodar como owner).\n2. **Alinhamento S2S com o Identity:** `Identity.Worker` precisa emitir/obter JWT assinado com `aud=api://yesode-messaging` e `realm_id` (UUID); `messaging-api` precisa documentar e configurar `IDENTITY_JWKS_URL` apontando para o endpoint interno do Identity caso n\xE3o tenha sa\xEDda direta \xE0 internet.\n3. **Aus\xEAncia de `SIGTERM` graceful shutdown:** `messaging-api` e `messaging-worker` escutam apenas `ctrl_c()` (`SIGINT`), causando `SIGKILL` em deploys Docker.\n4. **Ingress p\xFAblico de webhooks:** Falta configura\xE7\xE3o de Cloudflare Tunnel / reverse proxy expondo **exclusivamente** `POST /api/v1/webhooks/resend` (mantendo `/openapi.json` e `/health/*` privados).\n5. **Bug no script de restaura\xE7\xE3o (`restore.sh`):** Invoca `docker compose up -d` sem `--env-file /opt/yesode/releases/messaging/release.env`, deixando os digests das imagens vazios.\n6. **Lacunas de hardening (P1 imediato):**\n   - Rota\xE7\xE3o de chave de criptografia (`add_legacy_key`) implementada na biblioteca mas n\xE3o conectada nos bin\xE1rios.\n   - Corridas de concorr\xEAncia em idempot\xEAncia (`500` em vez de replay `202`/`409`) e cota global sob `READ COMMITTED`.\n   - `GetMessageStatusUseCase` ignora `delegated_realms`.\n   - `correlate_provider_event` grava eventos de sucesso (`email.sent`/`email.delivered`) na coluna `last_error_code`.\n   - Zero testes automatizados contra PostgreSQL real / `IdentityJwtVerifier` real (CI dispara apenas manualmente via `workflow_dispatch`).\n\n---\n\n## 6. Vis\xE3o da Fase 2 \u2014 Private Mail Platform & Trusted Sender Network\n\nAp\xF3s estabilizar a Fase 1 em produ\xE7\xE3o, o Messaging evolui para e-mail corporativo privado multi-organiza\xE7\xE3o (`yesode.com`, `somosmoven.org`, dom\xEDnios de clientes):\n\n### Diferencial Competitivo: Trusted Sender Network\nCinco modos configur\xE1veis por caixa postal (padr\xE3o: **Private**), sempre combinados com valida\xE7\xE3o criptogr\xE1fica real de **SPF, DKIM e DMARC**:\n- **Private (padr\xE3o):** Recebe apenas de remetentes previamente autorizados.\n- **Organization:** Membros da mesma organiza\xE7\xE3o + remetentes externos autorizados.\n- **Partner:** Organiza\xE7\xF5es e dom\xEDnios parceiros autorizados.\n- **Controlled:** Remetentes desconhecidos v\xE3o para quarentena aguardando aprova\xE7\xE3o.\n- **Public:** Recebe e-mails externos normalmente com prote\xE7\xE3o antispam.\n\n### Restri\xE7\xE3o Cr\xEDtica de Infraestrutura (Oracle Cloud)\nA Oracle Cloud bloqueia por padr\xE3o a **porta 25 de sa\xEDda (SMTP)** em tenancies criadas ap\xF3s junho/2021. A transi\xE7\xE3o para servidor SMTP pr\xF3prio (Stalwart Community em infraestrutura dedicada) s\xF3 ocorrer\xE1 ap\xF3s:\n1. Aprova\xE7\xE3o de exce\xE7\xE3o de porta 25 ou ado\xE7\xE3o de VPS/relay dedicado com rDNS limpo;\n2. Comprova\xE7\xE3o de reputa\xE7\xE3o de IP e entregabilidade real em Gmail e Outlook;\n3. Implementa\xE7\xE3o de rotas administrativas + CORS/BFF para gest\xE3o de dom\xEDnios, caixas, aliases, cotas e auditoria pelo **Yesode Console**.',searchText:'yesode messaging \u2014 master plan\nvers\xE3o: 1.0 (consolidado definitivo)  \ndata: 25 de dezembro de 2026  \nrespons\xE1veis: filipe nogueira \xB7 davi ribeiro  \nreposit\xF3rio: yesodedf/messaging (commit auditado: b43c89e)  \npe\n# yesode messaging \u2014 master plan\n\n**vers\xE3o:** 1.0 (consolidado definitivo)  \n**data:** 25 de dezembro de 2026  \n**respons\xE1veis:** filipe nogueira \xB7 davi ribeiro  \n**reposit\xF3rio:** `yesodedf/messaging` (commit auditado: `b43c89e`)  \n**perfil arquitetural:** **yesode systems** (rust 2024 \u2014 baixa lat\xEAncia, efici\xEAncia extrema de mem\xF3ria/cpu, seguran\xE7a de mem\xF3ria sem `unsafe`).\n\n---\n\n## 1. vis\xE3o de produto e posicionamento\n\no **yesode messaging** \xE9 um produto independente do ecossistema yesode, concebido como uma **plataforma de comunica\xE7\xE3o transacional e e-mail corporativo privado, seguro e administrado pela yesode**.\n\nem vez de criar depend\xEAncia permanente de provedores terceiros, a plataforma adota uma arquitetura hexagonal (ports & adapters) na qual provedores externos (como a resend) s\xE3o **adaptadores substitu\xEDveis**, evoluindo em **duas fases claras**:\n\n1. **fase 1 \u2014 internal edition (imediata \xB7 custo adicional r$ 0/m\xEAs):** motor transacional em rust hospedado na vps atual (`yesode-identity-01`) atendendo identity e produtos internos dentro da cota gratuita da resend (3 dom\xEDnios, 100 e-mails/dia, 3.000/m\xEAs) + recebimento via cloudflare email routing.\n2. **fase 2 \u2014 private mail platform (evolu\xE7\xE3o comercial):** plataforma completa de e-mail corporativo privado para organiza\xE7\xF5es clientes, com motor smtp/imap/jmap pr\xF3prio (candidato principal: **stalwart community**, licen\xE7a agpl-3.0, sem fork), **trusted sender network** (e-mail privado por padr\xE3o), webmail premium em react + typescript e gest\xE3o multi-organiza\xE7\xE3o pelo yesode console.\n\n---\n\n## 2. arquitetura t\xE9cnica (yesode systems \u2014 rust)\n\n### princ\xEDpios obrigat\xF3rios\n- **screaming architecture & ddd:** separa\xE7\xE3o expl\xEDcita por fronteira de dom\xEDnio (`messages`, `templates`, `delivery`, `governance`, `suppressions`, `webhooks`).\n- **seguran\xE7a de mem\xF3ria e rigor est\xE1tico:** `unsafe_code = "forbid"`, `clippy::unwrap_used = "deny"`, `clippy::expect_used = "deny"` em todo o workspace cargo.\n- **criptografia em repouso:** payload sens\xEDvel (`recipient_email` e `variables`) cifrado com **aes-256-gcm** usando aad vinculado (`"{realm_id}:{message_id}"`) antes da persist\xEAncia no postgresql, com reda\xE7\xE3o autom\xE1tica para `[redacted_after_completion]` em estados terminais.\n- **sem redis/broker extra:** fila persistente transacional no pr\xF3prio postgresql com `for update skip locked` + recupera\xE7\xE3o de leases expirados (`adr-001`).\n\n### estrutura do workspace (`yesodedf/messaging`)\n\n| crate | papel | status atual |\n| :--- | :--- | :--- |\n| `contracts` | dtos http, schemas openapi (utoipa) e contratos de requisi\xE7\xE3o/resposta | ativo |\n| `domain` | entidades, invariantes, templates (`v1`), estados de entrega e regras de supress\xE3o | ativo |\n| `application` | casos de uso (`enqueuemessageusecase`, `getmessagestatususecase`, etc.) e traits/ports | ativo |\n| `infrastructure` | `pgmessagingstore` (sqlx), `aes256gcmpayloadcipher`, `identityjwtverifier`, `resendemailprovider`, `svixsignatureverifier` | ativo |\n| `messaging-api` | api http (axum + tower), limite `256 kib`, timeout `15s`, distroless non-root | ativo |\n| `messaging-worker` | worker ass\xEDncrono (tokio) de processamento da fila e envio https via resend | ativo |\n| `messaging-migrator` | executor dedicado de migrations sqlx antes do start de api/worker | ativo |\n| `mailboxes`, `quotas`, `receiving` | bibliotecas preparat\xF3rias de recebimento/caixas postais (cloudflare worker) | estacionadas (fase 1.5 / fase 2) |\n\n---\n\n## 3. contratos de seguran\xE7a, integra\xE7\xE3o e endpoints\n\n### endpoints http expostos (`messaging-api`, bind `127.0.0.1:8090`)\n- `get /health/live` \u2014 liveness probe (n\xE3o autenticado).\n- `get /health/ready` \u2014 readiness probe com `select 1` no postgresql (n\xE3o autenticado).\n- `get /openapi.json` \u2014 especifica\xE7\xE3o openapi (deve permanecer interno, fora do ingress p\xFAblico).\n- `post /api/v1/messages` \u2014 enfileira e-mail transacional (`202 accepted`). exige bearer jwt com escopo `messaging.send` e acesso ao `realm_id`.\n- `get /api/v1/messages/{id}` \u2014 consulta status da entrega. exige bearer jwt com `messaging.send` ou `messages.read`.\n- `post /api/v1/webhooks/resend` \u2014 recebe eventos de entrega/bounce/reclama\xE7\xE3o com valida\xE7\xE3o hmac svix (`svix-id`, `svix-timestamp`, `svix-signature`) e deduplica\xE7\xE3o em `webhooks.webhook_receipts`.\n\n### contrato de autentica\xE7\xE3o com o yesode identity\no messaging atua exclusivamente como **resource server s2s** (n\xE3o possui login oidc nem callback oidc):\n- **algoritmos aceitos:** `es256` e `rs256` exclusivamente (rejeita `hs256` e `none`).\n- **tipo de token (`typ`):** `"at+jwt"`, `"jwt"` ou `"application/at+jwt"`.\n- **claims obrigat\xF3rias:**\n  - `iss`: deve coincidir com `identity_issuer` (`https://identity.yesode.com`).\n  - `aud`: deve coincidir com `identity_audience` (`api://yesode-messaging`).\n  - `sub`: sujeito autenticado.\n  - `realm_id`: **uuid obrigat\xF3rio** (aus\xEAncia retorna `403 forbidden`).\n  - `scope` / `scp`: `messaging.send` (envio) ou `messages.read` (consulta).\n- **prote\xE7\xE3o contra realm admin:** tokens com `realm == "admin"` s\xE3o rejeitados com `403`, exceto quando carregam `delegated_realms` n\xE3o vazio.\n- **templates `v1` embutidos para o identity:** `email-confirmation`, `password-recovery`, `admin-invite`, `security-alert`, `passkey-recovery`.\n\n### endere\xE7os planejados no ecossistema\n\n| endere\xE7o | finalidade | fase |\n| :--- | :--- | :-: |\n| `messaging.yesode.com` | api de comunica\xE7\xE3o e webhooks p\xFAblicos (`/api/v1/webhooks/resend`) | fase 1 |\n| `mail.yesode.com` | webmail exclusivo da yesode (react + typescript) | fase 1.5 / 2 |\n| `mx.yesode.com` | recebimento smtp direto | fase 2 |\n| `smtp.yesode.com` | submiss\xE3o smtp autenticada | fase 2 |\n\n---\n\n## 4. isolamento de redes, custos e controle de cotas (fase 1)\n\n### topologia de redes docker (`infrastructure/production/compose.yaml`)\n- `yesode_messaging_internal` (`--internal`): postgresql 17 alpine + api + worker + migrator (sem acesso \xE0 internet).\n- `yesode_messaging_identity`: comunica\xE7\xE3o s2s restrita entre identity (`identity-worker` / `identity-gateway`) e `messaging-api`.\n- `yesode_messaging_egress`: sa\xEDda https exclusiva do `messaging-worker` para `api.resend.com` (com bloqueio de imds `169.254.0.0/16`).\n\n### governan\xE7a de cotas resend free (meta: r$ 0/m\xEAs)\n\n| controle | limite definido | objetivo |\n| :--- | :---: | :--- |\n| envio di\xE1rio n\xE3o cr\xEDtico | **80 / dia** | impedir que notifica\xE7\xF5es comuns esgotem a cota |\n| reserva di\xE1ria obrigat\xF3ria para identity | **20 / dia** | garantir e-mails cr\xEDticos (mfa, recupera\xE7\xE3o, convites) |\n| alerta preventivo mensal | **2.400 / m\xEAs** | aviso antecipado antes do teto gratuito (80%) |\n| teto mensal r\xEDgido | **3.000 / m\xEAs** | respeitar plano gratuito da resend |\n| upgrade autom\xE1tico de plano | **desabilitado** | custo adicional zero garantido |\n\n---\n\n## 5. estado atual auditado e bloqueadores p0 para produ\xE7\xE3o\n\n### o que j\xE1 est\xE1 s\xF3lido no reposit\xF3rio (`b43c89e`)\n- imagens multi-stage distroless non-root (`uid 65532`), `read_only: true`, `cap_drop: [all]`, `pids_limit: 128`, limites estritos de cpu/ram (`0.50/256m` api, `0.25/192m` worker).\n- pipeline de release manual arm64 (`manual-arm64-release.sh`) com sbom cyclonedx, gate trivy (`high/critical`) e assinatura cosign, al\xE9m de `verify-release.sh`, `deploy.sh` e `backup.sh` (restic).\n- criptografia aes-256-gcm com aad, reda\xE7\xE3o p\xF3s-entrega e verifica\xE7\xE3o svix implementadas.\n\n### bloqueadores p0 identificados na auditoria real\n\n1. **roles sql e segredos incompletos:** `provision-infra.sh` gera apenas 2 dos 8 segredos exigidos pelo `compose.yaml`/`deploy.sh` e **n\xE3o existe script sql criando as roles `api`, `worker` e `migrator`**. al\xE9m disso, `0001_initial_schema.sql` usa `enable row level security` sem `force row level security` (risco de bypass se rodar como owner).\n2. **alinhamento s2s com o identity:** `identity.worker` precisa emitir/obter jwt assinado com `aud=api://yesode-messaging` e `realm_id` (uuid); `messaging-api` precisa documentar e configurar `identity_jwks_url` apontando para o endpoint interno do identity caso n\xE3o tenha sa\xEDda direta \xE0 internet.\n3. **aus\xEAncia de `sigterm` graceful shutdown:** `messaging-api` e `messaging-worker` escutam apenas `ctrl_c()` (`sigint`), causando `sigkill` em deploys docker.\n4. **ingress p\xFAblico de webhooks:** falta configura\xE7\xE3o de cloudflare tunnel / reverse proxy expondo **exclusivamente** `post /api/v1/webhooks/resend` (mantendo `/openapi.json` e `/health/*` privados).\n5. **bug no script de restaura\xE7\xE3o (`restore.sh`):** invoca `docker compose up -d` sem `--env-file /opt/yesode/releases/messaging/release.env`, deixando os digests das imagens vazios.\n6. **lacunas de hardening (p1 imediato):**\n   - rota\xE7\xE3o de chave de criptografia (`add_legacy_key`) implementada na biblioteca mas n\xE3o conectada nos bin\xE1rios.\n   - corridas de concorr\xEAncia em idempot\xEAncia (`500` em vez de replay `202`/`409`) e cota global sob `read committed`.\n   - `getmessagestatususecase` ignora `delegated_realms`.\n   - `correlate_provider_event` grava eventos de sucesso (`email.sent`/`email.delivered`) na coluna `last_error_code`.\n   - zero testes automatizados contra postgresql real / `identityjwtverifier` real (ci dispara apenas manualmente via `workflow_dispatch`).\n\n---\n\n## 6. vis\xE3o da fase 2 \u2014 private mail platform & trusted sender network\n\nap\xF3s estabilizar a fase 1 em produ\xE7\xE3o, o messaging evolui para e-mail corporativo privado multi-organiza\xE7\xE3o (`yesode.com`, `somosmoven.org`, dom\xEDnios de clientes):\n\n### diferencial competitivo: trusted sender network\ncinco modos configur\xE1veis por caixa postal (padr\xE3o: **private**), sempre combinados com valida\xE7\xE3o criptogr\xE1fica real de **spf, dkim e dmarc**:\n- **private (padr\xE3o):** recebe apenas de remetentes previamente autorizados.\n- **organization:** membros da mesma organiza\xE7\xE3o + remetentes externos autorizados.\n- **partner:** organiza\xE7\xF5es e dom\xEDnios parceiros autorizados.\n- **controlled:** remetentes desconhecidos v\xE3o para quarentena aguardando aprova\xE7\xE3o.\n- **public:** recebe e-mails externos normalmente com prote\xE7\xE3o antispam.\n\n### restri\xE7\xE3o cr\xEDtica de infraestrutura (oracle cloud)\na oracle cloud bloqueia por padr\xE3o a **porta 25 de sa\xEDda (smtp)** em tenancies criadas ap\xF3s junho/2021. a transi\xE7\xE3o para servidor smtp pr\xF3prio (stalwart community em infraestrutura dedicada) s\xF3 ocorrer\xE1 ap\xF3s:\n1. aprova\xE7\xE3o de exce\xE7\xE3o de porta 25 ou ado\xE7\xE3o de vps/relay dedicado com rdns limpo;\n2. comprova\xE7\xE3o de reputa\xE7\xE3o de ip e entregabilidade real em gmail e outlook;\n3. implementa\xE7\xE3o de rotas administrativas + cors/bff para gest\xE3o de dom\xEDnios, caixas, aliases, cotas e auditoria pelo **yesode console**.\n',headings:[{level:2,text:"1. Vis\xE3o de Produto e Posicionamento",id:"1-visao-de-produto-e-posicionamento"},{level:2,text:"2. Arquitetura T\xE9cnica (Yesode Systems \u2014 Rust)",id:"2-arquitetura-tecnica-yesode-systems-rust"},{level:3,text:"Princ\xEDpios Obrigat\xF3rios",id:"principios-obrigatorios"},{level:3,text:"Estrutura do Workspace (YesodeDF/messaging)",id:"estrutura-do-workspace-yesodedf-messaging"},{level:2,text:"3. Contratos de Seguran\xE7a, Integra\xE7\xE3o e Endpoints",id:"3-contratos-de-seguranca-integracao-e-endpoints"},{level:3,text:"Endpoints HTTP Expostos (messaging-api, bind 127.0.0.1:8090)",id:"endpoints-http-expostos-messaging-api-bind-127-0-0-1-8090"},{level:3,text:"Contrato de Autentica\xE7\xE3o com o Yesode Identity",id:"contrato-de-autenticacao-com-o-yesode-identity"},{level:3,text:"Endere\xE7os Planejados no Ecossistema",id:"enderecos-planejados-no-ecossistema"},{level:2,text:"4. Isolamento de Redes, Custos e Controle de Cotas (Fase 1)",id:"4-isolamento-de-redes-custos-e-controle-de-cotas-fase-1"},{level:3,text:"Topologia de Redes Docker (infrastructure/production/compose.yaml)",id:"topologia-de-redes-docker-infrastructure-production-compose-yaml"},{level:3,text:"Governan\xE7a de Cotas Resend Free (Meta: R$ 0/m\xEAs)",id:"governanca-de-cotas-resend-free-meta-r-0-mes"},{level:2,text:"5. Estado Atual Auditado e Bloqueadores P0 para Produ\xE7\xE3o",id:"5-estado-atual-auditado-e-bloqueadores-p0-para-producao"},{level:3,text:"O que j\xE1 est\xE1 s\xF3lido no reposit\xF3rio (b43c89e)",id:"o-que-ja-esta-solido-no-repositorio-b43c89e"},{level:3,text:"Bloqueadores P0 Identificados na Auditoria Real",id:"bloqueadores-p0-identificados-na-auditoria-real"},{level:2,text:"6. Vis\xE3o da Fase 2 \u2014 Private Mail Platform & Trusted Sender Network",id:"6-visao-da-fase-2-private-mail-platform-trusted-sender-network"},{level:3,text:"Diferencial Competitivo: Trusted Sender Network",id:"diferencial-competitivo-trusted-sender-network"},{level:3,text:"Restri\xE7\xE3o Cr\xEDtica de Infraestrutura (Oracle Cloud)",id:"restricao-critica-de-infraestrutura-oracle-cloud"}]},{slug:"infrastructure/CHANGELOG",id:"infrastructure-CHANGELOG",title:"Changelog \u2014 Documenta\xE7\xE3o Interna Yesode",section:"infrastructure",order:95,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`Todas as altera\xE7\xF5es relevantes em docs/yesode/ s\xE3o registradas neste arquivo.




- Estrutura inicial completa em docs/yesode/ conforme o [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PL`,tags:[],sourcePath:"docs/yesode/CHANGELOG.md",kind:"markdown",markdown:"# Changelog \u2014 Documenta\xE7\xE3o Interna Yesode\n\nTodas as altera\xE7\xF5es relevantes em `docs/yesode/` s\xE3o registradas neste arquivo.\n\n## [0.1.0] - 2026-12-27\n\n### Adicionado\n- Estrutura inicial completa em `docs/yesode/` conforme o [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md) (v1.2):\n  - `README.md` e `IMPLEMENTATION-PLAN.md`.\n  - `infrastructure/`: `overview.md`, `production-oci.md`, `release-agent-oci.md`, `local-ci-hyperv.md`, `network.md`.\n  - `operations/`: `access-management.md`, `health-checks.md`, `release-process.md`, `backup-restore.md`, `incident-response.md`.\n  - `templates/`: `ssh-config.example`, `runbook-template.md`, `access-validation.md`.\n- Todos os runbooks marcados como `Draft` at\xE9 valida\xE7\xE3o pr\xE1tica em sess\xE3o autenticada pelos respons\xE1veis (Filipe e Davi).",searchText:"changelog \u2014 documenta\xE7\xE3o interna yesode\ntodas as altera\xE7\xF5es relevantes em docs/yesode/ s\xE3o registradas neste arquivo.\n\n\n\n\n- estrutura inicial completa em docs/yesode/ conforme o [implementation-plan.md](implementation-pl\n# changelog \u2014 documenta\xE7\xE3o interna yesode\n\ntodas as altera\xE7\xF5es relevantes em `docs/yesode/` s\xE3o registradas neste arquivo.\n\n## [0.1.0] - 2026-12-27\n\n### adicionado\n- estrutura inicial completa em `docs/yesode/` conforme o [implementation-plan.md](implementation-plan.md) (v1.2):\n  - `readme.md` e `implementation-plan.md`.\n  - `infrastructure/`: `overview.md`, `production-oci.md`, `release-agent-oci.md`, `local-ci-hyperv.md`, `network.md`.\n  - `operations/`: `access-management.md`, `health-checks.md`, `release-process.md`, `backup-restore.md`, `incident-response.md`.\n  - `templates/`: `ssh-config.example`, `runbook-template.md`, `access-validation.md`.\n- todos os runbooks marcados como `draft` at\xE9 valida\xE7\xE3o pr\xE1tica em sess\xE3o autenticada pelos respons\xE1veis (filipe e davi).\n",headings:[{level:2,text:"[0.1.0] - 2026-12-27",id:"0-1-0-2026-12-27"},{level:3,text:"Adicionado",id:"adicionado"}]},{slug:"infrastructure/IMPLEMENTATION-PLAN",id:"infrastructure-IMPLEMENTATION-PLAN",title:"Yesode \u2014 Plano de implementa\xE7\xE3o da documenta\xE7\xE3o interna",section:"infrastructure",order:90,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`Vers\xE3o: 1.2 \u2014 acesso completo e cria\xE7\xE3o da VM local  
Data: 26/12/2026  
Classifica\xE7\xE3o: Internal / Restricted \u2014 engenharia e opera\xE7\xF5es  
Escopo: docs/yesode/  
Respons\xE1veis propost`,tags:[],sourcePath:"docs/yesode/IMPLEMENTATION-PLAN.md",kind:"markdown",markdown:`# Yesode \u2014 Plano de implementa\xE7\xE3o da documenta\xE7\xE3o interna

**Vers\xE3o:** 1.2 \u2014 acesso completo e cria\xE7\xE3o da VM local  
**Data:** 26/12/2026  
**Classifica\xE7\xE3o:** Internal / Restricted \u2014 engenharia e opera\xE7\xF5es  
**Escopo:** \`docs/yesode/\`  
**Respons\xE1veis propostos:** Filipe (engenharia/infraestrutura), Davi (revis\xE3o e continuidade)  
**Estado:** proposta t\xE9cnica; comandos de acesso recuperados do hist\xF3rico, sem nova conex\xE3o aos hosts nesta revis\xE3o.

## 1. Objetivo

Criar uma fonte oficial e versionada para operar a infraestrutura da Yesode sem depender do hist\xF3rico de conversas do ChatGPT, de configura\xE7\xF5es que s\xF3 existem no desktop de um fundador ou de instru\xE7\xF5es dispersas em reposit\xF3rios.

Na primeira entrega, um administrador autorizado deve conseguir:

- Configurar o SSH em um computador novo e acessar a VPS principal com Cloudflare Access, MFA e chave pessoal.
- Conectar-se \xE0 VPS dedicada do Release Agent pelo OCI Bastion.
- Encontrar o IP atual da VM local de build/conting\xEAncia e conectar-se por SSH ou pelo console Hyper-V.
- Identificar o ambiente correto antes de executar comandos.
- Consultar a sa\xFAde dos hosts e dos runners sem modificar produ\xE7\xE3o.
- Resolver falhas comuns e acionar o outro administrador em caso de perda de acesso.

A documenta\xE7\xE3o n\xE3o deve conter chaves privadas, senhas, tokens, cookies de Access, valores de secrets ou dumps de configura\xE7\xE3o sens\xEDveis. O hist\xF3rico bruto \`yesode.md\` \xE9 fonte de pesquisa privada, n\xE3o material a ser publicado no reposit\xF3rio.

## 2. Invent\xE1rio operacional inicial

Dados observados no hist\xF3rico at\xE9 24/12/2026. Confirmar novamente antes de marcar uma p\xE1gina como validada.

| Atributo | Produ\xE7\xE3o OCI | Release Agent OCI | Build/CI local |
|---|---|---|---|
| Nome | \`yesode-identity-01\` | \`yesode-release-agent-01\` | \`yesode-ci-local-01\` |
| Plataforma | Oracle Cloud | Oracle Cloud | Hyper-V no desktop Windows de Filipe |
| Sistema observado | Ubuntu 24.04.5 LTS | Ubuntu 22.04.5 LTS Minimal | Ubuntu 24.04.5 LTS |
| Arquitetura | aarch64 / linux/arm64 | x86_64 / linux/amd64 | x86_64 / linux/amd64 |
| Administra\xE7\xE3o | Cloudflare Access + Tunnel + SSH | OCI Bastion, SSH port forwarding | SSH LAN / VMConnect |
| Endere\xE7o | \`ssh-identity.yesode.com\` | IPv4 privado hist\xF3rico: \`10.20.1.85\` | DHCP; \xFAltimo IPv4: \`192.168.15.19\` |
| Alias SSH | \`yesode-prod\` | \`yesode-release\` (proposto; exige t\xFAnel ativo) | \`yesode-ci\` (proposto) |
| Operador | \`filipe\`; Davi a validar | \`ubuntu\` (validado historicamente) | \`filipe\` |
| Servi\xE7o | Identity e servi\xE7os de produ\xE7\xE3o aprovados | \`yesode-release-agent\` | \`yesode-runner\` |
| Fun\xE7\xE3o | Runtime e deploy de servi\xE7os | Orquestra\xE7\xE3o e valida\xE7\xE3o de releases; CI/CD centralizado futuro | Build, testes, desenvolvimento e conting\xEAncia |
| \xDAltima evid\xEAncia relevante | Login 24/12, 02:34 UTC | Login e doctor OK, 22/12 | Login 24/12, 02:47 UTC |

**S\xE3o tr\xEAs m\xE1quinas distintas.** A VM local n\xE3o hospeda a inst\xE2ncia oficial do Release Agent. Foi criada como alternativa para executar builds e jobs quando os minutos do GitHub Actions ficaram indispon\xEDveis. A segunda VPS OCI foi criada para o Release Agent e deve permanecer dedicada \xE0 cadeia de release.

### 2.1. Topologia atual e objetivo

\`\`\`mermaid
flowchart LR
    A["Administrador"]
    CF["Cloudflare Access + Tunnel"]
    B["OCI Bastion"]
    P["OCI: yesode-identity-01"]
    R["OCI: yesode-release-agent-01"]
    W["Desktop / Hyper-V"]
    V["yesode-ci-local-01"]
    GH["GitHub"]
    O["OCI Object Storage / GHCR"]
    A -->|"ssh yesode-prod"| CF --> P
    A -->|"Sess\xE3o SSH tempor\xE1ria"| B --> R
    W -->|"VMConnect / SSH LAN"| V
    GH -->|"CI e manifests existentes"| O
    V -.->|"Build local / conting\xEAncia"| O
    O -->|"Artefatos candidatos"| R
    GH -.->|"Meta: merge dispara fluxo diretamente"| R
    R -.->|"Promo\xE7\xE3o verificada e aprovada"| P
\`\`\`

A meta \xE9 centralizar o CI/CD no Release Agent, detectar altera\xE7\xF5es do GitHub diretamente e eliminar a depend\xEAncia obrigat\xF3ria do desktop e dos minutos de runners hospedados. No modelo vigente no hist\xF3rico, o agente valida candidatos produzidos pelo CI, incluindo transporte OCI e verifica\xE7\xF5es independentes. Evoluir para builds completos e deploy a partir do merge \xE9 trabalho futuro, n\xE3o capacidade j\xE1 homologada.

**Decis\xE3o de calend\xE1rio:** preservar a VPS dedicada at\xE9 janeiro de 2027; continuar desenvolvimento e valida\xE7\xE3o local at\xE9 l\xE1. A promo\xE7\xE3o automatizada depende dos controles de seguran\xE7a, testes e capacidade.

## 3. Estrutura proposta

Manter os nomes de arquivos, caminhos, identificadores e exemplos t\xE9cnicos em ingl\xEAs. Texto operacional em portugu\xEAs, direto e sequencial. Usar os ADRs e runbooks existentes por refer\xEAncia, sem duplicar regras de cada produto.

\`\`\`text
docs/
\u251C\u2500\u2500 adr/                              # preservar ADRs existentes
\u251C\u2500\u2500 runbooks/                         # preservar runbooks de produto
\u2514\u2500\u2500 yesode/
    \u251C\u2500\u2500 README.md                     # \xEDndice e acesso r\xE1pido
    \u251C\u2500\u2500 IMPLEMENTATION-PLAN.md        # este plano
    \u251C\u2500\u2500 infrastructure/
    \u2502   \u251C\u2500\u2500 overview.md               # invent\xE1rio e topologia
    \u2502   \u251C\u2500\u2500 production-oci.md          # VPS principal e SSH
    \u2502   \u251C\u2500\u2500 release-agent-oci.md       # VPS dedicada, Bastion e servi\xE7o
    \u2502   \u251C\u2500\u2500 local-ci-hyperv.md         # VM local, SSH e VMConnect
    \u2502   \u2514\u2500\u2500 network.md                # DNS, Access, switches e limites de exposi\xE7\xE3o
    \u251C\u2500\u2500 operations/
    \u2502   \u251C\u2500\u2500 access-management.md       # onboarding, revoga\xE7\xE3o, fingerprints
    \u2502   \u251C\u2500\u2500 health-checks.md            # diagn\xF3stico somente leitura
    \u2502   \u251C\u2500\u2500 release-process.md          # build, verifica\xE7\xE3o, aprova\xE7\xE3o e rollback
    \u2502   \u251C\u2500\u2500 backup-restore.md            # refer\xEAncia a scripts + testes de restaura\xE7\xE3o
    \u2502   \u2514\u2500\u2500 incident-response.md        # perda de acesso e escalonamento
    \u251C\u2500\u2500 templates/
    \u2502   \u251C\u2500\u2500 ssh-config.example         # sem material criptogr\xE1fico
    \u2502   \u251C\u2500\u2500 runbook-template.md
    \u2502   \u2514\u2500\u2500 access-validation.md
    \u2514\u2500\u2500 CHANGELOG.md
\`\`\`

Destino recomendado: reposit\xF3rio privado escolhido como fonte oficial da infraestrutura compartilhada. Se a primeira entrega ficar no reposit\xF3rio Identity, manter esta \xE1rvore independente do dom\xEDnio Identity e referenciar o reposit\xF3rio Release Agent. N\xE3o criar c\xF3pias divergentes em cada produto. O arquivo atual \xE9 um plano de implementa\xE7\xE3o, n\xE3o a \xE1rvore completa j\xE1 aplicada.

## 4. Runbook inicial \u2014 VPS principal (OCI)

Destino futuro: \`infrastructure/production-oci.md\`.

### 4.1. Acesso r\xE1pido a partir de uma esta\xE7\xE3o j\xE1 configurada

**Windows PowerShell, Linux ou macOS:**

\`\`\`bash
ssh yesode-prod
\`\`\`

Quando necess\xE1rio, concluir a autentica\xE7\xE3o e MFA no navegador aberto pelo Cloudflare Access. Em seguida, desbloquear a chave SSH local com sua passphrase.

**Dentro da VPS:**

\`\`\`bash
hostname
whoami
uname -m
\`\`\`

Esperado:

\`\`\`text
yesode-identity-01
filipe
aarch64
\`\`\`

Para Davi, o nome de usu\xE1rio ser\xE1 \`davi\`, quando sua chave e sua pol\xEDtica de acesso estiverem validadas.

**PARE** se o hostname ou a arquitetura divergirem. N\xE3o execute deploy, migra\xE7\xE3o, limpeza de disco ou comandos administrativos antes de identificar o ambiente.

### 4.2. Configurar um Windows novo

1. Abrir PowerShell.
2. Verificar os clientes instalados:

\`\`\`powershell
Get-Command ssh -ErrorAction SilentlyContinue
Get-Command cloudflared -ErrorAction SilentlyContinue
\`\`\`

3. Se o OpenSSH Client estiver ausente, instalar pelo recurso opcional do Windows (PowerShell elevado):

\`\`\`powershell
Add-WindowsCapability -Online -Name OpenSSH.Client~~~~0.0.1.0
\`\`\`

4. Se o \`cloudflared\` estiver ausente:

\`\`\`powershell
winget install --id Cloudflare.cloudflared -e
\`\`\`

Reabrir o PowerShell e validar \`ssh -V\` e \`cloudflared --version\`.

5. Criar a pasta SSH, se necess\xE1rio, e listar apenas os nomes das chaves:

\`\`\`powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\\.ssh" | Out-Null
Get-ChildItem "$env:USERPROFILE\\.ssh" -Force |
  Select-Object Name, Length, LastWriteTime
\`\`\`

6. No desktop original, a chave validada era \`~/.ssh/yesode-identity\`. Se existir e corresponder \xE0 chave j\xE1 autorizada, pode ser usada nesse dispositivo. **Em computador novo, preferir uma nova chave individual**, sem sobrescrever chaves existentes.

\`\`\`powershell
ssh-keygen -t ed25519 -C "filipe-yesode-notebook" -f "$env:USERPROFILE\\.ssh\\yesode-identity-notebook"
ssh-keygen -lf "$env:USERPROFILE\\.ssh\\yesode-identity-notebook.pub"
\`\`\`

Definir passphrase exclusiva. Compartilhar somente o arquivo \`.pub\` pelo canal interno autenticado e confirmar a fingerprint com o administrador que far\xE1 o cadastro. Nunca copiar a chave privada do outro fundador ou expor sua passphrase.

7. Editar o arquivo \`config\` sem extens\xE3o, preservando os demais hosts:

\`\`\`powershell
notepad "$env:USERPROFILE\\.ssh\\config"
\`\`\`

Configura\xE7\xE3o original recuperada do hist\xF3rico:

\`\`\`ssh-config
Host yesode-prod
    HostName ssh-identity.yesode.com
    User filipe
    IdentityFile ~/.ssh/yesode-identity
    IdentitiesOnly yes
    ProxyCommand cloudflared access ssh --hostname %h
    ServerAliveInterval 30
    ServerAliveCountMax 3
\`\`\`

No notebook com a nova chave, substituir apenas \`IdentityFile\` por \`~/.ssh/yesode-identity-notebook\`. Para Davi, usar \`User davi\` e o caminho da chave pessoal dele. Manter o alias e demais par\xE2metros. Se o execut\xE1vel n\xE3o for encontrado, usar o caminho real do \`cloudflared\`, respeitando aspas quando houver espa\xE7os.

8. Conferir a configura\xE7\xE3o efetiva e conectar:

\`\`\`powershell
ssh -G yesode-prod | Select-String 'hostname|user |identityfile|proxycommand'
Resolve-DnsName ssh-identity.yesode.com
ssh yesode-prod
\`\`\`

Configurar o acesso em Linux/macOS \xE9 equivalente usando \`~/.ssh/config\`; instalar \`cloudflared\` pelos canais oficiais e ajustar o caminho do execut\xE1vel, se necess\xE1rio.

### 4.3. Autorizar uma chave nova (operador existente)

Somente um administrador autorizado e com sess\xE3o funcional pode cadastrar a **chave p\xFAblica** em \`authorized_keys\` do usu\xE1rio correto. Conferir autoriza\xE7\xE3o e fingerprint por canal independente; n\xE3o colar conte\xFAdo de origem desconhecida.

- Validar a identidade da pessoa e do dispositivo.
- Fazer backup restrito de \`authorized_keys\` antes de mudar.
- Adicionar apenas a linha da chave p\xFAblica acordada, sem substituir as chaves existentes.
- Garantir propriedade do usu\xE1rio e permiss\xF5es restritas: diret\xF3rio \`.ssh\` 0700, arquivo \`authorized_keys\` 0600.
- Manter a sess\xE3o administrativa antiga aberta; testar uma segunda sess\xE3o com a chave nova.
- Validar o acesso e registrar data, operador, dispositivo e fingerprint p\xFAblica. Nunca registrar a chave privada.
- Revogar somente a chave perdida/comprometida, n\xE3o todas as chaves de uma conta.

Caso ningu\xE9m tenha acesso funcional, seguir o procedimento formal de recupera\xE7\xE3o via console OCI com conta autorizada. N\xE3o abrir SSH p\xFAblico, habilitar senha em produ\xE7\xE3o ou desabilitar MFA para contornar o problema.

### 4.4. Verificar fingerprint do host

Na primeira conex\xE3o ou quando houver aviso de altera\xE7\xE3o de chave, comparar a fingerprint apresentada pelo cliente com uma fonte confi\xE1vel (console OCI ou administrador conectado anteriormente):

\`\`\`bash
sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
\`\`\`

Se n\xE3o coincidir, interromper o acesso. N\xE3o usar \`StrictHostKeyChecking=no\` nem apagar \`known_hosts\` indiscriminadamente. Em caso de reinstala\xE7\xE3o leg\xEDtima, registrar a mudan\xE7a e atualizar apenas a entrada do host ap\xF3s valida\xE7\xE3o independente.

### 4.5. Diagn\xF3stico somente leitura da produ\xE7\xE3o

\`\`\`bash
hostname
whoami
uname -m
uptime
free -h
df -h /
sudo systemctl is-active ssh cloudflared docker
sudo docker ps --format 'table {{.Names}}\\t{{.Status}}\\t{{.Ports}}'
sudo ss -lnt
\`\`\`

Se necess\xE1rio, verificar a configura\xE7\xE3o efetiva (sem arquivos de segredo):

\`\`\`bash
sudo sshd -T | grep -E '^(permitrootlogin|passwordauthentication|pubkeyauthentication|maxauthtries|loglevel) '
sudo systemctl status yesode-ipv6-firewall --no-pager
sudo iptables -S DOCKER-USER
\`\`\`

Expectativa hist\xF3rica: root SSH negado, senha negada, autentica\xE7\xE3o por chave, \`MaxAuthTries 4\`, log VERBOSE; firewall IPv6 e controles Docker configurados. Confirmar sem alterar o host. A pol\xEDtica do Cloudflare e as regras OCI tamb\xE9m precisam ser revisadas separadamente; n\xE3o inferir a aus\xEAncia de exposi\xE7\xE3o apenas dos comandos acima.

### 4.6. Diret\xF3rios operacionais hist\xF3ricos

| Caminho | Finalidade |
|---|---|
| \`/opt/yesode/infrastructure\` | Infraestrutura e compose |
| \`/opt/yesode/releases/identity\` | Artefatos e manifests de release |
| \`/opt/yesode/scripts\` | Scripts operacionais |
| \`/opt/yesode/services/identity\` | Defini\xE7\xF5es e arquivos do servi\xE7o |
| \`/etc/yesode/identity\` | Configura\xE7\xE3o de produ\xE7\xE3o |
| \`/etc/yesode/secrets\` | Segredos de runtime; acesso restrito |
| \`/etc/yesode/backup\` | Configura\xE7\xE3o de backup |
| \`/var/lib/yesode/identity\` | Dados persistentes |
| \`/var/backups/yesode\` | Backups locais e evid\xEAncias |

Os caminhos espec\xEDficos do compose/release variaram durante testes e deploys manuais. N\xE3o escolher uma vers\xE3o pela data do diret\xF3rio; validar o release ativo e a vers\xE3o aprovada antes de usar scripts.

## 5. Runbook inicial \u2014 VM local de build e conting\xEAncia (Hyper-V)

Destino futuro: \`infrastructure/local-ci-hyperv.md\`.

### 5.0. Criar a VM do zero \u2014 passo a passo

**Somente para uma VM nova.** Se a VM ou o VHDX existir, n\xE3o sobrescrever; seguir 5.1. Todos os comandos Windows desta se\xE7\xE3o s\xE3o executados no desktop/notebook que hospedar\xE1 o Hyper-V, em PowerShell elevado. N\xE3o afetam a OCI.

#### Passo 1 \u2014 Habilitar Hyper-V

~~~powershell
Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All
Get-CimInstance Win32_ComputerSystem | Select-Object HypervisorPresent, TotalPhysicalMemory
Get-CimInstance Win32_Processor | Select-Object Name, NumberOfLogicalProcessors
Get-Volume -DriveLetter D
~~~

Se desabilitado, executar:

~~~powershell
Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All
~~~

Salvar o trabalho e reiniciar quando solicitado. Depois:

~~~powershell
Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All
Get-CimInstance Win32_ComputerSystem | Select-Object HypervisorPresent
Get-Service vmms, vmcompute, hns
Get-VMSwitch
~~~

Esperado: Enabled, HypervisorPresent True. Se n\xE3o houver unidade D:, escolher outro volume com espa\xE7o suficiente e ajustar a vari\xE1vel base. Verificar suporte da edi\xE7\xE3o Windows e virtualiza\xE7\xE3o no firmware.

#### Passo 2 \u2014 ISO e pastas

~~~powershell
$base = "D:\\Yesode\\infrastructure"
New-Item -ItemType Directory -Force -Path "$base\\iso","$base\\virtual-machines" | Out-Null
~~~

Baixar Ubuntu Server 24.04 LTS **amd64** em https://releases.ubuntu.com/24.04/ e salvar a ISO em D:\\Yesode\\infrastructure\\iso. Baixar a lista SHA256SUMS da mesma release, verificar sua assinatura segundo a documenta\xE7\xE3o Ubuntu e comparar com:

~~~powershell
$iso = Get-ChildItem "$base\\iso" -Filter "ubuntu-24.04*-live-server-amd64.iso" |
  Sort-Object LastWriteTime -Descending | Select-Object -First 1
if (-not $iso) { throw "ISO nao encontrada" }
Get-FileHash -Algorithm SHA256 -Path $iso.FullName
~~~

N\xE3o prosseguir se o hash n\xE3o corresponder.

#### Passo 3 \u2014 Criar a VM Generation 2

Perfil inicial proposto: 4 vCPUs, RAM din\xE2mica 4/4/12 GB, disco VHDX din\xE2mico com limite de 80 GB. O desktop original foi posteriormente ajustado e os logs confirmaram 16 vCPUs e RAM din\xE2mica 8/16/24 GB. N\xE3o aplicar a configura\xE7\xE3o maior automaticamente ao notebook.

~~~powershell
& {
    $ErrorActionPreference = "Stop"
    $vm = "yesode-ci-local-01"
    $base = "D:\\Yesode\\infrastructure"
    $vmPath = Join-Path "$base\\virtual-machines" $vm
    $vhdPath = Join-Path $vmPath "$vm.vhdx"
    $iso = Get-ChildItem "$base\\iso" -Filter "ubuntu-24.04*-live-server-amd64.iso" |
      Sort-Object LastWriteTime -Descending | Select-Object -First 1

    if (-not $iso) { throw "ISO nao encontrada" }
    if ((Get-VM -Name $vm -ErrorAction SilentlyContinue) -or (Test-Path $vhdPath)) {
        throw "VM ou VHDX ja existe. Nao sobrescrever."
    }

    $switch = "Default Switch"
    if (-not (Get-VMSwitch -Name $switch -ErrorAction SilentlyContinue)) {
        throw "Escolher um switch Hyper-V autorizado antes de continuar."
    }

    New-Item -ItemType Directory -Path $vmPath -Force | Out-Null
    New-VM -Name $vm -Generation 2 -MemoryStartupBytes 4GB -NewVHDPath $vhdPath -NewVHDSizeBytes 80GB -Path $vmPath -SwitchName $switch
    Set-VMProcessor -VMName $vm -Count 4
    Set-VMMemory -VMName $vm -DynamicMemoryEnabled $true -MinimumBytes 4GB -StartupBytes 4GB -MaximumBytes 12GB -Buffer 20
    Set-VM -Name $vm -AutomaticCheckpointsEnabled $false -AutomaticStartAction Nothing -AutomaticStopAction ShutDown
    Add-VMDvdDrive -VMName $vm -Path $iso.FullName
    $dvd = Get-VMDvdDrive -VMName $vm
    Set-VMFirmware -VMName $vm -EnableSecureBoot On -SecureBootTemplate MicrosoftUEFICertificateAuthority -FirstBootDevice $dvd
    Get-VM -Name $vm
}
~~~

#### Passo 4 \u2014 Instalar Ubuntu

~~~powershell
Start-VM -Name "yesode-ci-local-01"
vmconnect.exe localhost yesode-ci-local-01
~~~

No instalador Ubuntu Server:

1. Selecionar idioma/teclado e instala\xE7\xE3o Ubuntu Server.
2. Usar DHCP e confirmar acesso ao mirror.
3. Selecionar disco virtual de 80 GB, conferindo que est\xE1 dentro da VM.
4. Hostname: **yesode-ci-local-01**; usu\xE1rio: **filipe**; senha forte e individual.
5. Marcar Install OpenSSH server. N\xE3o selecionar servi\xE7os opcionais desnecess\xE1rios.
6. Concluir instala\xE7\xE3o e reiniciar; se necess\xE1rio, desligar normalmente e ejetar a ISO. Na VM desligada:

~~~powershell
$vm = "yesode-ci-local-01"
Set-VMDvdDrive -VMName $vm -Path $null
Set-VMFirmware -VMName $vm -FirstBootDevice (Get-VMHardDiskDrive -VMName $vm | Select-Object -First 1)
Start-VM -Name $vm
vmconnect.exe localhost $vm
~~~

#### Passo 5 \u2014 Configurar Ubuntu e SSH (console da VM)

~~~bash
hostname
whoami
uname -m
ip -br -4 addr
ip route
df -h /
free -h
sudo apt update
sudo apt upgrade
sudo apt install -y openssh-server ca-certificates curl git jq unzip
sudo systemctl enable --now ssh
~~~

No Windows, descobrir e testar o IP pelo passo 5.1. Para criar chave exclusiva da VM, sem sobrescrever existente:

~~~powershell
ssh-keygen -t ed25519 -C "filipe-yesode-ci-local" -f "$HOME\\.ssh\\yesode-ci-local"
Get-Content "$HOME\\.ssh\\yesode-ci-local.pub"
~~~

Conferir a fingerprint pelo VMConnect e cadastrar apenas a chave p\xFAblica no usu\xE1rio filipe seguindo 4.3, desta vez na VM local. Testar em segunda sess\xE3o:

~~~powershell
ssh -i "$HOME\\.ssh\\yesode-ci-local" -o IdentitiesOnly=yes filipe@IP_ATUAL
~~~

N\xE3o desabilitar senha antes de validar a chave e o console de recupera\xE7\xE3o.

#### Passo 6 \u2014 Instalar Docker na VM rec\xE9m-criada

Para VM existente, revisar pacotes, imagens e volumes; n\xE3o reinstalar desnecessariamente.

~~~bash
sudo apt update
sudo apt install -y ca-certificates curl git jq unzip
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc

# Ubuntu 24.04 LTS (noble). Verificar /etc/os-release antes de prosseguir.
sudo tee /etc/apt/sources.list.d/docker.sources >/dev/null <<DOCKER_APT
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: noble
Components: stable
Architectures: $(dpkg --print-architecture)
Signed-By: /etc/apt/keyrings/docker.asc
DOCKER_APT

sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin pigz
sudo systemctl enable --now docker
sudo docker version
sudo docker compose version
sudo docker buildx version
sudo docker run --rm hello-world
~~~

O hist\xF3rico usou live-restore e limite de logs json-file (10m/3). Em nova VM, ap\xF3s verificar que n\xE3o existe configura\xE7\xE3o necess\xE1ria, documentar esses par\xE2metros no daemon.json; n\xE3o sobrescrever configura\xE7\xF5es de host existente. N\xE3o expor socket Docker \xE0 rede.

#### Passo 7 \u2014 Conta de servi\xE7o e runner GitHub Actions (opcional)

~~~bash
getent group docker
id yesode-runner || sudo useradd -m -s /bin/bash yesode-runner
sudo usermod -aG docker yesode-runner
sudo install -d -m 0750 -o yesode-runner -g yesode-runner /opt/yesode/runner
sudo -iu yesode-runner
mkdir -p /opt/yesode/runner/actions-runner
cd /opt/yesode/runner/actions-runner
~~~

No GitHub, entrar no reposit\xF3rio privado autorizado \u2192 Settings \u2192 Actions \u2192 Runners \u2192 New self-hosted runner \u2192 Linux x64. Executar os comandos de download, hash, extra\xE7\xE3o e configura\xE7\xE3o gerados na hora (token tempor\xE1rio, nunca reutilizar o token hist\xF3rico). Nome do runner: yesode-ci-local-01. Usar diret\xF3rios diferentes para runners de reposit\xF3rios diferentes, como Identity e Release Agent.

Ap\xF3s configurar, sair da conta de servi\xE7o:

~~~bash
exit
sudo bash -c 'cd /opt/yesode/runner/actions-runner && ./svc.sh install yesode-runner && ./svc.sh start && ./svc.sh status'
systemctl list-units --all 'actions.runner.*'
~~~

Ativar somente se autorizado. Conferir no GitHub se o runner aparece registrado, validar workflow controlado. N\xE3o executar c\xF3digo n\xE3o confi\xE1vel nem fornecer segredos de produ\xE7\xE3o.

#### Passo 8 \u2014 Rede alternativa, somente se o Default Switch falhar

O hist\xF3rico registrou sobreposi\xE7\xE3o de rede no Default Switch. Inspecionar antes de mudar. Se o switch externo autorizado j\xE1 existe:

~~~powershell
Get-VMSwitch -Name "Yesode-CI-External"
Connect-VMNetworkAdapter -VMName "yesode-ci-local-01" -SwitchName "Yesode-CI-External"
vmconnect.exe localhost yesode-ci-local-01
~~~

Para criar switch externo num host novo, somente em rede confi\xE1vel e com acesso local (pode derrubar temporariamente a rede Windows), conferir o adaptador e substituir Ethernet pelo nome real:

~~~powershell
Get-NetAdapter | Select-Object Name, Status, InterfaceDescription
New-VMSwitch -Name "Yesode-CI-External" -NetAdapterName "Ethernet" -AllowManagementOS $true
Connect-VMNetworkAdapter -VMName "yesode-ci-local-01" -SwitchName "Yesode-CI-External"
~~~

Manter DHCP. Confirmar IP por VMConnect e testar SSH. N\xE3o encaminhar porta 22 pelo roteador. Se falhar, retornar ao switch anterior com acesso local.

#### Passo 9 \u2014 Checklist

- [ ] Ubuntu 24.04 LTS, hostname correto, x86_64.
- [ ] Disco, CPU, mem\xF3ria e rede validados.
- [ ] SSH e VMConnect operacionais.
- [ ] Chave individual e fingerprint do host conferida.
- [ ] Docker, Compose e Buildx funcionais.
- [ ] Runner registrado e workflow seguro, quando necess\xE1rio.
- [ ] Nenhuma credencial de produ\xE7\xE3o na VM.
- [ ] Nenhum deploy autom\xE1tico ativado sem aprova\xE7\xE3o.

### 5.1. Ligar, descobrir o IP e conectar

No **desktop Windows que hospeda o Hyper-V**, use PowerShell com privil\xE9gios necess\xE1rios:

\`\`\`powershell
$vm = "yesode-ci-local-01"
Get-VM -Name $vm | Select-Object Name, State, Uptime
Get-VMNetworkAdapter -VMName $vm |
  Select-Object Name, SwitchName, Status, IPAddresses
\`\`\`

Se estiver desligada:

\`\`\`powershell
Start-VM -Name "yesode-ci-local-01"
\`\`\`

Aguardar Ubuntu inicializar e consultar novamente os IPs. O \xFAltimo acesso LAN verificado usou \`192.168.15.19\`, mas esse endere\xE7o pode mudar ap\xF3s rein\xEDcio ou troca de rede. Os IPs anteriores 172.30.x.x, 172.27.x.x e 10.231.77.10 foram observados em configura\xE7\xF5es anteriores; n\xE3o assumir que funcionam.

**Se o IP n\xE3o aparecer ou a VM estiver inacess\xEDvel**, usar o console no host:

\`\`\`powershell
vmconnect.exe localhost yesode-ci-local-01
\`\`\`

No console Ubuntu:

\`\`\`bash
hostname
ip -br -4 addr
ip route
sudo systemctl is-active ssh
\`\`\`

Selecionar o endere\xE7o IPv4 da interface de rede da VM, n\xE3o de um bridge Docker, loopback ou host Windows.

No PowerShell, substituir pelo IP confirmado:

\`\`\`powershell
$ip = "192.168.15.19" # EXEMPLO: substituir pelo IP atual
Test-NetConnection -ComputerName $ip -Port 22
ssh "filipe@$ip"
\`\`\`

O login hist\xF3rico utilizou senha. Recomenda-se migrar a VM para chave exclusiva de CI, sem remover senha antes de confirmar o novo acesso e manter console VMConnect dispon\xEDvel. N\xE3o reutilizar a chave de produ\xE7\xE3o. Acesso do notebook fora da LAN n\xE3o est\xE1 documentado/validado; n\xE3o publicar a porta 22 no roteador.

### 5.2. Alias opcional para acesso local

Proposta de configura\xE7\xE3o ap\xF3s cadastrar a chave p\xFAblica exclusiva da VM:

\`\`\`ssh-config
Host yesode-ci
    HostName 192.168.15.19
    User filipe
    IdentityFile ~/.ssh/yesode-ci-local
    IdentitiesOnly yes
    ServerAliveInterval 30
    ServerAliveCountMax 3
\`\`\`

Atualizar \`HostName\` sempre que o DHCP mudar. Validar a fingerprint da VM pelo VMConnect usando \`sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub\` antes do primeiro acesso ou da troca de IP. N\xE3o confundir a identidade do host com a do roteador ou de outra m\xE1quina que passou a usar o IP antigo.

Depois:

\`\`\`powershell
ssh yesode-ci
\`\`\`

Dentro da VM:

\`\`\`bash
hostname
whoami
uname -m
\`\`\`

Esperado: \`yesode-ci-local-01\`, \`filipe\`, \`x86_64\`.

### 5.3. Rede e configura\xE7\xE3o da VM

Hist\xF3rico da configura\xE7\xE3o:

- VM gera\xE7\xE3o 2, Ubuntu Server 24.04 LTS, VHDX inicialmente de 80 GB. O perfil de CPU foi alterado durante os testes.
- Mem\xF3ria din\xE2mica inicial observada 4/4/12 GB; posteriormente confirmado pelo log 16 vCPUs e 8/16/24 GB, buffer 20%. Confirmar configura\xE7\xE3o atual antes de replicar.
- VHDX e ISO sob \`D:\\Yesode\\infrastructure\\\`.
- O Default Switch apresentou sobreposi\xE7\xE3o com a rede f\xEDsica durante os testes. Houve tentativa de NAT interno com \`Yesode-CI-NAT\`.
- A \xFAltima solu\xE7\xE3o registrada utilizou switch externo \`Yesode-CI-External\` ligado \xE0 interface Ethernet e DHCP; conectividade de sa\xEDda e SSH foram observados ap\xF3s a altera\xE7\xE3o.

Confirmar antes de modificar:

\`\`\`powershell
Get-VMSwitch | Select-Object Name, SwitchType, NetAdapterInterfaceDescription
Get-VMNetworkAdapter -VMName "yesode-ci-local-01" |
  Select-Object SwitchName, Status, IPAddresses
Get-VMMemory -VMName "yesode-ci-local-01"
Get-VMHardDiskDrive -VMName "yesode-ci-local-01" | Select-Object Path
\`\`\`

N\xE3o recriar switches, aplicar Netplan ou alterar IP sem necessidade. Essas mudan\xE7as podem desconectar o desktop e a VM. A documenta\xE7\xE3o deve prever rollback pelo VMConnect. Para estabilizar o acesso, avaliar reserva DHCP no roteador e confirmar propriedade/autoriza\xE7\xE3o da rede; n\xE3o atribuir endere\xE7o fixo aleat\xF3rio.

### 5.4. GitHub Actions Runner local e Docker

A VM possui conta de servi\xE7o \`yesode-runner\`, com diret\xF3rio \`/opt/yesode/runner\` e acesso ao Docker. O usu\xE1rio humano \`filipe\` opera via sudo quando autorizado. O acesso ao socket Docker equivale a privil\xE9gio elevado; n\xE3o ampliar o grupo indiscriminadamente.

Runners observados historicamente:

- \`actions.runner.YesodeDF-release-agent.yesode-ci-local-01.service\`
- \`actions.runner.YesodeDF-identity.yesode-ci-local-01.service\`

Consultar o estado real:

\`\`\`bash
systemctl list-units --all 'actions.runner.*'
systemctl list-unit-files 'actions.runner.*'
sudo systemctl status actions.runner.YesodeDF-release-agent.yesode-ci-local-01.service --no-pager
sudo systemctl status actions.runner.YesodeDF-identity.yesode-ci-local-01.service --no-pager
sudo journalctl -u actions.runner.YesodeDF-release-agent.yesode-ci-local-01.service -n 30 --no-pager
df -h /
free -h
sudo docker system df
sudo docker buildx ls
\`\`\`

N\xE3o divulgar logs sem revis\xE3o. N\xE3o executar \`docker system prune -a --volumes\`, apagar VHDX, imagens, volumes ou caches para recuperar espa\xE7o sem invent\xE1rio e autoriza\xE7\xE3o. O hist\xF3rico mostrou uso de disco de 81% na VM em 24/12; reavaliar antes de novos builds.

Validar no GitHub privado:

- \`https://github.com/YesodeDF/release-agent\` \u2192 Settings \u2192 Actions \u2192 Runners.
- \`https://github.com/YesodeDF/identity\` \u2192 Settings \u2192 Actions \u2192 Runners.
- Confirmar estado online/idle, labels, escopo, servi\xE7o esperado e permiss\xF5es do workflow.
- Registrar runners e tokens somente por fluxo oficial autenticado quando necess\xE1rio; n\xE3o reutilizar tokens de registro do hist\xF3rico.

A VM local pode continuar sendo usada para builds e testes autorizados at\xE9 janeiro. N\xE3o confundir os servi\xE7os de runner GitHub Actions desta VM com o agente oficial na VPS OCI. Em caso de runner inativo, verificar se a pausa \xE9 intencional antes de iniciar.

## 5A. Runbook inicial \u2014 VPS dedicada do Release Agent (OCI)

Destino futuro: \`infrastructure/release-agent-oci.md\`.

### 5A.1. Invent\xE1rio recuperado do hist\xF3rico

| Campo | Valor hist\xF3rico |
|---|---|
| Inst\xE2ncia | \`yesode-release-agent-01\` |
| Sistema | Ubuntu 22.04.5 LTS Minimal, AMD x86_64 |
| Shape planejado | \`VM.Standard.E2.1.Micro\`, 1 GB RAM; confirmar no console |
| Bastion | \`YesodeReleaseBastion\` |
| Compartment do Bastion | \`yesode-identity-staging\` |
| IP privado do destino | \`10.20.1.85\` |
| Porta privada | TCP 22 |
| Porta local do t\xFAnel | 2222 |
| Usu\xE1rio Linux validado | \`ubuntu\` |
| Chave local hist\xF3rica | \`~/.ssh/yesode-release-agent\` |
| Conta de execu\xE7\xE3o | \`yesode-release-agent\` |

O planejamento original menciona tamb\xE9m \`yesode-release-validation\` como compartment do recurso; confirmar a localiza\xE7\xE3o efetiva da inst\xE2ncia no painel OCI. N\xE3o reutilizar OCIDs de sess\xF5es antigas. O Bastion usa sess\xF5es tempor\xE1rias e exige credenciais autorizadas tanto para o t\xFAnel quanto para o host.

### 5A.2. Conectar pelo OCI Bastion (Windows)

1. Abrir o PowerShell no computador que possui a chave autorizada.
2. Copiar somente a chave p\xFAblica para criar a sess\xE3o:

\`\`\`powershell
Get-Content "$HOME\\.ssh\\yesode-release-agent.pub" | Set-Clipboard
\`\`\`

Caso n\xE3o exista, gerar uma chave exclusiva para o novo dispositivo e providenciar o cadastro no servidor por administrador autorizado; a chave de produ\xE7\xE3o n\xE3o \xE9 substituta. N\xE3o enviar a chave privada.

3. Acessar OCI \u2192 Identity & Security \u2192 Bastion \u2192 \`YesodeReleaseBastion\` \u2192 Sessions \u2192 Create session.
4. Configurar **SSH port forwarding session**, nome \`YesodeReleaseAdmin\`, target IP hist\xF3rico \`10.20.1.85\` (confirmar no console), porta 22, TTL at\xE9 180 minutos e a chave p\xFAblica copiada. Confirmar que a rede cliente est\xE1 autorizada pela allowlist do Bastion.
5. Aguardar estado **Active**. Copiar o novo SSH command gerado pela OCI. Substituir o placeholder da chave pelo caminho da chave privada correspondente \xE0 sess\xE3o, e a porta local por 2222. Preservar o destino e identificador gerados pela OCI.

Modelo (substituir os placeholders pelo comando da sess\xE3o ativa):

\`\`\`powershell
ssh -i "$HOME\\.ssh\\yesode-release-agent" -o IdentitiesOnly=yes -o ExitOnForwardFailure=yes -o ServerAliveInterval=30 -N -L 127.0.0.1:2222:10.20.1.85:22 -p 22 SESSION_USER@BASTION_HOST
\`\`\`

Manter o **primeiro PowerShell aberto** com o t\xFAnel. Em um segundo PowerShell, executar:

\`\`\`powershell
ssh -i "$HOME\\.ssh\\yesode-release-agent" -o IdentitiesOnly=yes -o ServerAliveInterval=30 -p 2222 ubuntu@127.0.0.1
\`\`\`

Se o computador usa chaves diferentes para o Bastion e o usu\xE1rio Linux, usar a chave correspondente em cada etapa. Validar a fingerprint por fonte confi\xE1vel antes de aceitar o host. A primeira sess\xE3o apenas encaminha porta; a segunda abre o shell Linux.

### 5A.3. Alias opcional e verifica\xE7\xE3o de ambiente

\`\`\`ssh-config
Host yesode-release
    HostName 127.0.0.1
    Port 2222
    User ubuntu
    IdentityFile ~/.ssh/yesode-release-agent
    IdentitiesOnly yes
    ServerAliveInterval 30
\`\`\`

Este alias \xE9 novo; somente funciona enquanto o t\xFAnel correto estiver ativo. N\xE3o conflitar com outro port forward na porta 2222. Ap\xF3s conex\xE3o, executar:

\`\`\`bash
hostname
whoami
uname -m
\`\`\`

Esperado: \`yesode-release-agent-01\`, \`ubuntu\`, \`x86_64\`. N\xE3o executar os comandos do agente na VPS Identity ou na VM Hyper-V.

### 5A.4. Verificar servi\xE7o e pol\xEDtica sem promover releases

\`\`\`bash
test "$(hostname)" = "yesode-release-agent-01" || { echo "WRONG HOST"; exit 1; }
sudo -u yesode-release-agent \\
  /opt/yesode/release-agent/venv/bin/yesode-release-agent \\
  --config /etc/yesode/release-agent/projects.toml doctor
systemctl is-active yesode-release-launcher.socket
systemctl is-enabled yesode-release-agent.timer
sudo grep -E '^[[:space:]]*(promotion_mode|enable_controlled_dispatch|use_systemd_run)[[:space:]]*=' /etc/yesode/release-agent/projects.toml
free -h
df -h /
\`\`\`

O resultado observado em 22/12/2026 foi: \`doctor: OK\`, socket ativo, timer desabilitado, \`use_systemd_run = true\`, \`enable_controlled_dispatch = false\` e \`promotion_mode = "dry_run"\`. N\xE3o interpretar isso como homologa\xE7\xE3o de deploy autom\xE1tico. Revisar novamente em janeiro; n\xE3o ligar o timer ou mudar o modo de promo\xE7\xE3o nesta etapa.

Diret\xF3rios hist\xF3ricos: \`/opt/yesode/release-agent\` (instala\xE7\xE3o), \`/etc/yesode/release-agent\` (configura\xE7\xE3o), \`/var/lib/yesode/release-tests\` (execu\xE7\xF5es isoladas). N\xE3o exibir arquivos de ambiente/credenciais. O hist\xF3rico registra integra\xE7\xE3o com OCI Object Storage, OCI Vault HSM, sandbox, manifests e recibos; conferir estado efetivo no retorno em janeiro.

### 5A.5. Diagn\xF3stico de conex\xE3o

- Sess\xE3o expirada: criar outra sess\xE3o Bastion autorizada, copiar seu novo comando, manter t\xFAnel aberto.
- Porta 2222 ocupada: identificar o processo; escolher outra porta livre nos dois comandos, nunca terminar processo desconhecido.
- Timeout: verificar sess\xE3o Active, allowlist, IP privado e rota/NSG de acesso do Bastion.
- Permission denied: verificar separadamente a chave da sess\xE3o Bastion e a chave autorizada do usu\xE1rio Linux. N\xE3o habilitar senha ou IP p\xFAblico para contornar.
- Encerrar o shell e depois o t\xFAnel ap\xF3s terminar. Revogar a sess\xE3o no console se n\xE3o for mais necess\xE1ria.

## 6. Opera\xE7\xE3o segura e integra\xE7\xE3o entre os hosts

Destino futuro: \`operations/release-process.md\`.

### 6.1. Regra de identidade do ambiente

Antes de uma a\xE7\xE3o que afete arquivos, imagens ou containers, usar uma guarda expl\xEDcita.

**Produ\xE7\xE3o:**

\`\`\`bash
test "$(hostname)" = "yesode-identity-01" && test "$(uname -m)" = "aarch64" || { echo "WRONG HOST"; exit 1; }
\`\`\`

**VPS Release Agent:**

\`\`\`bash
test "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
\`\`\`

**CI local:**

\`\`\`bash
test "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
\`\`\`

Usar em scripts ou subshell; documentar sa\xEDda e evitar executar no host errado.

### 6.2. Princ\xEDpio de entrega \u2014 do fluxo atual ao objetivo

**Objetivo futuro:** merge na branch main do GitHub inicia o fluxo no Release Agent, sem aprova\xE7\xE3o pr\xE9via para iniciar build/testes; a promo\xE7\xE3o \xE0 produ\xE7\xE3o continua condicionada \xE0s pol\xEDticas e \xE0 homologa\xE7\xE3o.

1. Detectar o merge por webhook autenticado ou consulta controlada \xE0 API GitHub.
2. Fixar commit, aplicar fila persistente e idempot\xEAncia por projeto/vers\xE3o.
3. Obter c\xF3digo/artefatos, compilar e testar em executor isolado do agente e das credenciais de assinatura.
4. Montar candidato com imagens ARM64, SBOM, an\xE1lises, manifests e assinaturas; validar recibos e integra\xE7\xE3o HSM.
5. Publicar ou promover exclusivamente candidato aprovado, por projeto e ambiente, incluindo verifica\xE7\xE3o no destino, backup, migra\xE7\xE3o, health checks e rollback.
6. Medir capacidade da VPS antes de executar builds completos: a microinst\xE2ncia historicamente foi planejada para valida\xE7\xF5es leves, n\xE3o compila\xE7\xE3o .NET/Rust/Node, emula\xE7\xE3o ARM64 ou builds concorrentes. Se insuficiente, manter a VPS como orquestrador/validador e usar executor de build separado (VM local at\xE9 evolu\xE7\xE3o de infraestrutura), sem transferir segredos de produ\xE7\xE3o. Aprovar custo antes de escalar.

**Fluxo provis\xF3rio de build manual at\xE9 janeiro:**

1. Desenvolver e testar na m\xE1quina local/VM CI.
2. Construir imagens para a arquitetura de produ\xE7\xE3o (\`linux/arm64\`), ainda que o host CI seja AMD64; validar configura\xE7\xE3o de builder e suporte da plataforma.
3. Fixar vers\xE3o/commit e verificar hashes/assinaturas conforme a pol\xEDtica de release.
4. Gerar artefato reproduz\xEDvel, manifesto e evid\xEAncias de testes.
5. Aprovar promo\xE7\xE3o manual a produ\xE7\xE3o por pessoa autorizada.
6. Transferir artefato pelo canal aprovado; SSH/SCP via alias validado foi usado no hist\xF3rico.
7. Executar as etapas de backup, migra\xE7\xE3o, deploy e health checks conforme o runbook espec\xEDfico do produto.
8. Manter vers\xE3o anterior e plano de rollback testado. Confirmar compatibilidade de migra\xE7\xF5es antes de reverter.

Exemplo de transporte, somente ap\xF3s aprova\xE7\xE3o e com artefato real:

\`\`\`powershell
# Desktop com acesso a ambos os hosts; validar hashes antes e depois.
scp "filipe@IP_ATUAL_DA_VM:~/ARTEFATO_VALIDADO" .
scp ".\\ARTEFATO_VALIDADO" yesode-prod:~/
\`\`\`

O exemplo n\xE3o implanta nem ativa nenhuma vers\xE3o. N\xE3o armazenar credencial de produ\xE7\xE3o na VM de CI por comodidade. A automa\xE7\xE3o futura deve usar credenciais de escopo m\xEDnimo separadas de contas humanas, aprova\xE7\xE3o de ambiente e prote\xE7\xE3o de branches; tratar o runner como ambiente sens\xEDvel.

### 6.3. Diagn\xF3stico de falhas

| Sintoma | A\xE7\xE3o segura |
|---|---|
| \`ssh: Could not resolve hostname yesode-prod\` | Verificar arquivo SSH config e \`ssh -G yesode-prod\`. |
| \`cloudflared\` n\xE3o encontrado | Instalar/verificar PATH; reabrir terminal. |
| Falha de Access/MFA ou token expirado | Validar rel\xF3gio, conectividade e pol\xEDtica Access; autenticar novamente. |
| Erro SSH \`Permission denied (publickey)\` | Verificar usu\xE1rio, caminho da chave e fingerprint p\xFAblica; confirmar cadastro do dispositivo no servidor. |
| Aviso \`REMOTE HOST IDENTIFICATION HAS CHANGED\` | Parar e comparar fingerprint por canal confi\xE1vel. |
| Timeout na VM local | Confirmar VM ligada, IP atual, switch, rede local e porta 22; usar VMConnect. |
| Falha de internet dentro da VM | Validar rota, DNS e conectividade; n\xE3o alterar a OCI. |
| Runner offline | Consultar servi\xE7o, conectividade e GitHub; verificar se a pausa \xE9 intencional. |
| \`permission denied\` no Docker | Confirmar usu\xE1rio e pol\xEDtica sudo/conta de servi\xE7o; n\xE3o dar chmod 777 no socket. |
| Disco cheio | Inventariar consumo, preservar volumes e backups, aprovar limpeza espec\xEDfica. |

Comandos de diagn\xF3stico \xFAteis no Windows:

\`\`\`powershell
Get-Date
Get-Service W32Time
Resolve-DnsName ssh-identity.yesode.com
ssh -v yesode-prod
\`\`\`

O hist\xF3rico cont\xE9m um incidente causado pelo rel\xF3gio do notebook incorreto. Verificar sincroniza\xE7\xE3o antes de alterar certificados, tokens, t\xFAnel ou SSH. Revisar sa\xEDda de debug antes de compartilhar; URLs de autentica\xE7\xE3o e dados sens\xEDveis n\xE3o pertencem aos tickets.

## 7. Gest\xE3o de acessos, continuidade e seguran\xE7a

Destino: \`operations/access-management.md\`, \`operations/incident-response.md\` e \`operations/backup-restore.md\`.

### Controles obrigat\xF3rios

- Contas nominais, chaves exclusivas por pessoa/dispositivo e MFA no Cloudflare.
- Revisar a aplica\xE7\xE3o Access que protege \`ssh-identity.yesode.com\` e o t\xFAnel associado. N\xE3o mudar a rota SSH existente durante ajustes das rotas p\xFAblicas dos produtos.
- Inventariar acesso de Filipe e Davi, testar recovery com o segundo respons\xE1vel e registrar somente metadados p\xFAblicos da chave.
- Usar cofre autorizado de segredos para recupera\xE7\xE3o; n\xE3o usar Git, ChatGPT ou prints como cofre.
- Aplicar secret scanning antes de commit; n\xE3o incorporar o hist\xF3rico de conversas, sa\xEDdas completas do terminal ou exports de configura\xE7\xE3o em Markdown.
- Validar regras OCI, firewall IPv4/IPv6, Docker e escopo de portas; n\xE3o abrir ingresso SSH p\xFAblico como solu\xE7\xE3o de conting\xEAncia.
- Revisar se o runner local deve permanecer ativo; impedir execu\xE7\xE3o de c\xF3digo n\xE3o confi\xE1vel em runners privilegiados e separar workflows de build de autoriza\xE7\xE3o de deploy.
- Em perda de dispositivo, revogar sess\xE3o Access e chave espec\xEDfica, revisar logs e rotacionar segredos afetados, com administrador autorizado.
- Em indisponibilidade total do Access, recuperar por console OCI autorizado; n\xE3o improvisar bypass.
- Documentar backups criptografados, destino fora do host quando aprovado, reten\xE7\xE3o, recupera\xE7\xE3o testada e responsabilidades. N\xE3o afirmar sucesso de restore sem executar teste.

O Master Plan do Identity estabelece custo adicional inicial de R$ 0 na OCI atual, teto de R$ 250/m\xEAs para evolu\xE7\xE3o, SLO inicial 99,5%, RPO 1 hora e RTO 4 horas, estes tr\xEAs objetivos sujeitos \xE0 valida\xE7\xE3o. S\xE3o metas, n\xE3o garantias. A VPS do Release Agent e a VM local n\xE3o constituem redund\xE2ncia de produ\xE7\xE3o da VPS Identity.

## 8. Plano de implementa\xE7\xE3o

### Fase 0 \u2014 Levantamento e decis\xE3o de fonte oficial (P0)

**Respons\xE1vel proposto:** Filipe; revis\xE3o Davi.

- [ ] Escolher reposit\xF3rio privado oficial e confirmar permiss\xE3o dos dois fundadores.
- [ ] Criar branch \`docs/yesode-infrastructure\` sem alterar c\xF3digo ou infraestrutura.
- [ ] Validar a lista de hosts e quais servi\xE7os est\xE3o em produ\xE7\xE3o.
- [ ] Conferir o estado do acesso de Davi e do notebook de Filipe.
- [ ] Conferir a \xFAltima rede da VM e seu IP sem reiniciar ou mudar configura\xE7\xE3o.
- [ ] Confirmar VPS Release Agent, compartment, shape, IP privado e estado de Bastion sem alterar a configura\xE7\xE3o.
- [ ] Classificar informa\xE7\xF5es e estabelecer conven\xE7\xE3o de links e owners.

**Aceite:** invent\xE1rio assinado pelos dois respons\xE1veis; lacunas identificadas como pendentes.

### Fase 1 \u2014 Documenta\xE7\xE3o de acesso (P0)

- [ ] Gerar \`README.md\` (atalhos de acesso, respons\xE1veis, paradas de seguran\xE7a).
- [ ] Criar \`infrastructure/overview.md\`, \`production-oci.md\`, \`release-agent-oci.md\`, \`local-ci-hyperv.md\`, \`network.md\` a partir das se\xE7\xF5es 2, 4, 5 e 5A deste plano.
- [ ] Criar \`templates/ssh-config.example\` com placeholders de chaves locais e IP da VM.
- [ ] Criar \`operations/access-management.md\` e checklist de onboarding.
- [ ] Testar \`ssh yesode-prod\`, acesso por Bastion \xE0 VPS Release Agent e acesso local em uma esta\xE7\xE3o j\xE1 configurada.
- [ ] Testar onboarding de um computador novo e acesso de Davi, com chave pr\xF3pria.
- [ ] Verificar fingerprints por uma segunda fonte confi\xE1vel.

**Aceite:** operador autorizado sem hist\xF3rico pr\xE9vio consegue seguir o runbook; acesso dos dois respons\xE1veis \xE9 confirmado ou a depend\xEAncia fica nominalmente registrada.

### Fase 2 \u2014 Opera\xE7\xE3o/continuidade (P1)

- [ ] Criar \`health-checks.md\`, \`incident-response.md\` e \`backup-restore.md\`.
- [ ] Mapear scripts reais do reposit\xF3rio Identity: \`infrastructure/production/scripts/backup.sh\`, \`restore.sh\`, \`validate-environment.sh\`, \`migrate.sh\` e \`provision-infra.sh\`. Validar vers\xE3o, par\xE2metros e depend\xEAncias; n\xE3o duplicar scripts.
- [ ] Mapear logs/status dos servi\xE7os, testes de sa\xFAde e canais de alerta.
- [ ] Validar documenta\xE7\xE3o de recupera\xE7\xE3o por console OCI e VMConnect sem interromper o servi\xE7o.
- [ ] Medir RPO/RTO por teste controlado de recupera\xE7\xE3o e registrar desvios.

**Aceite:** procedimento de diagn\xF3stico reproduz\xEDvel; recupera\xE7\xE3o e backup possuem evid\xEAncias e pr\xF3ximos passos, sem prometer continuidade n\xE3o medida.

### Fase 3 \u2014 Release Agent (P1; janeiro/2027)

- [ ] Criar \`operations/release-process.md\` e linkar os workflows e README do Release Agent.
- [ ] Conferir runners, labels, permiss\xF5es de reposit\xF3rio, espa\xE7o em disco e arquitetura do builder.
- [ ] Validar build, testes, manifesto e artefatos ARM64 sem deployment.
- [ ] Definir detec\xE7\xE3o de merge no GitHub, fila persistente, executor isolado e promo\xE7\xE3o controlada.
- [ ] Medir CPU/RAM/disco na VPS Release Agent e aprovar estrat\xE9gia de execu\xE7\xE3o de builds antes de ampliar escopo.
- [ ] Definir separa\xE7\xE3o de ambientes, approval gate, segredo de deploy e rollback.
- [ ] Validar cen\xE1rio de indisponibilidade do desktop e procedimento manual aprovado.
- [ ] Somente ap\xF3s aprova\xE7\xE3o, planejar ativa\xE7\xE3o de automa\xE7\xE3o de produ\xE7\xE3o.

**Aceite:** candidato constru\xEDdo e validado localmente; nenhuma promo\xE7\xE3o autom\xE1tica foi habilitada sem decis\xE3o expl\xEDcita.

### Fase 4 \u2014 Revis\xE3o e manuten\xE7\xE3o (P1)

- [ ] Revisar PR exclusivamente documental.
- [ ] Executar lint de Markdown, links relativos, verifica\xE7\xE3o de snippets e secret scanning no diff.
- [ ] Marcar p\xE1ginas com owner, \xFAltima valida\xE7\xE3o, estado e pr\xF3xima revis\xE3o.
- [ ] Publicar na branch padr\xE3o somente ap\xF3s revis\xE3o.
- [ ] Atualizar CHANGELOG e incluir manuten\xE7\xE3o documental na Definition of Done de altera\xE7\xF5es de infraestrutura.

**Aceite:** links resolvem, nenhuma credencial detectada, instru\xE7\xF5es validadas, revis\xE3o de outro fundador registrada.

## 9. Padr\xE3o de runbooks e Definition of Done

Cada runbook deve conter:

\`\`\`text
Title:
Owner:
Last validated (UTC):
Status: Draft | Validated | Needs review
Environment:
Prerequisites:
Expected output:
Steps:
STOP conditions:
Troubleshooting:
Recovery / rollback:
Related ADRs and services:
\`\`\`

- [ ] Cada comando identifica onde executar: desktop, VM local, OCI Identity ou OCI Release Agent.
- [ ] Comandos de leitura e comandos que modificam estado est\xE3o claramente separados.
- [ ] Hosts, portas, IPs e usu\xE1rios conferidos; par\xE2metros din\xE2micos identificados.
- [ ] Chaves privadas, senhas, tokens e URLs de autentica\xE7\xE3o ausentes.
- [ ] Links para scripts existentes e refer\xEAncia a vers\xE3o aprovada.
- [ ] Acesso do segundo respons\xE1vel validado.
- [ ] Procedimentos de recupera\xE7\xE3o registrados e testados em condi\xE7\xF5es seguras.
- [ ] Revis\xE3o humana e aprova\xE7\xE3o do PR.

## 10. Pend\xEAncias expl\xEDcitas

| Prioridade | Pendente | Condi\xE7\xE3o de fechamento |
|---|---|---|
| P0 | SSH do notebook de Filipe | Chave exclusiva registrada, Access/MFA e login bem-sucedidos. O hist\xF3rico de 24/12 indicou que o alias n\xE3o estava configurado no notebook. |
| P0 | Acesso de Davi | Teste de Access + SSH por chave pr\xF3pria e sudo conforme autoriza\xE7\xE3o; n\xE3o presumir que o cadastro est\xE1 conclu\xEDdo. |
| P0 | Fonte oficial privada | Confirmar reposit\xF3rio e acessos dos respons\xE1veis. |
| P0 | Fingerprints dos hosts | Conferir por console/administrador confi\xE1vel e registrar em local restrito. |
| P0 | Bastion do Release Agent | Confirmar sess\xE3o nova, chave e acesso aos dois hosts OCI separadamente. |
| P1 | Capacidade da VPS Release Agent | Medir recursos e validar onde builds ser\xE3o executados sem comprometer o agente. |
| P1 | Estado do switch e IP da VM | Validar o switch ativo e definir descoberta/reserva DHCP. |
| P1 | SSH da VM local por chave | Testar caminho independente da produ\xE7\xE3o antes de desabilitar senha. |
| P1 | Capacidade e disponibilidade do runner | Rever disco, processo de recupera\xE7\xE3o e escopo de credenciais antes de janeiro. |
| P1 | Backup e continuidade da OCI | Testar restaura\xE7\xE3o, medir RPO/RTO e avaliar custo sem ultrapassar teto aprovado. |

## 11. Refer\xEAncias e rastreabilidade

Fontes privadas: hist\xF3rico consolidado \`yesode.md\` (exporta\xE7\xE3o de 24/12/2026), conversas **Hospedagem de API Banco e Front-end** (Conversa 27) e **Verificar HyperV** (Conversa 30). Buscar pelos literais \`Host yesode-prod\`, \`ProxyCommand cloudflared access ssh --hostname %h\`, \`yesode-ci-local-01\`, \`Yesode-CI-External\`, \`actions.runner.YesodeDF-release-agent\` \`192.168.15.19\`, \`YesodeReleaseBastion\`, \`yesode-release-agent-01\`, \`10.20.1.85\`, \`promotion_mode = "dry_run"\` e a conversa de 24/12 \xE0s 01:30 sobre a arquitetura definitiva. A conversa original indicada pelo usu\xE1rio: https://chatgpt.com/c/6b209836-75fc-83e8-8f03-3e2ec80f018e (privada). Os logs comprovam acessos hist\xF3ricos, n\xE3o o estado nesta data.

Documenta\xE7\xE3o oficial consultada para os procedimentos propostos:

- Cloudflare: conex\xE3o SSH com cloudflared no cliente \u2014 https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-cloudflared-authentication/
- Docker: https://docs.docker.com/engine/install/ubuntu/
- GitHub: https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/add-runners
- Microsoft Learn: https://learn.microsoft.com/en-us/powershell/module/hyper-v/set-vmfirmware
- Microsoft Learn: https://learn.microsoft.com/en-us/powershell/module/hyper-v/set-vmmemory
- Ubuntu: https://releases.ubuntu.com/24.04/
- OCI: cria\xE7\xE3o de sess\xE3o de port forwarding \u2014 https://docs.oracle.com/en-us/iaas/Content/Bastion/Tasks/create-session-port-forwarding.htm
- OCI: conex\xE3o a sess\xE3o de port forwarding \u2014 https://docs.oracle.com/en-us/iaas/Content/Bastion/Tasks/connect-port-forwarding.htm
- Microsoft Learn: Get-VMNetworkAdapter \u2014 https://learn.microsoft.com/en-us/powershell/module/hyper-v/get-vmnetworkadapter
- Microsoft Learn: diagn\xF3stico de IP ausente no Get-VMNetworkAdapter \u2014 https://learn.microsoft.com/pt-br/troubleshoot/windows-server/virtualization/get-vmnetworkadapter-doesnt-report-ip-addresses

**Limite desta entrega:** nenhum login, altera\xE7\xE3o de DNS, firewall, runner, release, credencial, configura\xE7\xE3o de SSH ou push foi executado. O estado do ambiente deve ser validado pelos respons\xE1veis. As instru\xE7\xF5es de onboarding, alias local, processos e estrutura de diret\xF3rios novos s\xE3o propostas para implementa\xE7\xE3o.`,searchText:`yesode \u2014 plano de implementa\xE7\xE3o da documenta\xE7\xE3o interna
vers\xE3o: 1.2 \u2014 acesso completo e cria\xE7\xE3o da vm local  
data: 26/12/2026  
classifica\xE7\xE3o: internal / restricted \u2014 engenharia e opera\xE7\xF5es  
escopo: docs/yesode/  
respons\xE1veis propost
# yesode \u2014 plano de implementa\xE7\xE3o da documenta\xE7\xE3o interna

**vers\xE3o:** 1.2 \u2014 acesso completo e cria\xE7\xE3o da vm local  
**data:** 26/12/2026  
**classifica\xE7\xE3o:** internal / restricted \u2014 engenharia e opera\xE7\xF5es  
**escopo:** \`docs/yesode/\`  
**respons\xE1veis propostos:** filipe (engenharia/infraestrutura), davi (revis\xE3o e continuidade)  
**estado:** proposta t\xE9cnica; comandos de acesso recuperados do hist\xF3rico, sem nova conex\xE3o aos hosts nesta revis\xE3o.

## 1. objetivo

criar uma fonte oficial e versionada para operar a infraestrutura da yesode sem depender do hist\xF3rico de conversas do chatgpt, de configura\xE7\xF5es que s\xF3 existem no desktop de um fundador ou de instru\xE7\xF5es dispersas em reposit\xF3rios.

na primeira entrega, um administrador autorizado deve conseguir:

- configurar o ssh em um computador novo e acessar a vps principal com cloudflare access, mfa e chave pessoal.
- conectar-se \xE0 vps dedicada do release agent pelo oci bastion.
- encontrar o ip atual da vm local de build/conting\xEAncia e conectar-se por ssh ou pelo console hyper-v.
- identificar o ambiente correto antes de executar comandos.
- consultar a sa\xFAde dos hosts e dos runners sem modificar produ\xE7\xE3o.
- resolver falhas comuns e acionar o outro administrador em caso de perda de acesso.

a documenta\xE7\xE3o n\xE3o deve conter chaves privadas, senhas, tokens, cookies de access, valores de secrets ou dumps de configura\xE7\xE3o sens\xEDveis. o hist\xF3rico bruto \`yesode.md\` \xE9 fonte de pesquisa privada, n\xE3o material a ser publicado no reposit\xF3rio.

## 2. invent\xE1rio operacional inicial

dados observados no hist\xF3rico at\xE9 24/12/2026. confirmar novamente antes de marcar uma p\xE1gina como validada.

| atributo | produ\xE7\xE3o oci | release agent oci | build/ci local |
|---|---|---|---|
| nome | \`yesode-identity-01\` | \`yesode-release-agent-01\` | \`yesode-ci-local-01\` |
| plataforma | oracle cloud | oracle cloud | hyper-v no desktop windows de filipe |
| sistema observado | ubuntu 24.04.5 lts | ubuntu 22.04.5 lts minimal | ubuntu 24.04.5 lts |
| arquitetura | aarch64 / linux/arm64 | x86_64 / linux/amd64 | x86_64 / linux/amd64 |
| administra\xE7\xE3o | cloudflare access + tunnel + ssh | oci bastion, ssh port forwarding | ssh lan / vmconnect |
| endere\xE7o | \`ssh-identity.yesode.com\` | ipv4 privado hist\xF3rico: \`10.20.1.85\` | dhcp; \xFAltimo ipv4: \`192.168.15.19\` |
| alias ssh | \`yesode-prod\` | \`yesode-release\` (proposto; exige t\xFAnel ativo) | \`yesode-ci\` (proposto) |
| operador | \`filipe\`; davi a validar | \`ubuntu\` (validado historicamente) | \`filipe\` |
| servi\xE7o | identity e servi\xE7os de produ\xE7\xE3o aprovados | \`yesode-release-agent\` | \`yesode-runner\` |
| fun\xE7\xE3o | runtime e deploy de servi\xE7os | orquestra\xE7\xE3o e valida\xE7\xE3o de releases; ci/cd centralizado futuro | build, testes, desenvolvimento e conting\xEAncia |
| \xFAltima evid\xEAncia relevante | login 24/12, 02:34 utc | login e doctor ok, 22/12 | login 24/12, 02:47 utc |

**s\xE3o tr\xEAs m\xE1quinas distintas.** a vm local n\xE3o hospeda a inst\xE2ncia oficial do release agent. foi criada como alternativa para executar builds e jobs quando os minutos do github actions ficaram indispon\xEDveis. a segunda vps oci foi criada para o release agent e deve permanecer dedicada \xE0 cadeia de release.

### 2.1. topologia atual e objetivo

\`\`\`mermaid
flowchart lr
    a["administrador"]
    cf["cloudflare access + tunnel"]
    b["oci bastion"]
    p["oci: yesode-identity-01"]
    r["oci: yesode-release-agent-01"]
    w["desktop / hyper-v"]
    v["yesode-ci-local-01"]
    gh["github"]
    o["oci object storage / ghcr"]
    a -->|"ssh yesode-prod"| cf --> p
    a -->|"sess\xE3o ssh tempor\xE1ria"| b --> r
    w -->|"vmconnect / ssh lan"| v
    gh -->|"ci e manifests existentes"| o
    v -.->|"build local / conting\xEAncia"| o
    o -->|"artefatos candidatos"| r
    gh -.->|"meta: merge dispara fluxo diretamente"| r
    r -.->|"promo\xE7\xE3o verificada e aprovada"| p
\`\`\`

a meta \xE9 centralizar o ci/cd no release agent, detectar altera\xE7\xF5es do github diretamente e eliminar a depend\xEAncia obrigat\xF3ria do desktop e dos minutos de runners hospedados. no modelo vigente no hist\xF3rico, o agente valida candidatos produzidos pelo ci, incluindo transporte oci e verifica\xE7\xF5es independentes. evoluir para builds completos e deploy a partir do merge \xE9 trabalho futuro, n\xE3o capacidade j\xE1 homologada.

**decis\xE3o de calend\xE1rio:** preservar a vps dedicada at\xE9 janeiro de 2027; continuar desenvolvimento e valida\xE7\xE3o local at\xE9 l\xE1. a promo\xE7\xE3o automatizada depende dos controles de seguran\xE7a, testes e capacidade.

## 3. estrutura proposta

manter os nomes de arquivos, caminhos, identificadores e exemplos t\xE9cnicos em ingl\xEAs. texto operacional em portugu\xEAs, direto e sequencial. usar os adrs e runbooks existentes por refer\xEAncia, sem duplicar regras de cada produto.

\`\`\`text
docs/
\u251C\u2500\u2500 adr/                              # preservar adrs existentes
\u251C\u2500\u2500 runbooks/                         # preservar runbooks de produto
\u2514\u2500\u2500 yesode/
    \u251C\u2500\u2500 readme.md                     # \xEDndice e acesso r\xE1pido
    \u251C\u2500\u2500 implementation-plan.md        # este plano
    \u251C\u2500\u2500 infrastructure/
    \u2502   \u251C\u2500\u2500 overview.md               # invent\xE1rio e topologia
    \u2502   \u251C\u2500\u2500 production-oci.md          # vps principal e ssh
    \u2502   \u251C\u2500\u2500 release-agent-oci.md       # vps dedicada, bastion e servi\xE7o
    \u2502   \u251C\u2500\u2500 local-ci-hyperv.md         # vm local, ssh e vmconnect
    \u2502   \u2514\u2500\u2500 network.md                # dns, access, switches e limites de exposi\xE7\xE3o
    \u251C\u2500\u2500 operations/
    \u2502   \u251C\u2500\u2500 access-management.md       # onboarding, revoga\xE7\xE3o, fingerprints
    \u2502   \u251C\u2500\u2500 health-checks.md            # diagn\xF3stico somente leitura
    \u2502   \u251C\u2500\u2500 release-process.md          # build, verifica\xE7\xE3o, aprova\xE7\xE3o e rollback
    \u2502   \u251C\u2500\u2500 backup-restore.md            # refer\xEAncia a scripts + testes de restaura\xE7\xE3o
    \u2502   \u2514\u2500\u2500 incident-response.md        # perda de acesso e escalonamento
    \u251C\u2500\u2500 templates/
    \u2502   \u251C\u2500\u2500 ssh-config.example         # sem material criptogr\xE1fico
    \u2502   \u251C\u2500\u2500 runbook-template.md
    \u2502   \u2514\u2500\u2500 access-validation.md
    \u2514\u2500\u2500 changelog.md
\`\`\`

destino recomendado: reposit\xF3rio privado escolhido como fonte oficial da infraestrutura compartilhada. se a primeira entrega ficar no reposit\xF3rio identity, manter esta \xE1rvore independente do dom\xEDnio identity e referenciar o reposit\xF3rio release agent. n\xE3o criar c\xF3pias divergentes em cada produto. o arquivo atual \xE9 um plano de implementa\xE7\xE3o, n\xE3o a \xE1rvore completa j\xE1 aplicada.

## 4. runbook inicial \u2014 vps principal (oci)

destino futuro: \`infrastructure/production-oci.md\`.

### 4.1. acesso r\xE1pido a partir de uma esta\xE7\xE3o j\xE1 configurada

**windows powershell, linux ou macos:**

\`\`\`bash
ssh yesode-prod
\`\`\`

quando necess\xE1rio, concluir a autentica\xE7\xE3o e mfa no navegador aberto pelo cloudflare access. em seguida, desbloquear a chave ssh local com sua passphrase.

**dentro da vps:**

\`\`\`bash
hostname
whoami
uname -m
\`\`\`

esperado:

\`\`\`text
yesode-identity-01
filipe
aarch64
\`\`\`

para davi, o nome de usu\xE1rio ser\xE1 \`davi\`, quando sua chave e sua pol\xEDtica de acesso estiverem validadas.

**pare** se o hostname ou a arquitetura divergirem. n\xE3o execute deploy, migra\xE7\xE3o, limpeza de disco ou comandos administrativos antes de identificar o ambiente.

### 4.2. configurar um windows novo

1. abrir powershell.
2. verificar os clientes instalados:

\`\`\`powershell
get-command ssh -erroraction silentlycontinue
get-command cloudflared -erroraction silentlycontinue
\`\`\`

3. se o openssh client estiver ausente, instalar pelo recurso opcional do windows (powershell elevado):

\`\`\`powershell
add-windowscapability -online -name openssh.client~~~~0.0.1.0
\`\`\`

4. se o \`cloudflared\` estiver ausente:

\`\`\`powershell
winget install --id cloudflare.cloudflared -e
\`\`\`

reabrir o powershell e validar \`ssh -v\` e \`cloudflared --version\`.

5. criar a pasta ssh, se necess\xE1rio, e listar apenas os nomes das chaves:

\`\`\`powershell
new-item -itemtype directory -force "$env:userprofile\\.ssh" | out-null
get-childitem "$env:userprofile\\.ssh" -force |
  select-object name, length, lastwritetime
\`\`\`

6. no desktop original, a chave validada era \`~/.ssh/yesode-identity\`. se existir e corresponder \xE0 chave j\xE1 autorizada, pode ser usada nesse dispositivo. **em computador novo, preferir uma nova chave individual**, sem sobrescrever chaves existentes.

\`\`\`powershell
ssh-keygen -t ed25519 -c "filipe-yesode-notebook" -f "$env:userprofile\\.ssh\\yesode-identity-notebook"
ssh-keygen -lf "$env:userprofile\\.ssh\\yesode-identity-notebook.pub"
\`\`\`

definir passphrase exclusiva. compartilhar somente o arquivo \`.pub\` pelo canal interno autenticado e confirmar a fingerprint com o administrador que far\xE1 o cadastro. nunca copiar a chave privada do outro fundador ou expor sua passphrase.

7. editar o arquivo \`config\` sem extens\xE3o, preservando os demais hosts:

\`\`\`powershell
notepad "$env:userprofile\\.ssh\\config"
\`\`\`

configura\xE7\xE3o original recuperada do hist\xF3rico:

\`\`\`ssh-config
host yesode-prod
    hostname ssh-identity.yesode.com
    user filipe
    identityfile ~/.ssh/yesode-identity
    identitiesonly yes
    proxycommand cloudflared access ssh --hostname %h
    serveraliveinterval 30
    serveralivecountmax 3
\`\`\`

no notebook com a nova chave, substituir apenas \`identityfile\` por \`~/.ssh/yesode-identity-notebook\`. para davi, usar \`user davi\` e o caminho da chave pessoal dele. manter o alias e demais par\xE2metros. se o execut\xE1vel n\xE3o for encontrado, usar o caminho real do \`cloudflared\`, respeitando aspas quando houver espa\xE7os.

8. conferir a configura\xE7\xE3o efetiva e conectar:

\`\`\`powershell
ssh -g yesode-prod | select-string 'hostname|user |identityfile|proxycommand'
resolve-dnsname ssh-identity.yesode.com
ssh yesode-prod
\`\`\`

configurar o acesso em linux/macos \xE9 equivalente usando \`~/.ssh/config\`; instalar \`cloudflared\` pelos canais oficiais e ajustar o caminho do execut\xE1vel, se necess\xE1rio.

### 4.3. autorizar uma chave nova (operador existente)

somente um administrador autorizado e com sess\xE3o funcional pode cadastrar a **chave p\xFAblica** em \`authorized_keys\` do usu\xE1rio correto. conferir autoriza\xE7\xE3o e fingerprint por canal independente; n\xE3o colar conte\xFAdo de origem desconhecida.

- validar a identidade da pessoa e do dispositivo.
- fazer backup restrito de \`authorized_keys\` antes de mudar.
- adicionar apenas a linha da chave p\xFAblica acordada, sem substituir as chaves existentes.
- garantir propriedade do usu\xE1rio e permiss\xF5es restritas: diret\xF3rio \`.ssh\` 0700, arquivo \`authorized_keys\` 0600.
- manter a sess\xE3o administrativa antiga aberta; testar uma segunda sess\xE3o com a chave nova.
- validar o acesso e registrar data, operador, dispositivo e fingerprint p\xFAblica. nunca registrar a chave privada.
- revogar somente a chave perdida/comprometida, n\xE3o todas as chaves de uma conta.

caso ningu\xE9m tenha acesso funcional, seguir o procedimento formal de recupera\xE7\xE3o via console oci com conta autorizada. n\xE3o abrir ssh p\xFAblico, habilitar senha em produ\xE7\xE3o ou desabilitar mfa para contornar o problema.

### 4.4. verificar fingerprint do host

na primeira conex\xE3o ou quando houver aviso de altera\xE7\xE3o de chave, comparar a fingerprint apresentada pelo cliente com uma fonte confi\xE1vel (console oci ou administrador conectado anteriormente):

\`\`\`bash
sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
\`\`\`

se n\xE3o coincidir, interromper o acesso. n\xE3o usar \`stricthostkeychecking=no\` nem apagar \`known_hosts\` indiscriminadamente. em caso de reinstala\xE7\xE3o leg\xEDtima, registrar a mudan\xE7a e atualizar apenas a entrada do host ap\xF3s valida\xE7\xE3o independente.

### 4.5. diagn\xF3stico somente leitura da produ\xE7\xE3o

\`\`\`bash
hostname
whoami
uname -m
uptime
free -h
df -h /
sudo systemctl is-active ssh cloudflared docker
sudo docker ps --format 'table {{.names}}\\t{{.status}}\\t{{.ports}}'
sudo ss -lnt
\`\`\`

se necess\xE1rio, verificar a configura\xE7\xE3o efetiva (sem arquivos de segredo):

\`\`\`bash
sudo sshd -t | grep -e '^(permitrootlogin|passwordauthentication|pubkeyauthentication|maxauthtries|loglevel) '
sudo systemctl status yesode-ipv6-firewall --no-pager
sudo iptables -s docker-user
\`\`\`

expectativa hist\xF3rica: root ssh negado, senha negada, autentica\xE7\xE3o por chave, \`maxauthtries 4\`, log verbose; firewall ipv6 e controles docker configurados. confirmar sem alterar o host. a pol\xEDtica do cloudflare e as regras oci tamb\xE9m precisam ser revisadas separadamente; n\xE3o inferir a aus\xEAncia de exposi\xE7\xE3o apenas dos comandos acima.

### 4.6. diret\xF3rios operacionais hist\xF3ricos

| caminho | finalidade |
|---|---|
| \`/opt/yesode/infrastructure\` | infraestrutura e compose |
| \`/opt/yesode/releases/identity\` | artefatos e manifests de release |
| \`/opt/yesode/scripts\` | scripts operacionais |
| \`/opt/yesode/services/identity\` | defini\xE7\xF5es e arquivos do servi\xE7o |
| \`/etc/yesode/identity\` | configura\xE7\xE3o de produ\xE7\xE3o |
| \`/etc/yesode/secrets\` | segredos de runtime; acesso restrito |
| \`/etc/yesode/backup\` | configura\xE7\xE3o de backup |
| \`/var/lib/yesode/identity\` | dados persistentes |
| \`/var/backups/yesode\` | backups locais e evid\xEAncias |

os caminhos espec\xEDficos do compose/release variaram durante testes e deploys manuais. n\xE3o escolher uma vers\xE3o pela data do diret\xF3rio; validar o release ativo e a vers\xE3o aprovada antes de usar scripts.

## 5. runbook inicial \u2014 vm local de build e conting\xEAncia (hyper-v)

destino futuro: \`infrastructure/local-ci-hyperv.md\`.

### 5.0. criar a vm do zero \u2014 passo a passo

**somente para uma vm nova.** se a vm ou o vhdx existir, n\xE3o sobrescrever; seguir 5.1. todos os comandos windows desta se\xE7\xE3o s\xE3o executados no desktop/notebook que hospedar\xE1 o hyper-v, em powershell elevado. n\xE3o afetam a oci.

#### passo 1 \u2014 habilitar hyper-v

~~~powershell
get-windowsoptionalfeature -online -featurename microsoft-hyper-v-all
get-ciminstance win32_computersystem | select-object hypervisorpresent, totalphysicalmemory
get-ciminstance win32_processor | select-object name, numberoflogicalprocessors
get-volume -driveletter d
~~~

se desabilitado, executar:

~~~powershell
enable-windowsoptionalfeature -online -featurename microsoft-hyper-v -all
~~~

salvar o trabalho e reiniciar quando solicitado. depois:

~~~powershell
get-windowsoptionalfeature -online -featurename microsoft-hyper-v-all
get-ciminstance win32_computersystem | select-object hypervisorpresent
get-service vmms, vmcompute, hns
get-vmswitch
~~~

esperado: enabled, hypervisorpresent true. se n\xE3o houver unidade d:, escolher outro volume com espa\xE7o suficiente e ajustar a vari\xE1vel base. verificar suporte da edi\xE7\xE3o windows e virtualiza\xE7\xE3o no firmware.

#### passo 2 \u2014 iso e pastas

~~~powershell
$base = "d:\\yesode\\infrastructure"
new-item -itemtype directory -force -path "$base\\iso","$base\\virtual-machines" | out-null
~~~

baixar ubuntu server 24.04 lts **amd64** em https://releases.ubuntu.com/24.04/ e salvar a iso em d:\\yesode\\infrastructure\\iso. baixar a lista sha256sums da mesma release, verificar sua assinatura segundo a documenta\xE7\xE3o ubuntu e comparar com:

~~~powershell
$iso = get-childitem "$base\\iso" -filter "ubuntu-24.04*-live-server-amd64.iso" |
  sort-object lastwritetime -descending | select-object -first 1
if (-not $iso) { throw "iso nao encontrada" }
get-filehash -algorithm sha256 -path $iso.fullname
~~~

n\xE3o prosseguir se o hash n\xE3o corresponder.

#### passo 3 \u2014 criar a vm generation 2

perfil inicial proposto: 4 vcpus, ram din\xE2mica 4/4/12 gb, disco vhdx din\xE2mico com limite de 80 gb. o desktop original foi posteriormente ajustado e os logs confirmaram 16 vcpus e ram din\xE2mica 8/16/24 gb. n\xE3o aplicar a configura\xE7\xE3o maior automaticamente ao notebook.

~~~powershell
& {
    $erroractionpreference = "stop"
    $vm = "yesode-ci-local-01"
    $base = "d:\\yesode\\infrastructure"
    $vmpath = join-path "$base\\virtual-machines" $vm
    $vhdpath = join-path $vmpath "$vm.vhdx"
    $iso = get-childitem "$base\\iso" -filter "ubuntu-24.04*-live-server-amd64.iso" |
      sort-object lastwritetime -descending | select-object -first 1

    if (-not $iso) { throw "iso nao encontrada" }
    if ((get-vm -name $vm -erroraction silentlycontinue) -or (test-path $vhdpath)) {
        throw "vm ou vhdx ja existe. nao sobrescrever."
    }

    $switch = "default switch"
    if (-not (get-vmswitch -name $switch -erroraction silentlycontinue)) {
        throw "escolher um switch hyper-v autorizado antes de continuar."
    }

    new-item -itemtype directory -path $vmpath -force | out-null
    new-vm -name $vm -generation 2 -memorystartupbytes 4gb -newvhdpath $vhdpath -newvhdsizebytes 80gb -path $vmpath -switchname $switch
    set-vmprocessor -vmname $vm -count 4
    set-vmmemory -vmname $vm -dynamicmemoryenabled $true -minimumbytes 4gb -startupbytes 4gb -maximumbytes 12gb -buffer 20
    set-vm -name $vm -automaticcheckpointsenabled $false -automaticstartaction nothing -automaticstopaction shutdown
    add-vmdvddrive -vmname $vm -path $iso.fullname
    $dvd = get-vmdvddrive -vmname $vm
    set-vmfirmware -vmname $vm -enablesecureboot on -secureboottemplate microsoftueficertificateauthority -firstbootdevice $dvd
    get-vm -name $vm
}
~~~

#### passo 4 \u2014 instalar ubuntu

~~~powershell
start-vm -name "yesode-ci-local-01"
vmconnect.exe localhost yesode-ci-local-01
~~~

no instalador ubuntu server:

1. selecionar idioma/teclado e instala\xE7\xE3o ubuntu server.
2. usar dhcp e confirmar acesso ao mirror.
3. selecionar disco virtual de 80 gb, conferindo que est\xE1 dentro da vm.
4. hostname: **yesode-ci-local-01**; usu\xE1rio: **filipe**; senha forte e individual.
5. marcar install openssh server. n\xE3o selecionar servi\xE7os opcionais desnecess\xE1rios.
6. concluir instala\xE7\xE3o e reiniciar; se necess\xE1rio, desligar normalmente e ejetar a iso. na vm desligada:

~~~powershell
$vm = "yesode-ci-local-01"
set-vmdvddrive -vmname $vm -path $null
set-vmfirmware -vmname $vm -firstbootdevice (get-vmharddiskdrive -vmname $vm | select-object -first 1)
start-vm -name $vm
vmconnect.exe localhost $vm
~~~

#### passo 5 \u2014 configurar ubuntu e ssh (console da vm)

~~~bash
hostname
whoami
uname -m
ip -br -4 addr
ip route
df -h /
free -h
sudo apt update
sudo apt upgrade
sudo apt install -y openssh-server ca-certificates curl git jq unzip
sudo systemctl enable --now ssh
~~~

no windows, descobrir e testar o ip pelo passo 5.1. para criar chave exclusiva da vm, sem sobrescrever existente:

~~~powershell
ssh-keygen -t ed25519 -c "filipe-yesode-ci-local" -f "$home\\.ssh\\yesode-ci-local"
get-content "$home\\.ssh\\yesode-ci-local.pub"
~~~

conferir a fingerprint pelo vmconnect e cadastrar apenas a chave p\xFAblica no usu\xE1rio filipe seguindo 4.3, desta vez na vm local. testar em segunda sess\xE3o:

~~~powershell
ssh -i "$home\\.ssh\\yesode-ci-local" -o identitiesonly=yes filipe@ip_atual
~~~

n\xE3o desabilitar senha antes de validar a chave e o console de recupera\xE7\xE3o.

#### passo 6 \u2014 instalar docker na vm rec\xE9m-criada

para vm existente, revisar pacotes, imagens e volumes; n\xE3o reinstalar desnecessariamente.

~~~bash
sudo apt update
sudo apt install -y ca-certificates curl git jq unzip
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fssl https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc

# ubuntu 24.04 lts (noble). verificar /etc/os-release antes de prosseguir.
sudo tee /etc/apt/sources.list.d/docker.sources >/dev/null <<docker_apt
types: deb
uris: https://download.docker.com/linux/ubuntu
suites: noble
components: stable
architectures: $(dpkg --print-architecture)
signed-by: /etc/apt/keyrings/docker.asc
docker_apt

sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin pigz
sudo systemctl enable --now docker
sudo docker version
sudo docker compose version
sudo docker buildx version
sudo docker run --rm hello-world
~~~

o hist\xF3rico usou live-restore e limite de logs json-file (10m/3). em nova vm, ap\xF3s verificar que n\xE3o existe configura\xE7\xE3o necess\xE1ria, documentar esses par\xE2metros no daemon.json; n\xE3o sobrescrever configura\xE7\xF5es de host existente. n\xE3o expor socket docker \xE0 rede.

#### passo 7 \u2014 conta de servi\xE7o e runner github actions (opcional)

~~~bash
getent group docker
id yesode-runner || sudo useradd -m -s /bin/bash yesode-runner
sudo usermod -ag docker yesode-runner
sudo install -d -m 0750 -o yesode-runner -g yesode-runner /opt/yesode/runner
sudo -iu yesode-runner
mkdir -p /opt/yesode/runner/actions-runner
cd /opt/yesode/runner/actions-runner
~~~

no github, entrar no reposit\xF3rio privado autorizado \u2192 settings \u2192 actions \u2192 runners \u2192 new self-hosted runner \u2192 linux x64. executar os comandos de download, hash, extra\xE7\xE3o e configura\xE7\xE3o gerados na hora (token tempor\xE1rio, nunca reutilizar o token hist\xF3rico). nome do runner: yesode-ci-local-01. usar diret\xF3rios diferentes para runners de reposit\xF3rios diferentes, como identity e release agent.

ap\xF3s configurar, sair da conta de servi\xE7o:

~~~bash
exit
sudo bash -c 'cd /opt/yesode/runner/actions-runner && ./svc.sh install yesode-runner && ./svc.sh start && ./svc.sh status'
systemctl list-units --all 'actions.runner.*'
~~~

ativar somente se autorizado. conferir no github se o runner aparece registrado, validar workflow controlado. n\xE3o executar c\xF3digo n\xE3o confi\xE1vel nem fornecer segredos de produ\xE7\xE3o.

#### passo 8 \u2014 rede alternativa, somente se o default switch falhar

o hist\xF3rico registrou sobreposi\xE7\xE3o de rede no default switch. inspecionar antes de mudar. se o switch externo autorizado j\xE1 existe:

~~~powershell
get-vmswitch -name "yesode-ci-external"
connect-vmnetworkadapter -vmname "yesode-ci-local-01" -switchname "yesode-ci-external"
vmconnect.exe localhost yesode-ci-local-01
~~~

para criar switch externo num host novo, somente em rede confi\xE1vel e com acesso local (pode derrubar temporariamente a rede windows), conferir o adaptador e substituir ethernet pelo nome real:

~~~powershell
get-netadapter | select-object name, status, interfacedescription
new-vmswitch -name "yesode-ci-external" -netadaptername "ethernet" -allowmanagementos $true
connect-vmnetworkadapter -vmname "yesode-ci-local-01" -switchname "yesode-ci-external"
~~~

manter dhcp. confirmar ip por vmconnect e testar ssh. n\xE3o encaminhar porta 22 pelo roteador. se falhar, retornar ao switch anterior com acesso local.

#### passo 9 \u2014 checklist

- [ ] ubuntu 24.04 lts, hostname correto, x86_64.
- [ ] disco, cpu, mem\xF3ria e rede validados.
- [ ] ssh e vmconnect operacionais.
- [ ] chave individual e fingerprint do host conferida.
- [ ] docker, compose e buildx funcionais.
- [ ] runner registrado e workflow seguro, quando necess\xE1rio.
- [ ] nenhuma credencial de produ\xE7\xE3o na vm.
- [ ] nenhum deploy autom\xE1tico ativado sem aprova\xE7\xE3o.

### 5.1. ligar, descobrir o ip e conectar

no **desktop windows que hospeda o hyper-v**, use powershell com privil\xE9gios necess\xE1rios:

\`\`\`powershell
$vm = "yesode-ci-local-01"
get-vm -name $vm | select-object name, state, uptime
get-vmnetworkadapter -vmname $vm |
  select-object name, switchname, status, ipaddresses
\`\`\`

se estiver desligada:

\`\`\`powershell
start-vm -name "yesode-ci-local-01"
\`\`\`

aguardar ubuntu inicializar e consultar novamente os ips. o \xFAltimo acesso lan verificado usou \`192.168.15.19\`, mas esse endere\xE7o pode mudar ap\xF3s rein\xEDcio ou troca de rede. os ips anteriores 172.30.x.x, 172.27.x.x e 10.231.77.10 foram observados em configura\xE7\xF5es anteriores; n\xE3o assumir que funcionam.

**se o ip n\xE3o aparecer ou a vm estiver inacess\xEDvel**, usar o console no host:

\`\`\`powershell
vmconnect.exe localhost yesode-ci-local-01
\`\`\`

no console ubuntu:

\`\`\`bash
hostname
ip -br -4 addr
ip route
sudo systemctl is-active ssh
\`\`\`

selecionar o endere\xE7o ipv4 da interface de rede da vm, n\xE3o de um bridge docker, loopback ou host windows.

no powershell, substituir pelo ip confirmado:

\`\`\`powershell
$ip = "192.168.15.19" # exemplo: substituir pelo ip atual
test-netconnection -computername $ip -port 22
ssh "filipe@$ip"
\`\`\`

o login hist\xF3rico utilizou senha. recomenda-se migrar a vm para chave exclusiva de ci, sem remover senha antes de confirmar o novo acesso e manter console vmconnect dispon\xEDvel. n\xE3o reutilizar a chave de produ\xE7\xE3o. acesso do notebook fora da lan n\xE3o est\xE1 documentado/validado; n\xE3o publicar a porta 22 no roteador.

### 5.2. alias opcional para acesso local

proposta de configura\xE7\xE3o ap\xF3s cadastrar a chave p\xFAblica exclusiva da vm:

\`\`\`ssh-config
host yesode-ci
    hostname 192.168.15.19
    user filipe
    identityfile ~/.ssh/yesode-ci-local
    identitiesonly yes
    serveraliveinterval 30
    serveralivecountmax 3
\`\`\`

atualizar \`hostname\` sempre que o dhcp mudar. validar a fingerprint da vm pelo vmconnect usando \`sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub\` antes do primeiro acesso ou da troca de ip. n\xE3o confundir a identidade do host com a do roteador ou de outra m\xE1quina que passou a usar o ip antigo.

depois:

\`\`\`powershell
ssh yesode-ci
\`\`\`

dentro da vm:

\`\`\`bash
hostname
whoami
uname -m
\`\`\`

esperado: \`yesode-ci-local-01\`, \`filipe\`, \`x86_64\`.

### 5.3. rede e configura\xE7\xE3o da vm

hist\xF3rico da configura\xE7\xE3o:

- vm gera\xE7\xE3o 2, ubuntu server 24.04 lts, vhdx inicialmente de 80 gb. o perfil de cpu foi alterado durante os testes.
- mem\xF3ria din\xE2mica inicial observada 4/4/12 gb; posteriormente confirmado pelo log 16 vcpus e 8/16/24 gb, buffer 20%. confirmar configura\xE7\xE3o atual antes de replicar.
- vhdx e iso sob \`d:\\yesode\\infrastructure\\\`.
- o default switch apresentou sobreposi\xE7\xE3o com a rede f\xEDsica durante os testes. houve tentativa de nat interno com \`yesode-ci-nat\`.
- a \xFAltima solu\xE7\xE3o registrada utilizou switch externo \`yesode-ci-external\` ligado \xE0 interface ethernet e dhcp; conectividade de sa\xEDda e ssh foram observados ap\xF3s a altera\xE7\xE3o.

confirmar antes de modificar:

\`\`\`powershell
get-vmswitch | select-object name, switchtype, netadapterinterfacedescription
get-vmnetworkadapter -vmname "yesode-ci-local-01" |
  select-object switchname, status, ipaddresses
get-vmmemory -vmname "yesode-ci-local-01"
get-vmharddiskdrive -vmname "yesode-ci-local-01" | select-object path
\`\`\`

n\xE3o recriar switches, aplicar netplan ou alterar ip sem necessidade. essas mudan\xE7as podem desconectar o desktop e a vm. a documenta\xE7\xE3o deve prever rollback pelo vmconnect. para estabilizar o acesso, avaliar reserva dhcp no roteador e confirmar propriedade/autoriza\xE7\xE3o da rede; n\xE3o atribuir endere\xE7o fixo aleat\xF3rio.

### 5.4. github actions runner local e docker

a vm possui conta de servi\xE7o \`yesode-runner\`, com diret\xF3rio \`/opt/yesode/runner\` e acesso ao docker. o usu\xE1rio humano \`filipe\` opera via sudo quando autorizado. o acesso ao socket docker equivale a privil\xE9gio elevado; n\xE3o ampliar o grupo indiscriminadamente.

runners observados historicamente:

- \`actions.runner.yesodedf-release-agent.yesode-ci-local-01.service\`
- \`actions.runner.yesodedf-identity.yesode-ci-local-01.service\`

consultar o estado real:

\`\`\`bash
systemctl list-units --all 'actions.runner.*'
systemctl list-unit-files 'actions.runner.*'
sudo systemctl status actions.runner.yesodedf-release-agent.yesode-ci-local-01.service --no-pager
sudo systemctl status actions.runner.yesodedf-identity.yesode-ci-local-01.service --no-pager
sudo journalctl -u actions.runner.yesodedf-release-agent.yesode-ci-local-01.service -n 30 --no-pager
df -h /
free -h
sudo docker system df
sudo docker buildx ls
\`\`\`

n\xE3o divulgar logs sem revis\xE3o. n\xE3o executar \`docker system prune -a --volumes\`, apagar vhdx, imagens, volumes ou caches para recuperar espa\xE7o sem invent\xE1rio e autoriza\xE7\xE3o. o hist\xF3rico mostrou uso de disco de 81% na vm em 24/12; reavaliar antes de novos builds.

validar no github privado:

- \`https://github.com/yesodedf/release-agent\` \u2192 settings \u2192 actions \u2192 runners.
- \`https://github.com/yesodedf/identity\` \u2192 settings \u2192 actions \u2192 runners.
- confirmar estado online/idle, labels, escopo, servi\xE7o esperado e permiss\xF5es do workflow.
- registrar runners e tokens somente por fluxo oficial autenticado quando necess\xE1rio; n\xE3o reutilizar tokens de registro do hist\xF3rico.

a vm local pode continuar sendo usada para builds e testes autorizados at\xE9 janeiro. n\xE3o confundir os servi\xE7os de runner github actions desta vm com o agente oficial na vps oci. em caso de runner inativo, verificar se a pausa \xE9 intencional antes de iniciar.

## 5a. runbook inicial \u2014 vps dedicada do release agent (oci)

destino futuro: \`infrastructure/release-agent-oci.md\`.

### 5a.1. invent\xE1rio recuperado do hist\xF3rico

| campo | valor hist\xF3rico |
|---|---|
| inst\xE2ncia | \`yesode-release-agent-01\` |
| sistema | ubuntu 22.04.5 lts minimal, amd x86_64 |
| shape planejado | \`vm.standard.e2.1.micro\`, 1 gb ram; confirmar no console |
| bastion | \`yesodereleasebastion\` |
| compartment do bastion | \`yesode-identity-staging\` |
| ip privado do destino | \`10.20.1.85\` |
| porta privada | tcp 22 |
| porta local do t\xFAnel | 2222 |
| usu\xE1rio linux validado | \`ubuntu\` |
| chave local hist\xF3rica | \`~/.ssh/yesode-release-agent\` |
| conta de execu\xE7\xE3o | \`yesode-release-agent\` |

o planejamento original menciona tamb\xE9m \`yesode-release-validation\` como compartment do recurso; confirmar a localiza\xE7\xE3o efetiva da inst\xE2ncia no painel oci. n\xE3o reutilizar ocids de sess\xF5es antigas. o bastion usa sess\xF5es tempor\xE1rias e exige credenciais autorizadas tanto para o t\xFAnel quanto para o host.

### 5a.2. conectar pelo oci bastion (windows)

1. abrir o powershell no computador que possui a chave autorizada.
2. copiar somente a chave p\xFAblica para criar a sess\xE3o:

\`\`\`powershell
get-content "$home\\.ssh\\yesode-release-agent.pub" | set-clipboard
\`\`\`

caso n\xE3o exista, gerar uma chave exclusiva para o novo dispositivo e providenciar o cadastro no servidor por administrador autorizado; a chave de produ\xE7\xE3o n\xE3o \xE9 substituta. n\xE3o enviar a chave privada.

3. acessar oci \u2192 identity & security \u2192 bastion \u2192 \`yesodereleasebastion\` \u2192 sessions \u2192 create session.
4. configurar **ssh port forwarding session**, nome \`yesodereleaseadmin\`, target ip hist\xF3rico \`10.20.1.85\` (confirmar no console), porta 22, ttl at\xE9 180 minutos e a chave p\xFAblica copiada. confirmar que a rede cliente est\xE1 autorizada pela allowlist do bastion.
5. aguardar estado **active**. copiar o novo ssh command gerado pela oci. substituir o placeholder da chave pelo caminho da chave privada correspondente \xE0 sess\xE3o, e a porta local por 2222. preservar o destino e identificador gerados pela oci.

modelo (substituir os placeholders pelo comando da sess\xE3o ativa):

\`\`\`powershell
ssh -i "$home\\.ssh\\yesode-release-agent" -o identitiesonly=yes -o exitonforwardfailure=yes -o serveraliveinterval=30 -n -l 127.0.0.1:2222:10.20.1.85:22 -p 22 session_user@bastion_host
\`\`\`

manter o **primeiro powershell aberto** com o t\xFAnel. em um segundo powershell, executar:

\`\`\`powershell
ssh -i "$home\\.ssh\\yesode-release-agent" -o identitiesonly=yes -o serveraliveinterval=30 -p 2222 ubuntu@127.0.0.1
\`\`\`

se o computador usa chaves diferentes para o bastion e o usu\xE1rio linux, usar a chave correspondente em cada etapa. validar a fingerprint por fonte confi\xE1vel antes de aceitar o host. a primeira sess\xE3o apenas encaminha porta; a segunda abre o shell linux.

### 5a.3. alias opcional e verifica\xE7\xE3o de ambiente

\`\`\`ssh-config
host yesode-release
    hostname 127.0.0.1
    port 2222
    user ubuntu
    identityfile ~/.ssh/yesode-release-agent
    identitiesonly yes
    serveraliveinterval 30
\`\`\`

este alias \xE9 novo; somente funciona enquanto o t\xFAnel correto estiver ativo. n\xE3o conflitar com outro port forward na porta 2222. ap\xF3s conex\xE3o, executar:

\`\`\`bash
hostname
whoami
uname -m
\`\`\`

esperado: \`yesode-release-agent-01\`, \`ubuntu\`, \`x86_64\`. n\xE3o executar os comandos do agente na vps identity ou na vm hyper-v.

### 5a.4. verificar servi\xE7o e pol\xEDtica sem promover releases

\`\`\`bash
test "$(hostname)" = "yesode-release-agent-01" || { echo "wrong host"; exit 1; }
sudo -u yesode-release-agent \\
  /opt/yesode/release-agent/venv/bin/yesode-release-agent \\
  --config /etc/yesode/release-agent/projects.toml doctor
systemctl is-active yesode-release-launcher.socket
systemctl is-enabled yesode-release-agent.timer
sudo grep -e '^[[:space:]]*(promotion_mode|enable_controlled_dispatch|use_systemd_run)[[:space:]]*=' /etc/yesode/release-agent/projects.toml
free -h
df -h /
\`\`\`

o resultado observado em 22/12/2026 foi: \`doctor: ok\`, socket ativo, timer desabilitado, \`use_systemd_run = true\`, \`enable_controlled_dispatch = false\` e \`promotion_mode = "dry_run"\`. n\xE3o interpretar isso como homologa\xE7\xE3o de deploy autom\xE1tico. revisar novamente em janeiro; n\xE3o ligar o timer ou mudar o modo de promo\xE7\xE3o nesta etapa.

diret\xF3rios hist\xF3ricos: \`/opt/yesode/release-agent\` (instala\xE7\xE3o), \`/etc/yesode/release-agent\` (configura\xE7\xE3o), \`/var/lib/yesode/release-tests\` (execu\xE7\xF5es isoladas). n\xE3o exibir arquivos de ambiente/credenciais. o hist\xF3rico registra integra\xE7\xE3o com oci object storage, oci vault hsm, sandbox, manifests e recibos; conferir estado efetivo no retorno em janeiro.

### 5a.5. diagn\xF3stico de conex\xE3o

- sess\xE3o expirada: criar outra sess\xE3o bastion autorizada, copiar seu novo comando, manter t\xFAnel aberto.
- porta 2222 ocupada: identificar o processo; escolher outra porta livre nos dois comandos, nunca terminar processo desconhecido.
- timeout: verificar sess\xE3o active, allowlist, ip privado e rota/nsg de acesso do bastion.
- permission denied: verificar separadamente a chave da sess\xE3o bastion e a chave autorizada do usu\xE1rio linux. n\xE3o habilitar senha ou ip p\xFAblico para contornar.
- encerrar o shell e depois o t\xFAnel ap\xF3s terminar. revogar a sess\xE3o no console se n\xE3o for mais necess\xE1ria.

## 6. opera\xE7\xE3o segura e integra\xE7\xE3o entre os hosts

destino futuro: \`operations/release-process.md\`.

### 6.1. regra de identidade do ambiente

antes de uma a\xE7\xE3o que afete arquivos, imagens ou containers, usar uma guarda expl\xEDcita.

**produ\xE7\xE3o:**

\`\`\`bash
test "$(hostname)" = "yesode-identity-01" && test "$(uname -m)" = "aarch64" || { echo "wrong host"; exit 1; }
\`\`\`

**vps release agent:**

\`\`\`bash
test "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "wrong host"; exit 1; }
\`\`\`

**ci local:**

\`\`\`bash
test "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "wrong host"; exit 1; }
\`\`\`

usar em scripts ou subshell; documentar sa\xEDda e evitar executar no host errado.

### 6.2. princ\xEDpio de entrega \u2014 do fluxo atual ao objetivo

**objetivo futuro:** merge na branch main do github inicia o fluxo no release agent, sem aprova\xE7\xE3o pr\xE9via para iniciar build/testes; a promo\xE7\xE3o \xE0 produ\xE7\xE3o continua condicionada \xE0s pol\xEDticas e \xE0 homologa\xE7\xE3o.

1. detectar o merge por webhook autenticado ou consulta controlada \xE0 api github.
2. fixar commit, aplicar fila persistente e idempot\xEAncia por projeto/vers\xE3o.
3. obter c\xF3digo/artefatos, compilar e testar em executor isolado do agente e das credenciais de assinatura.
4. montar candidato com imagens arm64, sbom, an\xE1lises, manifests e assinaturas; validar recibos e integra\xE7\xE3o hsm.
5. publicar ou promover exclusivamente candidato aprovado, por projeto e ambiente, incluindo verifica\xE7\xE3o no destino, backup, migra\xE7\xE3o, health checks e rollback.
6. medir capacidade da vps antes de executar builds completos: a microinst\xE2ncia historicamente foi planejada para valida\xE7\xF5es leves, n\xE3o compila\xE7\xE3o .net/rust/node, emula\xE7\xE3o arm64 ou builds concorrentes. se insuficiente, manter a vps como orquestrador/validador e usar executor de build separado (vm local at\xE9 evolu\xE7\xE3o de infraestrutura), sem transferir segredos de produ\xE7\xE3o. aprovar custo antes de escalar.

**fluxo provis\xF3rio de build manual at\xE9 janeiro:**

1. desenvolver e testar na m\xE1quina local/vm ci.
2. construir imagens para a arquitetura de produ\xE7\xE3o (\`linux/arm64\`), ainda que o host ci seja amd64; validar configura\xE7\xE3o de builder e suporte da plataforma.
3. fixar vers\xE3o/commit e verificar hashes/assinaturas conforme a pol\xEDtica de release.
4. gerar artefato reproduz\xEDvel, manifesto e evid\xEAncias de testes.
5. aprovar promo\xE7\xE3o manual a produ\xE7\xE3o por pessoa autorizada.
6. transferir artefato pelo canal aprovado; ssh/scp via alias validado foi usado no hist\xF3rico.
7. executar as etapas de backup, migra\xE7\xE3o, deploy e health checks conforme o runbook espec\xEDfico do produto.
8. manter vers\xE3o anterior e plano de rollback testado. confirmar compatibilidade de migra\xE7\xF5es antes de reverter.

exemplo de transporte, somente ap\xF3s aprova\xE7\xE3o e com artefato real:

\`\`\`powershell
# desktop com acesso a ambos os hosts; validar hashes antes e depois.
scp "filipe@ip_atual_da_vm:~/artefato_validado" .
scp ".\\artefato_validado" yesode-prod:~/
\`\`\`

o exemplo n\xE3o implanta nem ativa nenhuma vers\xE3o. n\xE3o armazenar credencial de produ\xE7\xE3o na vm de ci por comodidade. a automa\xE7\xE3o futura deve usar credenciais de escopo m\xEDnimo separadas de contas humanas, aprova\xE7\xE3o de ambiente e prote\xE7\xE3o de branches; tratar o runner como ambiente sens\xEDvel.

### 6.3. diagn\xF3stico de falhas

| sintoma | a\xE7\xE3o segura |
|---|---|
| \`ssh: could not resolve hostname yesode-prod\` | verificar arquivo ssh config e \`ssh -g yesode-prod\`. |
| \`cloudflared\` n\xE3o encontrado | instalar/verificar path; reabrir terminal. |
| falha de access/mfa ou token expirado | validar rel\xF3gio, conectividade e pol\xEDtica access; autenticar novamente. |
| erro ssh \`permission denied (publickey)\` | verificar usu\xE1rio, caminho da chave e fingerprint p\xFAblica; confirmar cadastro do dispositivo no servidor. |
| aviso \`remote host identification has changed\` | parar e comparar fingerprint por canal confi\xE1vel. |
| timeout na vm local | confirmar vm ligada, ip atual, switch, rede local e porta 22; usar vmconnect. |
| falha de internet dentro da vm | validar rota, dns e conectividade; n\xE3o alterar a oci. |
| runner offline | consultar servi\xE7o, conectividade e github; verificar se a pausa \xE9 intencional. |
| \`permission denied\` no docker | confirmar usu\xE1rio e pol\xEDtica sudo/conta de servi\xE7o; n\xE3o dar chmod 777 no socket. |
| disco cheio | inventariar consumo, preservar volumes e backups, aprovar limpeza espec\xEDfica. |

comandos de diagn\xF3stico \xFAteis no windows:

\`\`\`powershell
get-date
get-service w32time
resolve-dnsname ssh-identity.yesode.com
ssh -v yesode-prod
\`\`\`

o hist\xF3rico cont\xE9m um incidente causado pelo rel\xF3gio do notebook incorreto. verificar sincroniza\xE7\xE3o antes de alterar certificados, tokens, t\xFAnel ou ssh. revisar sa\xEDda de debug antes de compartilhar; urls de autentica\xE7\xE3o e dados sens\xEDveis n\xE3o pertencem aos tickets.

## 7. gest\xE3o de acessos, continuidade e seguran\xE7a

destino: \`operations/access-management.md\`, \`operations/incident-response.md\` e \`operations/backup-restore.md\`.

### controles obrigat\xF3rios

- contas nominais, chaves exclusivas por pessoa/dispositivo e mfa no cloudflare.
- revisar a aplica\xE7\xE3o access que protege \`ssh-identity.yesode.com\` e o t\xFAnel associado. n\xE3o mudar a rota ssh existente durante ajustes das rotas p\xFAblicas dos produtos.
- inventariar acesso de filipe e davi, testar recovery com o segundo respons\xE1vel e registrar somente metadados p\xFAblicos da chave.
- usar cofre autorizado de segredos para recupera\xE7\xE3o; n\xE3o usar git, chatgpt ou prints como cofre.
- aplicar secret scanning antes de commit; n\xE3o incorporar o hist\xF3rico de conversas, sa\xEDdas completas do terminal ou exports de configura\xE7\xE3o em markdown.
- validar regras oci, firewall ipv4/ipv6, docker e escopo de portas; n\xE3o abrir ingresso ssh p\xFAblico como solu\xE7\xE3o de conting\xEAncia.
- revisar se o runner local deve permanecer ativo; impedir execu\xE7\xE3o de c\xF3digo n\xE3o confi\xE1vel em runners privilegiados e separar workflows de build de autoriza\xE7\xE3o de deploy.
- em perda de dispositivo, revogar sess\xE3o access e chave espec\xEDfica, revisar logs e rotacionar segredos afetados, com administrador autorizado.
- em indisponibilidade total do access, recuperar por console oci autorizado; n\xE3o improvisar bypass.
- documentar backups criptografados, destino fora do host quando aprovado, reten\xE7\xE3o, recupera\xE7\xE3o testada e responsabilidades. n\xE3o afirmar sucesso de restore sem executar teste.

o master plan do identity estabelece custo adicional inicial de r$ 0 na oci atual, teto de r$ 250/m\xEAs para evolu\xE7\xE3o, slo inicial 99,5%, rpo 1 hora e rto 4 horas, estes tr\xEAs objetivos sujeitos \xE0 valida\xE7\xE3o. s\xE3o metas, n\xE3o garantias. a vps do release agent e a vm local n\xE3o constituem redund\xE2ncia de produ\xE7\xE3o da vps identity.

## 8. plano de implementa\xE7\xE3o

### fase 0 \u2014 levantamento e decis\xE3o de fonte oficial (p0)

**respons\xE1vel proposto:** filipe; revis\xE3o davi.

- [ ] escolher reposit\xF3rio privado oficial e confirmar permiss\xE3o dos dois fundadores.
- [ ] criar branch \`docs/yesode-infrastructure\` sem alterar c\xF3digo ou infraestrutura.
- [ ] validar a lista de hosts e quais servi\xE7os est\xE3o em produ\xE7\xE3o.
- [ ] conferir o estado do acesso de davi e do notebook de filipe.
- [ ] conferir a \xFAltima rede da vm e seu ip sem reiniciar ou mudar configura\xE7\xE3o.
- [ ] confirmar vps release agent, compartment, shape, ip privado e estado de bastion sem alterar a configura\xE7\xE3o.
- [ ] classificar informa\xE7\xF5es e estabelecer conven\xE7\xE3o de links e owners.

**aceite:** invent\xE1rio assinado pelos dois respons\xE1veis; lacunas identificadas como pendentes.

### fase 1 \u2014 documenta\xE7\xE3o de acesso (p0)

- [ ] gerar \`readme.md\` (atalhos de acesso, respons\xE1veis, paradas de seguran\xE7a).
- [ ] criar \`infrastructure/overview.md\`, \`production-oci.md\`, \`release-agent-oci.md\`, \`local-ci-hyperv.md\`, \`network.md\` a partir das se\xE7\xF5es 2, 4, 5 e 5a deste plano.
- [ ] criar \`templates/ssh-config.example\` com placeholders de chaves locais e ip da vm.
- [ ] criar \`operations/access-management.md\` e checklist de onboarding.
- [ ] testar \`ssh yesode-prod\`, acesso por bastion \xE0 vps release agent e acesso local em uma esta\xE7\xE3o j\xE1 configurada.
- [ ] testar onboarding de um computador novo e acesso de davi, com chave pr\xF3pria.
- [ ] verificar fingerprints por uma segunda fonte confi\xE1vel.

**aceite:** operador autorizado sem hist\xF3rico pr\xE9vio consegue seguir o runbook; acesso dos dois respons\xE1veis \xE9 confirmado ou a depend\xEAncia fica nominalmente registrada.

### fase 2 \u2014 opera\xE7\xE3o/continuidade (p1)

- [ ] criar \`health-checks.md\`, \`incident-response.md\` e \`backup-restore.md\`.
- [ ] mapear scripts reais do reposit\xF3rio identity: \`infrastructure/production/scripts/backup.sh\`, \`restore.sh\`, \`validate-environment.sh\`, \`migrate.sh\` e \`provision-infra.sh\`. validar vers\xE3o, par\xE2metros e depend\xEAncias; n\xE3o duplicar scripts.
- [ ] mapear logs/status dos servi\xE7os, testes de sa\xFAde e canais de alerta.
- [ ] validar documenta\xE7\xE3o de recupera\xE7\xE3o por console oci e vmconnect sem interromper o servi\xE7o.
- [ ] medir rpo/rto por teste controlado de recupera\xE7\xE3o e registrar desvios.

**aceite:** procedimento de diagn\xF3stico reproduz\xEDvel; recupera\xE7\xE3o e backup possuem evid\xEAncias e pr\xF3ximos passos, sem prometer continuidade n\xE3o medida.

### fase 3 \u2014 release agent (p1; janeiro/2027)

- [ ] criar \`operations/release-process.md\` e linkar os workflows e readme do release agent.
- [ ] conferir runners, labels, permiss\xF5es de reposit\xF3rio, espa\xE7o em disco e arquitetura do builder.
- [ ] validar build, testes, manifesto e artefatos arm64 sem deployment.
- [ ] definir detec\xE7\xE3o de merge no github, fila persistente, executor isolado e promo\xE7\xE3o controlada.
- [ ] medir cpu/ram/disco na vps release agent e aprovar estrat\xE9gia de execu\xE7\xE3o de builds antes de ampliar escopo.
- [ ] definir separa\xE7\xE3o de ambientes, approval gate, segredo de deploy e rollback.
- [ ] validar cen\xE1rio de indisponibilidade do desktop e procedimento manual aprovado.
- [ ] somente ap\xF3s aprova\xE7\xE3o, planejar ativa\xE7\xE3o de automa\xE7\xE3o de produ\xE7\xE3o.

**aceite:** candidato constru\xEDdo e validado localmente; nenhuma promo\xE7\xE3o autom\xE1tica foi habilitada sem decis\xE3o expl\xEDcita.

### fase 4 \u2014 revis\xE3o e manuten\xE7\xE3o (p1)

- [ ] revisar pr exclusivamente documental.
- [ ] executar lint de markdown, links relativos, verifica\xE7\xE3o de snippets e secret scanning no diff.
- [ ] marcar p\xE1ginas com owner, \xFAltima valida\xE7\xE3o, estado e pr\xF3xima revis\xE3o.
- [ ] publicar na branch padr\xE3o somente ap\xF3s revis\xE3o.
- [ ] atualizar changelog e incluir manuten\xE7\xE3o documental na definition of done de altera\xE7\xF5es de infraestrutura.

**aceite:** links resolvem, nenhuma credencial detectada, instru\xE7\xF5es validadas, revis\xE3o de outro fundador registrada.

## 9. padr\xE3o de runbooks e definition of done

cada runbook deve conter:

\`\`\`text
title:
owner:
last validated (utc):
status: draft | validated | needs review
environment:
prerequisites:
expected output:
steps:
stop conditions:
troubleshooting:
recovery / rollback:
related adrs and services:
\`\`\`

- [ ] cada comando identifica onde executar: desktop, vm local, oci identity ou oci release agent.
- [ ] comandos de leitura e comandos que modificam estado est\xE3o claramente separados.
- [ ] hosts, portas, ips e usu\xE1rios conferidos; par\xE2metros din\xE2micos identificados.
- [ ] chaves privadas, senhas, tokens e urls de autentica\xE7\xE3o ausentes.
- [ ] links para scripts existentes e refer\xEAncia a vers\xE3o aprovada.
- [ ] acesso do segundo respons\xE1vel validado.
- [ ] procedimentos de recupera\xE7\xE3o registrados e testados em condi\xE7\xF5es seguras.
- [ ] revis\xE3o humana e aprova\xE7\xE3o do pr.

## 10. pend\xEAncias expl\xEDcitas

| prioridade | pendente | condi\xE7\xE3o de fechamento |
|---|---|---|
| p0 | ssh do notebook de filipe | chave exclusiva registrada, access/mfa e login bem-sucedidos. o hist\xF3rico de 24/12 indicou que o alias n\xE3o estava configurado no notebook. |
| p0 | acesso de davi | teste de access + ssh por chave pr\xF3pria e sudo conforme autoriza\xE7\xE3o; n\xE3o presumir que o cadastro est\xE1 conclu\xEDdo. |
| p0 | fonte oficial privada | confirmar reposit\xF3rio e acessos dos respons\xE1veis. |
| p0 | fingerprints dos hosts | conferir por console/administrador confi\xE1vel e registrar em local restrito. |
| p0 | bastion do release agent | confirmar sess\xE3o nova, chave e acesso aos dois hosts oci separadamente. |
| p1 | capacidade da vps release agent | medir recursos e validar onde builds ser\xE3o executados sem comprometer o agente. |
| p1 | estado do switch e ip da vm | validar o switch ativo e definir descoberta/reserva dhcp. |
| p1 | ssh da vm local por chave | testar caminho independente da produ\xE7\xE3o antes de desabilitar senha. |
| p1 | capacidade e disponibilidade do runner | rever disco, processo de recupera\xE7\xE3o e escopo de credenciais antes de janeiro. |
| p1 | backup e continuidade da oci | testar restaura\xE7\xE3o, medir rpo/rto e avaliar custo sem ultrapassar teto aprovado. |

## 11. refer\xEAncias e rastreabilidade

fontes privadas: hist\xF3rico consolidado \`yesode.md\` (exporta\xE7\xE3o de 24/12/2026), conversas **hospedagem de api banco e front-end** (conversa 27) e **verificar hyperv** (conversa 30). buscar pelos literais \`host yesode-prod\`, \`proxycommand cloudflared access ssh --hostname %h\`, \`yesode-ci-local-01\`, \`yesode-ci-external\`, \`actions.runner.yesodedf-release-agent\` \`192.168.15.19\`, \`yesodereleasebastion\`, \`yesode-release-agent-01\`, \`10.20.1.85\`, \`promotion_mode = "dry_run"\` e a conversa de 24/12 \xE0s 01:30 sobre a arquitetura definitiva. a conversa original indicada pelo usu\xE1rio: https://chatgpt.com/c/6b209836-75fc-83e8-8f03-3e2ec80f018e (privada). os logs comprovam acessos hist\xF3ricos, n\xE3o o estado nesta data.

documenta\xE7\xE3o oficial consultada para os procedimentos propostos:

- cloudflare: conex\xE3o ssh com cloudflared no cliente \u2014 https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/use-cases/ssh/ssh-cloudflared-authentication/
- docker: https://docs.docker.com/engine/install/ubuntu/
- github: https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/add-runners
- microsoft learn: https://learn.microsoft.com/en-us/powershell/module/hyper-v/set-vmfirmware
- microsoft learn: https://learn.microsoft.com/en-us/powershell/module/hyper-v/set-vmmemory
- ubuntu: https://releases.ubuntu.com/24.04/
- oci: cria\xE7\xE3o de sess\xE3o de port forwarding \u2014 https://docs.oracle.com/en-us/iaas/content/bastion/tasks/create-session-port-forwarding.htm
- oci: conex\xE3o a sess\xE3o de port forwarding \u2014 https://docs.oracle.com/en-us/iaas/content/bastion/tasks/connect-port-forwarding.htm
- microsoft learn: get-vmnetworkadapter \u2014 https://learn.microsoft.com/en-us/powershell/module/hyper-v/get-vmnetworkadapter
- microsoft learn: diagn\xF3stico de ip ausente no get-vmnetworkadapter \u2014 https://learn.microsoft.com/pt-br/troubleshoot/windows-server/virtualization/get-vmnetworkadapter-doesnt-report-ip-addresses

**limite desta entrega:** nenhum login, altera\xE7\xE3o de dns, firewall, runner, release, credencial, configura\xE7\xE3o de ssh ou push foi executado. o estado do ambiente deve ser validado pelos respons\xE1veis. as instru\xE7\xF5es de onboarding, alias local, processos e estrutura de diret\xF3rios novos s\xE3o propostas para implementa\xE7\xE3o.
`,headings:[{level:2,text:"1. Objetivo",id:"1-objetivo"},{level:2,text:"2. Invent\xE1rio operacional inicial",id:"2-inventario-operacional-inicial"},{level:3,text:"2.1. Topologia atual e objetivo",id:"2-1-topologia-atual-e-objetivo"},{level:2,text:"3. Estrutura proposta",id:"3-estrutura-proposta"},{level:2,text:"4. Runbook inicial \u2014 VPS principal (OCI)",id:"4-runbook-inicial-vps-principal-oci"},{level:3,text:"4.1. Acesso r\xE1pido a partir de uma esta\xE7\xE3o j\xE1 configurada",id:"4-1-acesso-rapido-a-partir-de-uma-estacao-ja-configurada"},{level:3,text:"4.2. Configurar um Windows novo",id:"4-2-configurar-um-windows-novo"},{level:3,text:"4.3. Autorizar uma chave nova (operador existente)",id:"4-3-autorizar-uma-chave-nova-operador-existente"},{level:3,text:"4.4. Verificar fingerprint do host",id:"4-4-verificar-fingerprint-do-host"},{level:3,text:"4.5. Diagn\xF3stico somente leitura da produ\xE7\xE3o",id:"4-5-diagnostico-somente-leitura-da-producao"},{level:3,text:"4.6. Diret\xF3rios operacionais hist\xF3ricos",id:"4-6-diretorios-operacionais-historicos"},{level:2,text:"5. Runbook inicial \u2014 VM local de build e conting\xEAncia (Hyper-V)",id:"5-runbook-inicial-vm-local-de-build-e-contingencia-hyper-v"},{level:3,text:"5.0. Criar a VM do zero \u2014 passo a passo",id:"5-0-criar-a-vm-do-zero-passo-a-passo"},{level:3,text:"5.1. Ligar, descobrir o IP e conectar",id:"5-1-ligar-descobrir-o-ip-e-conectar"},{level:3,text:"5.2. Alias opcional para acesso local",id:"5-2-alias-opcional-para-acesso-local"},{level:3,text:"5.3. Rede e configura\xE7\xE3o da VM",id:"5-3-rede-e-configuracao-da-vm"},{level:3,text:"5.4. GitHub Actions Runner local e Docker",id:"5-4-github-actions-runner-local-e-docker"},{level:2,text:"5A. Runbook inicial \u2014 VPS dedicada do Release Agent (OCI)",id:"5a-runbook-inicial-vps-dedicada-do-release-agent-oci"},{level:3,text:"5A.1. Invent\xE1rio recuperado do hist\xF3rico",id:"5a-1-inventario-recuperado-do-historico"},{level:3,text:"5A.2. Conectar pelo OCI Bastion (Windows)",id:"5a-2-conectar-pelo-oci-bastion-windows"},{level:3,text:"5A.3. Alias opcional e verifica\xE7\xE3o de ambiente",id:"5a-3-alias-opcional-e-verificacao-de-ambiente"},{level:3,text:"5A.4. Verificar servi\xE7o e pol\xEDtica sem promover releases",id:"5a-4-verificar-servico-e-politica-sem-promover-releases"},{level:3,text:"5A.5. Diagn\xF3stico de conex\xE3o",id:"5a-5-diagnostico-de-conexao"},{level:2,text:"6. Opera\xE7\xE3o segura e integra\xE7\xE3o entre os hosts",id:"6-operacao-segura-e-integracao-entre-os-hosts"},{level:3,text:"6.1. Regra de identidade do ambiente",id:"6-1-regra-de-identidade-do-ambiente"},{level:3,text:"6.2. Princ\xEDpio de entrega \u2014 do fluxo atual ao objetivo",id:"6-2-principio-de-entrega-do-fluxo-atual-ao-objetivo"},{level:3,text:"6.3. Diagn\xF3stico de falhas",id:"6-3-diagnostico-de-falhas"},{level:2,text:"7. Gest\xE3o de acessos, continuidade e seguran\xE7a",id:"7-gestao-de-acessos-continuidade-e-seguranca"},{level:3,text:"Controles obrigat\xF3rios",id:"controles-obrigatorios"},{level:2,text:"8. Plano de implementa\xE7\xE3o",id:"8-plano-de-implementacao"},{level:3,text:"Fase 0 \u2014 Levantamento e decis\xE3o de fonte oficial (P0)",id:"fase-0-levantamento-e-decisao-de-fonte-oficial-p0"},{level:3,text:"Fase 1 \u2014 Documenta\xE7\xE3o de acesso (P0)",id:"fase-1-documentacao-de-acesso-p0"},{level:3,text:"Fase 2 \u2014 Opera\xE7\xE3o/continuidade (P1)",id:"fase-2-operacao-continuidade-p1"},{level:3,text:"Fase 3 \u2014 Release Agent (P1; janeiro/2027)",id:"fase-3-release-agent-p1-janeiro-2027"},{level:3,text:"Fase 4 \u2014 Revis\xE3o e manuten\xE7\xE3o (P1)",id:"fase-4-revisao-e-manutencao-p1"},{level:2,text:"9. Padr\xE3o de runbooks e Definition of Done",id:"9-padrao-de-runbooks-e-definition-of-done"},{level:2,text:"10. Pend\xEAncias expl\xEDcitas",id:"10-pendencias-explicitas"},{level:2,text:"11. Refer\xEAncias e rastreabilidade",id:"11-referencias-e-rastreabilidade"}]},{slug:"infrastructure/README",id:"infrastructure-README",title:"Yesode \u2014 Documenta\xE7\xE3o Interna de Infraestrutura e Opera\xE7\xF5es",section:"infrastructure",order:1,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`Classifica\xE7\xE3o: Internal / Restricted \u2014 Engenharia e Opera\xE7\xF5es  
Respons\xE1veis: Filipe Nogueira (engenharia/infraestrutura) \xB7 Davi Ribeiro (revis\xE3o e continuidade)  
\xDAltima atualiza\xE7`,tags:[],sourcePath:"docs/yesode/README.md",kind:"markdown",markdown:"# Yesode \u2014 Documenta\xE7\xE3o Interna de Infraestrutura e Opera\xE7\xF5es\n\n**Classifica\xE7\xE3o:** Internal / Restricted \u2014 Engenharia e Opera\xE7\xF5es  \n**Respons\xE1veis:** Filipe Nogueira (engenharia/infraestrutura) \xB7 Davi Ribeiro (revis\xE3o e continuidade)  \n**\xDAltima atualiza\xE7\xE3o:** 2026-12-27\n\nFonte \xFAnica e versionada para operar os ambientes da Yesode com seguran\xE7a, rastreabilidade e autonomia operacional \u2014 sem depender de hist\xF3ricos de chat ou configura\xE7\xF5es isoladas em esta\xE7\xF5es individuais.\n\n---\n\n## Acesso R\xE1pido\n\n| Ambiente | Hostname | Arquitetura | Alias SSH | Runbook |\n| :--- | :--- | :--- | :--- | :--- |\n| **Produ\xE7\xE3o OCI** | `yesode-identity-01` | `aarch64` (`linux/arm64`) | `ssh yesode-prod` | [production-oci.md](infrastructure/production-oci.md) |\n| **Release Agent OCI** | `yesode-release-agent-01` | `x86_64` (`linux/amd64`) | `ssh yesode-release` *(t\xFAnel Bastion)* | [release-agent-oci.md](infrastructure/release-agent-oci.md) |\n| **VM Build / CI Local** | `yesode-ci-local-01` | `x86_64` (`linux/amd64`) | `ssh yesode-ci` / `vmconnect.exe` | [local-ci-hyperv.md](infrastructure/local-ci-hyperv.md) |\n\n---\n\n## Paradas Obrigat\xF3rias de Seguran\xE7a (STOP)\n\n1. **Identifique o ambiente antes de qualquer a\xE7\xE3o:**\n   - Produ\xE7\xE3o OCI: `hostname` = `yesode-identity-01`, `uname -m` = `aarch64`\n   - Release Agent OCI: `hostname` = `yesode-release-agent-01`, `uname -m` = `x86_64`\n   - CI Local Hyper-V: `hostname` = `yesode-ci-local-01`, `uname -m` = `x86_64`\n   - **PARE** imediatamente se `hostname` ou `uname -m` divergirem do esperado.\n2. **Nunca armazene segredos aqui:** Nenhuma chave privada, senha, token, cookie de Cloudflare Access ou dump de `/etc/yesode/secrets` deve ser commitado.\n3. **Nunca enfraque\xE7a controles para contornar falhas:** N\xE3o abrir porta 22 p\xFAblica, n\xE3o habilitar autentica\xE7\xE3o por senha em produ\xE7\xE3o, n\xE3o desativar MFA e n\xE3o usar `StrictHostKeyChecking=no`.\n\n---\n\n## \xCDndice da Documenta\xE7\xE3o\n\n### Infraestrutura (`infrastructure/`)\n- [overview.md](infrastructure/overview.md) \u2014 Invent\xE1rio de hosts, pap\xE9is, topologia e diret\xF3rios operacionais\n- [production-oci.md](infrastructure/production-oci.md) \u2014 VPS principal OCI (`yesode-identity-01`), Cloudflare Access + SSH e diagn\xF3stico\n- [release-agent-oci.md](infrastructure/release-agent-oci.md) \u2014 VPS dedicada (`yesode-release-agent-01`), OCI Bastion e valida\xE7\xE3o do agente\n- [local-ci-hyperv.md](infrastructure/local-ci-hyperv.md) \u2014 VM local Hyper-V (`yesode-ci-local-01`), cria\xE7\xE3o, rede, SSH e runners\n- [network.md](infrastructure/network.md) \u2014 DNS, Cloudflare Tunnel/Access, firewalls, switches Hyper-V e redes Docker\n\n### Opera\xE7\xF5es (`operations/`)\n- [access-management.md](operations/access-management.md) \u2014 Onboarding de esta\xE7\xE3o, chaves SSH, fingerprints e revoga\xE7\xE3o\n- [health-checks.md](operations/health-checks.md) \u2014 Diagn\xF3stico somente leitura por ambiente\n- [release-process.md](operations/release-process.md) \u2014 Guardas de host, fluxo manual ARM64, Release Agent e rollback\n- [backup-restore.md](operations/backup-restore.md) \u2014 Scripts oficiais (`Identity` e `Messaging`), Restic/OCI e testes de restaura\xE7\xE3o\n- [incident-response.md](operations/incident-response.md) \u2014 Diagn\xF3stico de falhas, perda de acesso e escalonamento\n\n### Templates e Governan\xE7a\n- [templates/ssh-config.example](templates/ssh-config.example) \u2014 Modelo de `~/.ssh/config` sem material criptogr\xE1fico\n- [templates/runbook-template.md](templates/runbook-template.md) \u2014 Padr\xE3o obrigat\xF3rio para novos runbooks\n- [templates/access-validation.md](templates/access-validation.md) \u2014 Checklist de valida\xE7\xE3o de acesso por operador/dispositivo\n- [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md) \u2014 Plano oficial de implementa\xE7\xE3o desta documenta\xE7\xE3o\n- [CHANGELOG.md](CHANGELOG.md) \u2014 Hist\xF3rico de altera\xE7\xF5es e valida\xE7\xF5es",searchText:"yesode \u2014 documenta\xE7\xE3o interna de infraestrutura e opera\xE7\xF5es\nclassifica\xE7\xE3o: internal / restricted \u2014 engenharia e opera\xE7\xF5es  \nrespons\xE1veis: filipe nogueira (engenharia/infraestrutura) \xB7 davi ribeiro (revis\xE3o e continuidade)  \n\xFAltima atualiza\xE7\n# yesode \u2014 documenta\xE7\xE3o interna de infraestrutura e opera\xE7\xF5es\n\n**classifica\xE7\xE3o:** internal / restricted \u2014 engenharia e opera\xE7\xF5es  \n**respons\xE1veis:** filipe nogueira (engenharia/infraestrutura) \xB7 davi ribeiro (revis\xE3o e continuidade)  \n**\xFAltima atualiza\xE7\xE3o:** 2026-12-27\n\nfonte \xFAnica e versionada para operar os ambientes da yesode com seguran\xE7a, rastreabilidade e autonomia operacional \u2014 sem depender de hist\xF3ricos de chat ou configura\xE7\xF5es isoladas em esta\xE7\xF5es individuais.\n\n---\n\n## acesso r\xE1pido\n\n| ambiente | hostname | arquitetura | alias ssh | runbook |\n| :--- | :--- | :--- | :--- | :--- |\n| **produ\xE7\xE3o oci** | `yesode-identity-01` | `aarch64` (`linux/arm64`) | `ssh yesode-prod` | [production-oci.md](infrastructure/production-oci.md) |\n| **release agent oci** | `yesode-release-agent-01` | `x86_64` (`linux/amd64`) | `ssh yesode-release` *(t\xFAnel bastion)* | [release-agent-oci.md](infrastructure/release-agent-oci.md) |\n| **vm build / ci local** | `yesode-ci-local-01` | `x86_64` (`linux/amd64`) | `ssh yesode-ci` / `vmconnect.exe` | [local-ci-hyperv.md](infrastructure/local-ci-hyperv.md) |\n\n---\n\n## paradas obrigat\xF3rias de seguran\xE7a (stop)\n\n1. **identifique o ambiente antes de qualquer a\xE7\xE3o:**\n   - produ\xE7\xE3o oci: `hostname` = `yesode-identity-01`, `uname -m` = `aarch64`\n   - release agent oci: `hostname` = `yesode-release-agent-01`, `uname -m` = `x86_64`\n   - ci local hyper-v: `hostname` = `yesode-ci-local-01`, `uname -m` = `x86_64`\n   - **pare** imediatamente se `hostname` ou `uname -m` divergirem do esperado.\n2. **nunca armazene segredos aqui:** nenhuma chave privada, senha, token, cookie de cloudflare access ou dump de `/etc/yesode/secrets` deve ser commitado.\n3. **nunca enfraque\xE7a controles para contornar falhas:** n\xE3o abrir porta 22 p\xFAblica, n\xE3o habilitar autentica\xE7\xE3o por senha em produ\xE7\xE3o, n\xE3o desativar mfa e n\xE3o usar `stricthostkeychecking=no`.\n\n---\n\n## \xEDndice da documenta\xE7\xE3o\n\n### infraestrutura (`infrastructure/`)\n- [overview.md](infrastructure/overview.md) \u2014 invent\xE1rio de hosts, pap\xE9is, topologia e diret\xF3rios operacionais\n- [production-oci.md](infrastructure/production-oci.md) \u2014 vps principal oci (`yesode-identity-01`), cloudflare access + ssh e diagn\xF3stico\n- [release-agent-oci.md](infrastructure/release-agent-oci.md) \u2014 vps dedicada (`yesode-release-agent-01`), oci bastion e valida\xE7\xE3o do agente\n- [local-ci-hyperv.md](infrastructure/local-ci-hyperv.md) \u2014 vm local hyper-v (`yesode-ci-local-01`), cria\xE7\xE3o, rede, ssh e runners\n- [network.md](infrastructure/network.md) \u2014 dns, cloudflare tunnel/access, firewalls, switches hyper-v e redes docker\n\n### opera\xE7\xF5es (`operations/`)\n- [access-management.md](operations/access-management.md) \u2014 onboarding de esta\xE7\xE3o, chaves ssh, fingerprints e revoga\xE7\xE3o\n- [health-checks.md](operations/health-checks.md) \u2014 diagn\xF3stico somente leitura por ambiente\n- [release-process.md](operations/release-process.md) \u2014 guardas de host, fluxo manual arm64, release agent e rollback\n- [backup-restore.md](operations/backup-restore.md) \u2014 scripts oficiais (`identity` e `messaging`), restic/oci e testes de restaura\xE7\xE3o\n- [incident-response.md](operations/incident-response.md) \u2014 diagn\xF3stico de falhas, perda de acesso e escalonamento\n\n### templates e governan\xE7a\n- [templates/ssh-config.example](templates/ssh-config.example) \u2014 modelo de `~/.ssh/config` sem material criptogr\xE1fico\n- [templates/runbook-template.md](templates/runbook-template.md) \u2014 padr\xE3o obrigat\xF3rio para novos runbooks\n- [templates/access-validation.md](templates/access-validation.md) \u2014 checklist de valida\xE7\xE3o de acesso por operador/dispositivo\n- [implementation-plan.md](implementation-plan.md) \u2014 plano oficial de implementa\xE7\xE3o desta documenta\xE7\xE3o\n- [changelog.md](changelog.md) \u2014 hist\xF3rico de altera\xE7\xF5es e valida\xE7\xF5es\n",headings:[{level:2,text:"Acesso R\xE1pido",id:"acesso-rapido"},{level:2,text:"Paradas Obrigat\xF3rias de Seguran\xE7a (STOP)",id:"paradas-obrigatorias-de-seguranca-stop"},{level:2,text:"\xCDndice da Documenta\xE7\xE3o",id:"indice-da-documentacao"},{level:3,text:"Infraestrutura (infrastructure/)",id:"infraestrutura-infrastructure"},{level:3,text:"Opera\xE7\xF5es (operations/)",id:"operacoes-operations"},{level:3,text:"Templates e Governan\xE7a",id:"templates-e-governanca"}]},{slug:"infrastructure/local-ci-hyperv",id:"infrastructure-local-ci-hyperv",title:"VM Local de Build e Conting\xEAncia \u2014 Hyper-V (yesode-ci-local-01)",section:"infrastructure",order:40,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`- Title: VM Local de Build e Conting\xEAncia \u2014 Hyper-V (yesode-ci-local-01)
- Owner: Filipe Nogueira
- Last validated (UTC): Pending (evid\xEAncia hist\xF3rica: 2026-12-24 02:47 UTC)
- Stat`,tags:[],sourcePath:"docs/yesode/infrastructure/local-ci-hyperv.md",kind:"markdown",markdown:`# VM Local de Build e Conting\xEAncia \u2014 Hyper-V (\`yesode-ci-local-01\`)

- **Title:** \`VM Local de Build e Conting\xEAncia \u2014 Hyper-V (yesode-ci-local-01)\`
- **Owner:** \`Filipe Nogueira\`
- **Last validated (UTC):** \`Pending (evid\xEAncia hist\xF3rica: 2026-12-24 02:47 UTC)\`
- **Status:** \`Draft\`
- **Environment:** \`Desktop Windows Hyper-V + VM Local (yesode-ci-local-01)\`
- **Prerequisites:** \`Windows 11 Pro com Hyper-V habilitado, Ubuntu Server 24.04 LTS amd64, VMConnect / OpenSSH\`
- **Expected output:** \`Shell autenticado com hostname yesode-ci-local-01, usu\xE1rio filipe e arquitetura x86_64\`
- **Related ADRs and services:** \`Fluxo manual ARM64 at\xE9 janeiro/2027 \xB7 actions.runner.*\`

---

## 1. Ligar, Descobrir o IP e Conectar (VM Existente)

> **Onde executar:** PowerShell no desktop Windows que hospeda o Hyper-V.

\`\`\`powershell
$vm = "yesode-ci-local-01"
Get-VM -Name $vm | Select-Object Name, State, Uptime
Get-VMNetworkAdapter -VMName $vm | Select-Object Name, SwitchName, Status, IPAddresses
\`\`\`

Se estiver desligada:
\`\`\`powershell
Start-VM -Name "yesode-ci-local-01"
\`\`\`

Se o IP n\xE3o aparecer ou houver d\xFAvida, abrir o console local:
\`\`\`powershell
vmconnect.exe localhost yesode-ci-local-01
\`\`\`
E consultar dentro do Ubuntu *(somente leitura)*:
\`\`\`bash
hostname && ip -br -4 addr && ip route && sudo systemctl is-active ssh
\`\`\`

Conectar por SSH usando o IPv4 real da interface de rede da VM (hist\xF3rico recente: \`192.168.15.19\`, sujeito a DHCP):
\`\`\`powershell
$ip = "<IP_ATUAL_DA_VM>"
Test-NetConnection -ComputerName $ip -Port 22
ssh "filipe@$ip"
\`\`\`
*(Ou configurar o alias \`yesode-ci\` com chave exclusiva \`~/.ssh/yesode-ci-local\` conforme [templates/ssh-config.example](../templates/ssh-config.example).)*

---

## 2. Criar a VM do Zero (Somente em M\xE1quina Nova)

> **STOP:** Se a VM ou o VHDX j\xE1 existir, **n\xE3o sobrescrever** \u2014 usar a Se\xE7\xE3o 1.

1. **Habilitar Hyper-V (PowerShell elevado):**
   \`\`\`powershell
   Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All
   # Se desabilitado:
   Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All
   \`\`\`
   Reiniciar se solicitado e confirmar \`HypervisorPresent: True\`, servi\xE7os \`vmms, vmcompute, hns\` e \`Get-VMSwitch\`.
2. **Baixar ISO Ubuntu Server 24.04 LTS \`amd64\`** para \`D:\\Yesode\\infrastructure\\iso\` e conferir \`SHA256SUMS\` com \`Get-FileHash -Algorithm SHA256\`.
3. **Criar VM Generation 2 (perfil inicial 4 vCPUs, RAM 4/4/12 GB, disco 80 GB din\xE2mico; desktop original escalou depois para 16 vCPUs e 8/16/24 GB):**
   \`\`\`powershell
   & {
       $ErrorActionPreference = "Stop"
       $vm = "yesode-ci-local-01"
       $base = "D:\\Yesode\\infrastructure"
       $vmPath = Join-Path "$base\\virtual-machines" $vm
       $vhdPath = Join-Path $vmPath "$vm.vhdx"
       $iso = Get-ChildItem "$base\\iso" -Filter "ubuntu-24.04*-live-server-amd64.iso" |
         Sort-Object LastWriteTime -Descending | Select-Object -First 1
       if (-not $iso) { throw "ISO nao encontrada" }
       if ((Get-VM -Name $vm -ErrorAction SilentlyContinue) -or (Test-Path $vhdPath)) {
           throw "VM ou VHDX ja existe. Nao sobrescrever."
       }
       $switch = "Default Switch"
       if (-not (Get-VMSwitch -Name $switch -ErrorAction SilentlyContinue)) {
           throw "Escolher um switch Hyper-V autorizado antes de continuar."
       }
       New-Item -ItemType Directory -Path $vmPath -Force | Out-Null
       New-VM -Name $vm -Generation 2 -MemoryStartupBytes 4GB -NewVHDPath $vhdPath -NewVHDSizeBytes 80GB -Path $vmPath -SwitchName $switch
       Set-VMProcessor -VMName $vm -Count 4
       Set-VMMemory -VMName $vm -DynamicMemoryEnabled $true -MinimumBytes 4GB -StartupBytes 4GB -MaximumBytes 12GB -Buffer 20
       Set-VM -Name $vm -AutomaticCheckpointsEnabled $false -AutomaticStartAction Nothing -AutomaticStopAction ShutDown
       Add-VMDvdDrive -VMName $vm -Path $iso.FullName
       $dvd = Get-VMDvdDrive -VMName $vm
       Set-VMFirmware -VMName $vm -EnableSecureBoot On -SecureBootTemplate MicrosoftUEFICertificateAuthority -FirstBootDevice $dvd
   }
   \`\`\`
4. **Instalar Ubuntu Server** (hostname \`yesode-ci-local-01\`, usu\xE1rio \`filipe\`, OpenSSH marcado), ejetar ISO ap\xF3s concluir e instalar Docker CE + Compose + Buildx + \`pigz\` + \`jq\`.

---

## 3. Diagn\xF3stico de Runners e Docker (Somente leitura)

> **Onde executar:** Dentro da VM \`yesode-ci-local-01\`.

\`\`\`bash
test "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
systemctl list-units --all 'actions.runner.*'
df -h /
free -h
sudo docker system df
sudo docker buildx ls
\`\`\`

---

## STOP conditions

- **PARE** se o disco \`/\` estiver cr\xEDtico (hist\xF3rico em 24/12 mostrou 81%) sem invent\xE1rio antes de limpar.
- **Nunca** executar \`docker system prune -a --volumes\` sem invent\xE1rio e aprova\xE7\xE3o.
- **Nunca** armazenar segredos de produ\xE7\xE3o ou chaves privadas de produ\xE7\xE3o nesta VM.
- **Nunca** publicar a porta \`22\` no roteador para acesso externo.

---

## Troubleshooting & Recovery

- **Default Switch com sobreposi\xE7\xE3o de rede:** Hist\xF3rico resolveu usando switch externo \`Yesode-CI-External\` ligado \xE0 interface Ethernet (\`New-VMSwitch -Name "Yesode-CI-External" -NetAdapterName "Ethernet" -AllowManagementOS $true\`). Inspecionar antes de alterar e manter \`vmconnect.exe\` como fallback.
- **IP mudou ap\xF3s reboot:** Consultar novamente via \`Get-VMNetworkAdapter\` ou \`vmconnect.exe\` e atualizar \`HostName\` em \`~/.ssh/config\`.`,searchText:`vm local de build e conting\xEAncia \u2014 hyper-v (yesode-ci-local-01)
- title: vm local de build e conting\xEAncia \u2014 hyper-v (yesode-ci-local-01)
- owner: filipe nogueira
- last validated (utc): pending (evid\xEAncia hist\xF3rica: 2026-12-24 02:47 utc)
- stat
# vm local de build e conting\xEAncia \u2014 hyper-v (\`yesode-ci-local-01\`)

- **title:** \`vm local de build e conting\xEAncia \u2014 hyper-v (yesode-ci-local-01)\`
- **owner:** \`filipe nogueira\`
- **last validated (utc):** \`pending (evid\xEAncia hist\xF3rica: 2026-12-24 02:47 utc)\`
- **status:** \`draft\`
- **environment:** \`desktop windows hyper-v + vm local (yesode-ci-local-01)\`
- **prerequisites:** \`windows 11 pro com hyper-v habilitado, ubuntu server 24.04 lts amd64, vmconnect / openssh\`
- **expected output:** \`shell autenticado com hostname yesode-ci-local-01, usu\xE1rio filipe e arquitetura x86_64\`
- **related adrs and services:** \`fluxo manual arm64 at\xE9 janeiro/2027 \xB7 actions.runner.*\`

---

## 1. ligar, descobrir o ip e conectar (vm existente)

> **onde executar:** powershell no desktop windows que hospeda o hyper-v.

\`\`\`powershell
$vm = "yesode-ci-local-01"
get-vm -name $vm | select-object name, state, uptime
get-vmnetworkadapter -vmname $vm | select-object name, switchname, status, ipaddresses
\`\`\`

se estiver desligada:
\`\`\`powershell
start-vm -name "yesode-ci-local-01"
\`\`\`

se o ip n\xE3o aparecer ou houver d\xFAvida, abrir o console local:
\`\`\`powershell
vmconnect.exe localhost yesode-ci-local-01
\`\`\`
e consultar dentro do ubuntu *(somente leitura)*:
\`\`\`bash
hostname && ip -br -4 addr && ip route && sudo systemctl is-active ssh
\`\`\`

conectar por ssh usando o ipv4 real da interface de rede da vm (hist\xF3rico recente: \`192.168.15.19\`, sujeito a dhcp):
\`\`\`powershell
$ip = "<ip_atual_da_vm>"
test-netconnection -computername $ip -port 22
ssh "filipe@$ip"
\`\`\`
*(ou configurar o alias \`yesode-ci\` com chave exclusiva \`~/.ssh/yesode-ci-local\` conforme [templates/ssh-config.example](../templates/ssh-config.example).)*

---

## 2. criar a vm do zero (somente em m\xE1quina nova)

> **stop:** se a vm ou o vhdx j\xE1 existir, **n\xE3o sobrescrever** \u2014 usar a se\xE7\xE3o 1.

1. **habilitar hyper-v (powershell elevado):**
   \`\`\`powershell
   get-windowsoptionalfeature -online -featurename microsoft-hyper-v-all
   # se desabilitado:
   enable-windowsoptionalfeature -online -featurename microsoft-hyper-v -all
   \`\`\`
   reiniciar se solicitado e confirmar \`hypervisorpresent: true\`, servi\xE7os \`vmms, vmcompute, hns\` e \`get-vmswitch\`.
2. **baixar iso ubuntu server 24.04 lts \`amd64\`** para \`d:\\yesode\\infrastructure\\iso\` e conferir \`sha256sums\` com \`get-filehash -algorithm sha256\`.
3. **criar vm generation 2 (perfil inicial 4 vcpus, ram 4/4/12 gb, disco 80 gb din\xE2mico; desktop original escalou depois para 16 vcpus e 8/16/24 gb):**
   \`\`\`powershell
   & {
       $erroractionpreference = "stop"
       $vm = "yesode-ci-local-01"
       $base = "d:\\yesode\\infrastructure"
       $vmpath = join-path "$base\\virtual-machines" $vm
       $vhdpath = join-path $vmpath "$vm.vhdx"
       $iso = get-childitem "$base\\iso" -filter "ubuntu-24.04*-live-server-amd64.iso" |
         sort-object lastwritetime -descending | select-object -first 1
       if (-not $iso) { throw "iso nao encontrada" }
       if ((get-vm -name $vm -erroraction silentlycontinue) -or (test-path $vhdpath)) {
           throw "vm ou vhdx ja existe. nao sobrescrever."
       }
       $switch = "default switch"
       if (-not (get-vmswitch -name $switch -erroraction silentlycontinue)) {
           throw "escolher um switch hyper-v autorizado antes de continuar."
       }
       new-item -itemtype directory -path $vmpath -force | out-null
       new-vm -name $vm -generation 2 -memorystartupbytes 4gb -newvhdpath $vhdpath -newvhdsizebytes 80gb -path $vmpath -switchname $switch
       set-vmprocessor -vmname $vm -count 4
       set-vmmemory -vmname $vm -dynamicmemoryenabled $true -minimumbytes 4gb -startupbytes 4gb -maximumbytes 12gb -buffer 20
       set-vm -name $vm -automaticcheckpointsenabled $false -automaticstartaction nothing -automaticstopaction shutdown
       add-vmdvddrive -vmname $vm -path $iso.fullname
       $dvd = get-vmdvddrive -vmname $vm
       set-vmfirmware -vmname $vm -enablesecureboot on -secureboottemplate microsoftueficertificateauthority -firstbootdevice $dvd
   }
   \`\`\`
4. **instalar ubuntu server** (hostname \`yesode-ci-local-01\`, usu\xE1rio \`filipe\`, openssh marcado), ejetar iso ap\xF3s concluir e instalar docker ce + compose + buildx + \`pigz\` + \`jq\`.

---

## 3. diagn\xF3stico de runners e docker (somente leitura)

> **onde executar:** dentro da vm \`yesode-ci-local-01\`.

\`\`\`bash
test "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "wrong host"; exit 1; }
systemctl list-units --all 'actions.runner.*'
df -h /
free -h
sudo docker system df
sudo docker buildx ls
\`\`\`

---

## stop conditions

- **pare** se o disco \`/\` estiver cr\xEDtico (hist\xF3rico em 24/12 mostrou 81%) sem invent\xE1rio antes de limpar.
- **nunca** executar \`docker system prune -a --volumes\` sem invent\xE1rio e aprova\xE7\xE3o.
- **nunca** armazenar segredos de produ\xE7\xE3o ou chaves privadas de produ\xE7\xE3o nesta vm.
- **nunca** publicar a porta \`22\` no roteador para acesso externo.

---

## troubleshooting & recovery

- **default switch com sobreposi\xE7\xE3o de rede:** hist\xF3rico resolveu usando switch externo \`yesode-ci-external\` ligado \xE0 interface ethernet (\`new-vmswitch -name "yesode-ci-external" -netadaptername "ethernet" -allowmanagementos $true\`). inspecionar antes de alterar e manter \`vmconnect.exe\` como fallback.
- **ip mudou ap\xF3s reboot:** consultar novamente via \`get-vmnetworkadapter\` ou \`vmconnect.exe\` e atualizar \`hostname\` em \`~/.ssh/config\`.
`,headings:[{level:2,text:"1. Ligar, Descobrir o IP e Conectar (VM Existente)",id:"1-ligar-descobrir-o-ip-e-conectar-vm-existente"},{level:2,text:"2. Criar a VM do Zero (Somente em M\xE1quina Nova)",id:"2-criar-a-vm-do-zero-somente-em-maquina-nova"},{level:2,text:"3. Diagn\xF3stico de Runners e Docker (Somente leitura)",id:"3-diagnostico-de-runners-e-docker-somente-leitura"},{level:2,text:"STOP conditions",id:"stop-conditions"},{level:2,text:"Troubleshooting & Recovery",id:"troubleshooting-recovery"}]},{slug:"infrastructure/network",id:"infrastructure-network",title:"Rede, DNS, Access, Switches e Limites de Exposi\xE7\xE3o",section:"infrastructure",order:50,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`- Title: Rede, DNS, Access, Switches e Limites de Exposi\xE7\xE3o
- Owner: Filipe Nogueira (revis\xE3o: Davi Ribeiro)
- Last validated (UTC): Pending
- Status: Draft
- Environment: Cloudfla`,tags:[],sourcePath:"docs/yesode/infrastructure/network.md",kind:"markdown",markdown:"# Rede, DNS, Access, Switches e Limites de Exposi\xE7\xE3o\n\n- **Title:** `Rede, DNS, Access, Switches e Limites de Exposi\xE7\xE3o`\n- **Owner:** `Filipe Nogueira (revis\xE3o: Davi Ribeiro)`\n- **Last validated (UTC):** `Pending`\n- **Status:** `Draft`\n- **Environment:** `Cloudflare, OCI, Docker, Hyper-V`\n- **Prerequisites:** `Acesso autorizado para leitura de DNS/Access/Firewall`\n- **Expected output:** `Mapa claro de exposi\xE7\xE3o p\xFAblica vs. privada e isolamento de redes`\n- **Related ADRs and services:** `ADR-003, ADR-017 \xB7 Identity, Shield, Messaging, Tunnel yesode-prod-01`\n\n---\n\n## 1. Fronteira P\xFAblica (Cloudflare Tunnel + Access)\n\n- **Zero portas p\xFAblicas de SSH/DB/Admin abertas diretamente na VPS OCI.**\n- **Administra\xE7\xE3o SSH:** `ssh-identity.yesode.com` protegida por **Cloudflare Access + MFA** e roteada pelo t\xFAnel `yesode-prod-01` (`cloudflared`).\n- **Regra cr\xEDtica:** Nunca alterar a rota SSH existente durante ajustes de rotas p\xFAblicas de produtos (`identity.yesode.com`, `admin-id.yesode.com`, `security.yesode.com`, `shield.yesode.com`, `messaging.yesode.com`, `fluxo.yesode.com`).\n- **Messaging (Fase 1):** Expor publicamente **apenas** `POST /api/v1/webhooks/resend`; manter `/openapi.json`, `/health/*` e `/api/v1/messages` internos.\n\n---\n\n## 2. Isolamento Interno na VPS `yesode-identity-01`\n\n### Host & Firewall\n- SSH: `PermitRootLogin no`, `PasswordAuthentication no`, `PubkeyAuthentication yes`, `MaxAuthTries 4`, `LogLevel VERBOSE`.\n- Firewall IPv4/IPv6 (`yesode-ipv6-firewall`) + regra `DOCKER-USER` bloqueando acesso ao IMDS da cloud (`169.254.0.0/16`).\n\n### Redes Docker\n| Rede | Escopo | Finalidade |\n| :--- | :--- | :--- |\n| `yesode_identity_edge` | Bridge | Containers expostos localmente em `127.0.0.1:8081..8085` para o `cloudflared` |\n| `yesode_identity_internal` | `--internal` | PostgreSQL (3 bancos), Valkey e comunica\xE7\xE3o interna sem sa\xEDda \xE0 internet |\n| `yesode_identity_kms` | Dedicada | Acesso controlado de `Identity.Server` ao OCI Vault HSM (`sa-saopaulo-1`) |\n| `yesode_messaging_internal` | `--internal` | Postgres 17 + API + Worker + Migrator do Messaging |\n| `yesode_messaging_identity` | Bridge | Comunica\xE7\xE3o S2S exclusiva entre `identity-worker` e `messaging-api` (`127.0.0.1:8090`) |\n| `yesode_messaging_egress` | Bridge | Sa\xEDda HTTPS exclusiva do `messaging-worker` para `api.resend.com` |\n\n---\n\n## 3. Rede do Release Agent e da VM Hyper-V\n\n- **Release Agent (`yesode-release-agent-01`):** Sem IP administrativo direto exposto; acesso exclusivamente via OCI Bastion (`YesodeReleaseBastion`) encaminhando `127.0.0.1:2222 -> 10.20.1.85:22`.\n- **VM Local (`yesode-ci-local-01`):** Conectividade na LAN via switch Hyper-V (`Yesode-CI-External` ap\xF3s conflito hist\xF3rico no `Default Switch`). Proibido encaminhar porta `22` no roteador.\n\n---\n\n## STOP conditions & Troubleshooting\n\n- **PARE** antes de recriar switches Hyper-V ou alterar Netplan sem acesso local (`vmconnect.exe`).\n- N\xE3o inferir aus\xEAncia de exposi\xE7\xE3o apenas por `ss -lnt`; revisar periodicamente pol\xEDticas do Cloudflare Access e Security Lists/NSGs na OCI.",searchText:"rede, dns, access, switches e limites de exposi\xE7\xE3o\n- title: rede, dns, access, switches e limites de exposi\xE7\xE3o\n- owner: filipe nogueira (revis\xE3o: davi ribeiro)\n- last validated (utc): pending\n- status: draft\n- environment: cloudfla\n# rede, dns, access, switches e limites de exposi\xE7\xE3o\n\n- **title:** `rede, dns, access, switches e limites de exposi\xE7\xE3o`\n- **owner:** `filipe nogueira (revis\xE3o: davi ribeiro)`\n- **last validated (utc):** `pending`\n- **status:** `draft`\n- **environment:** `cloudflare, oci, docker, hyper-v`\n- **prerequisites:** `acesso autorizado para leitura de dns/access/firewall`\n- **expected output:** `mapa claro de exposi\xE7\xE3o p\xFAblica vs. privada e isolamento de redes`\n- **related adrs and services:** `adr-003, adr-017 \xB7 identity, shield, messaging, tunnel yesode-prod-01`\n\n---\n\n## 1. fronteira p\xFAblica (cloudflare tunnel + access)\n\n- **zero portas p\xFAblicas de ssh/db/admin abertas diretamente na vps oci.**\n- **administra\xE7\xE3o ssh:** `ssh-identity.yesode.com` protegida por **cloudflare access + mfa** e roteada pelo t\xFAnel `yesode-prod-01` (`cloudflared`).\n- **regra cr\xEDtica:** nunca alterar a rota ssh existente durante ajustes de rotas p\xFAblicas de produtos (`identity.yesode.com`, `admin-id.yesode.com`, `security.yesode.com`, `shield.yesode.com`, `messaging.yesode.com`, `fluxo.yesode.com`).\n- **messaging (fase 1):** expor publicamente **apenas** `post /api/v1/webhooks/resend`; manter `/openapi.json`, `/health/*` e `/api/v1/messages` internos.\n\n---\n\n## 2. isolamento interno na vps `yesode-identity-01`\n\n### host & firewall\n- ssh: `permitrootlogin no`, `passwordauthentication no`, `pubkeyauthentication yes`, `maxauthtries 4`, `loglevel verbose`.\n- firewall ipv4/ipv6 (`yesode-ipv6-firewall`) + regra `docker-user` bloqueando acesso ao imds da cloud (`169.254.0.0/16`).\n\n### redes docker\n| rede | escopo | finalidade |\n| :--- | :--- | :--- |\n| `yesode_identity_edge` | bridge | containers expostos localmente em `127.0.0.1:8081..8085` para o `cloudflared` |\n| `yesode_identity_internal` | `--internal` | postgresql (3 bancos), valkey e comunica\xE7\xE3o interna sem sa\xEDda \xE0 internet |\n| `yesode_identity_kms` | dedicada | acesso controlado de `identity.server` ao oci vault hsm (`sa-saopaulo-1`) |\n| `yesode_messaging_internal` | `--internal` | postgres 17 + api + worker + migrator do messaging |\n| `yesode_messaging_identity` | bridge | comunica\xE7\xE3o s2s exclusiva entre `identity-worker` e `messaging-api` (`127.0.0.1:8090`) |\n| `yesode_messaging_egress` | bridge | sa\xEDda https exclusiva do `messaging-worker` para `api.resend.com` |\n\n---\n\n## 3. rede do release agent e da vm hyper-v\n\n- **release agent (`yesode-release-agent-01`):** sem ip administrativo direto exposto; acesso exclusivamente via oci bastion (`yesodereleasebastion`) encaminhando `127.0.0.1:2222 -> 10.20.1.85:22`.\n- **vm local (`yesode-ci-local-01`):** conectividade na lan via switch hyper-v (`yesode-ci-external` ap\xF3s conflito hist\xF3rico no `default switch`). proibido encaminhar porta `22` no roteador.\n\n---\n\n## stop conditions & troubleshooting\n\n- **pare** antes de recriar switches hyper-v ou alterar netplan sem acesso local (`vmconnect.exe`).\n- n\xE3o inferir aus\xEAncia de exposi\xE7\xE3o apenas por `ss -lnt`; revisar periodicamente pol\xEDticas do cloudflare access e security lists/nsgs na oci.\n",headings:[{level:2,text:"1. Fronteira P\xFAblica (Cloudflare Tunnel + Access)",id:"1-fronteira-publica-cloudflare-tunnel-access"},{level:2,text:"2. Isolamento Interno na VPS yesode-identity-01",id:"2-isolamento-interno-na-vps-yesode-identity-01"},{level:3,text:"Host & Firewall",id:"host-firewall"},{level:3,text:"Redes Docker",id:"redes-docker"},{level:2,text:"3. Rede do Release Agent e da VM Hyper-V",id:"3-rede-do-release-agent-e-da-vm-hyper-v"},{level:2,text:"STOP conditions & Troubleshooting",id:"stop-conditions-troubleshooting"}]},{slug:"infrastructure/overview",id:"infrastructure-overview",title:"Vis\xE3o Geral da Infraestrutura Yesode",section:"infrastructure",order:10,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`- Title: Vis\xE3o Geral da Infraestrutura Yesode
- Owner: Filipe Nogueira (revis\xE3o: Davi Ribeiro)
- Last validated (UTC): Pending (evid\xEAncias hist\xF3ricas at\xE9 2026-12-24)
- Status: Draf`,tags:[],sourcePath:"docs/yesode/infrastructure/overview.md",kind:"markdown",markdown:'# Vis\xE3o Geral da Infraestrutura Yesode\n\n- **Title:** `Vis\xE3o Geral da Infraestrutura Yesode`\n- **Owner:** `Filipe Nogueira (revis\xE3o: Davi Ribeiro)`\n- **Last validated (UTC):** `Pending (evid\xEAncias hist\xF3ricas at\xE9 2026-12-24)`\n- **Status:** `Draft`\n- **Environment:** `Todos (OCI Produ\xE7\xE3o, OCI Release Agent, Hyper-V Local)`\n- **Prerequisites:** `Leitura autorizada do reposit\xF3rio interno`\n- **Expected output:** `Identifica\xE7\xE3o inequ\xEDvoca dos tr\xEAs hosts, suas fun\xE7\xF5es, arquiteturas e topologia`\n- **Related ADRs and services:** `ADR-003, ADR-006, ADR-011, ADR-017 \xB7 Identity, Shield, Messaging, Release Agent`\n\n---\n\n## 1. Invent\xE1rio Operacional\n\n> **Aten\xE7\xE3o:** S\xE3o **tr\xEAs m\xE1quinas distintas**. A VM local (`yesode-ci-local-01`) n\xE3o hospeda o Release Agent oficial nem constitui redund\xE2ncia de produ\xE7\xE3o da VPS Identity (`yesode-identity-01`).\n\n| Atributo | Produ\xE7\xE3o OCI | Release Agent OCI | Build / CI Local |\n| :--- | :--- | :--- | :--- |\n| **Nome** | `yesode-identity-01` | `yesode-release-agent-01` | `yesode-ci-local-01` |\n| **Plataforma** | Oracle Cloud (S\xE3o Paulo) | Oracle Cloud | Hyper-V (Desktop Windows de Filipe) |\n| **SO observado** | Ubuntu 24.04.5 LTS | Ubuntu 22.04.5 LTS Minimal | Ubuntu 24.04.5 LTS |\n| **Arquitetura** | `aarch64` (`linux/arm64`) | `x86_64` (`linux/amd64`) | `x86_64` (`linux/amd64`) |\n| **Administra\xE7\xE3o** | Cloudflare Access + Tunnel + SSH | OCI Bastion (SSH port forwarding) | SSH LAN / `vmconnect.exe` |\n| **Endere\xE7o** | `ssh-identity.yesode.com` | IP privado hist\xF3rico: `10.20.1.85` | DHCP LAN (hist\xF3rico: `192.168.15.19`) |\n| **Alias SSH** | `yesode-prod` | `yesode-release` *(exige t\xFAnel ativo)* | `yesode-ci` *(proposto)* |\n| **Operador** | `filipe` (`davi` a validar) | `ubuntu` | `filipe` |\n| **Servi\xE7o principal** | Identity, Shield e Messaging Fase 1 | `yesode-release-agent` | `yesode-runner` / build local |\n| **Fun\xE7\xE3o** | Runtime e deploy de produ\xE7\xE3o | Orquestra\xE7\xE3o, valida\xE7\xE3o e promo\xE7\xE3o de releases | Build, testes, desenvolvimento e conting\xEAncia |\n\n---\n\n## 2. Topologia Atual e Objetivo\n\n```mermaid\nflowchart LR\n    A["Administrador"]\n    CF["Cloudflare Access + Tunnel"]\n    B["OCI Bastion"]\n    P["OCI: yesode-identity-01"]\n    R["OCI: yesode-release-agent-01"]\n    W["Desktop / Hyper-V"]\n    V["yesode-ci-local-01"]\n    GH["GitHub"]\n    O["OCI Object Storage / GHCR"]\n    A -->|"ssh yesode-prod"| CF --> P\n    A -->|"Sess\xE3o SSH tempor\xE1ria"| B --> R\n    W -->|"VMConnect / SSH LAN"| V\n    GH -->|"CI e manifests existentes"| O\n    V -.->|"Build local / conting\xEAncia"| O\n    O -->|"Artefatos candidatos"| R\n    GH -.->|"Meta: merge dispara fluxo diretamente"| R\n    R -.->|"Promo\xE7\xE3o verificada e aprovada"| P\n```\n\n### Diretriz de Calend\xE1rio e Custos\n- **Custo adicional inicial:** R$ 0/m\xEAs na OCI atual (teto de evolu\xE7\xE3o: R$ 250/m\xEAs).\n- **Objetivos iniciais de continuidade (sujeitos a valida\xE7\xE3o):** SLO `99,5%`, RPO `1 hora`, RTO `4 horas`.\n- **Release Agent:** Preservar a VPS dedicada at\xE9 janeiro/2027; manter desenvolvimento e valida\xE7\xE3o local na VM Hyper-V at\xE9 l\xE1.\n\n---\n\n## 3. Diret\xF3rios Operacionais Hist\xF3ricos (`yesode-identity-01`)\n\n| Caminho | Finalidade |\n| :--- | :--- |\n| `/opt/yesode/infrastructure` | Infraestrutura e `compose.yaml` |\n| `/opt/yesode/releases/identity` | Artefatos e manifests de release (`release.env`) |\n| `/opt/yesode/scripts` | Scripts operacionais |\n| `/opt/yesode/services/identity` | Defini\xE7\xF5es e arquivos do servi\xE7o |\n| `/etc/yesode/identity` | Configura\xE7\xE3o de produ\xE7\xE3o |\n| `/etc/yesode/secrets` | Segredos de runtime (acesso restrito `0400`) |\n| `/etc/yesode/backup` | Configura\xE7\xE3o de backup |\n| `/var/lib/yesode/identity` | Dados persistentes |\n| `/var/backups/yesode` | Backups locais e evid\xEAncias |\n\n---\n\n## Steps / STOP conditions / Troubleshooting / Recovery\n\n- **Steps:** Consultar o runbook espec\xEDfico do host antes de qualquer conex\xE3o (`production-oci.md`, `release-agent-oci.md` ou `local-ci-hyperv.md`).\n- **STOP conditions:** Diverg\xEAncia de `hostname` ou `uname -m`; aus\xEAncia de valida\xE7\xE3o do release ativo antes de executar scripts.\n- **Troubleshooting / Recovery:** Consultar [operations/incident-response.md](../operations/incident-response.md).',searchText:'vis\xE3o geral da infraestrutura yesode\n- title: vis\xE3o geral da infraestrutura yesode\n- owner: filipe nogueira (revis\xE3o: davi ribeiro)\n- last validated (utc): pending (evid\xEAncias hist\xF3ricas at\xE9 2026-12-24)\n- status: draf\n# vis\xE3o geral da infraestrutura yesode\n\n- **title:** `vis\xE3o geral da infraestrutura yesode`\n- **owner:** `filipe nogueira (revis\xE3o: davi ribeiro)`\n- **last validated (utc):** `pending (evid\xEAncias hist\xF3ricas at\xE9 2026-12-24)`\n- **status:** `draft`\n- **environment:** `todos (oci produ\xE7\xE3o, oci release agent, hyper-v local)`\n- **prerequisites:** `leitura autorizada do reposit\xF3rio interno`\n- **expected output:** `identifica\xE7\xE3o inequ\xEDvoca dos tr\xEAs hosts, suas fun\xE7\xF5es, arquiteturas e topologia`\n- **related adrs and services:** `adr-003, adr-006, adr-011, adr-017 \xB7 identity, shield, messaging, release agent`\n\n---\n\n## 1. invent\xE1rio operacional\n\n> **aten\xE7\xE3o:** s\xE3o **tr\xEAs m\xE1quinas distintas**. a vm local (`yesode-ci-local-01`) n\xE3o hospeda o release agent oficial nem constitui redund\xE2ncia de produ\xE7\xE3o da vps identity (`yesode-identity-01`).\n\n| atributo | produ\xE7\xE3o oci | release agent oci | build / ci local |\n| :--- | :--- | :--- | :--- |\n| **nome** | `yesode-identity-01` | `yesode-release-agent-01` | `yesode-ci-local-01` |\n| **plataforma** | oracle cloud (s\xE3o paulo) | oracle cloud | hyper-v (desktop windows de filipe) |\n| **so observado** | ubuntu 24.04.5 lts | ubuntu 22.04.5 lts minimal | ubuntu 24.04.5 lts |\n| **arquitetura** | `aarch64` (`linux/arm64`) | `x86_64` (`linux/amd64`) | `x86_64` (`linux/amd64`) |\n| **administra\xE7\xE3o** | cloudflare access + tunnel + ssh | oci bastion (ssh port forwarding) | ssh lan / `vmconnect.exe` |\n| **endere\xE7o** | `ssh-identity.yesode.com` | ip privado hist\xF3rico: `10.20.1.85` | dhcp lan (hist\xF3rico: `192.168.15.19`) |\n| **alias ssh** | `yesode-prod` | `yesode-release` *(exige t\xFAnel ativo)* | `yesode-ci` *(proposto)* |\n| **operador** | `filipe` (`davi` a validar) | `ubuntu` | `filipe` |\n| **servi\xE7o principal** | identity, shield e messaging fase 1 | `yesode-release-agent` | `yesode-runner` / build local |\n| **fun\xE7\xE3o** | runtime e deploy de produ\xE7\xE3o | orquestra\xE7\xE3o, valida\xE7\xE3o e promo\xE7\xE3o de releases | build, testes, desenvolvimento e conting\xEAncia |\n\n---\n\n## 2. topologia atual e objetivo\n\n```mermaid\nflowchart lr\n    a["administrador"]\n    cf["cloudflare access + tunnel"]\n    b["oci bastion"]\n    p["oci: yesode-identity-01"]\n    r["oci: yesode-release-agent-01"]\n    w["desktop / hyper-v"]\n    v["yesode-ci-local-01"]\n    gh["github"]\n    o["oci object storage / ghcr"]\n    a -->|"ssh yesode-prod"| cf --> p\n    a -->|"sess\xE3o ssh tempor\xE1ria"| b --> r\n    w -->|"vmconnect / ssh lan"| v\n    gh -->|"ci e manifests existentes"| o\n    v -.->|"build local / conting\xEAncia"| o\n    o -->|"artefatos candidatos"| r\n    gh -.->|"meta: merge dispara fluxo diretamente"| r\n    r -.->|"promo\xE7\xE3o verificada e aprovada"| p\n```\n\n### diretriz de calend\xE1rio e custos\n- **custo adicional inicial:** r$ 0/m\xEAs na oci atual (teto de evolu\xE7\xE3o: r$ 250/m\xEAs).\n- **objetivos iniciais de continuidade (sujeitos a valida\xE7\xE3o):** slo `99,5%`, rpo `1 hora`, rto `4 horas`.\n- **release agent:** preservar a vps dedicada at\xE9 janeiro/2027; manter desenvolvimento e valida\xE7\xE3o local na vm hyper-v at\xE9 l\xE1.\n\n---\n\n## 3. diret\xF3rios operacionais hist\xF3ricos (`yesode-identity-01`)\n\n| caminho | finalidade |\n| :--- | :--- |\n| `/opt/yesode/infrastructure` | infraestrutura e `compose.yaml` |\n| `/opt/yesode/releases/identity` | artefatos e manifests de release (`release.env`) |\n| `/opt/yesode/scripts` | scripts operacionais |\n| `/opt/yesode/services/identity` | defini\xE7\xF5es e arquivos do servi\xE7o |\n| `/etc/yesode/identity` | configura\xE7\xE3o de produ\xE7\xE3o |\n| `/etc/yesode/secrets` | segredos de runtime (acesso restrito `0400`) |\n| `/etc/yesode/backup` | configura\xE7\xE3o de backup |\n| `/var/lib/yesode/identity` | dados persistentes |\n| `/var/backups/yesode` | backups locais e evid\xEAncias |\n\n---\n\n## steps / stop conditions / troubleshooting / recovery\n\n- **steps:** consultar o runbook espec\xEDfico do host antes de qualquer conex\xE3o (`production-oci.md`, `release-agent-oci.md` ou `local-ci-hyperv.md`).\n- **stop conditions:** diverg\xEAncia de `hostname` ou `uname -m`; aus\xEAncia de valida\xE7\xE3o do release ativo antes de executar scripts.\n- **troubleshooting / recovery:** consultar [operations/incident-response.md](../operations/incident-response.md).\n',headings:[{level:2,text:"1. Invent\xE1rio Operacional",id:"1-inventario-operacional"},{level:2,text:"2. Topologia Atual e Objetivo",id:"2-topologia-atual-e-objetivo"},{level:3,text:"Diretriz de Calend\xE1rio e Custos",id:"diretriz-de-calendario-e-custos"},{level:2,text:"3. Diret\xF3rios Operacionais Hist\xF3ricos (yesode-identity-01)",id:"3-diretorios-operacionais-historicos-yesode-identity-01"},{level:2,text:"Steps / STOP conditions / Troubleshooting / Recovery",id:"steps-stop-conditions-troubleshooting-recovery"}]},{slug:"infrastructure/production-oci",id:"infrastructure-production-oci",title:"Produ\xE7\xE3o OCI \u2014 VPS Principal (yesode-identity-01)",section:"infrastructure",order:20,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`- Title: Produ\xE7\xE3o OCI \u2014 VPS Principal (yesode-identity-01)
- Owner: Filipe Nogueira (revis\xE3o: Davi Ribeiro)
- Last validated (UTC): Pending (evid\xEAncia hist\xF3rica: 2026-12-24 02:34 U`,tags:[],sourcePath:"docs/yesode/infrastructure/production-oci.md",kind:"markdown",markdown:`# Produ\xE7\xE3o OCI \u2014 VPS Principal (\`yesode-identity-01\`)

- **Title:** \`Produ\xE7\xE3o OCI \u2014 VPS Principal (yesode-identity-01)\`
- **Owner:** \`Filipe Nogueira (revis\xE3o: Davi Ribeiro)\`
- **Last validated (UTC):** \`Pending (evid\xEAncia hist\xF3rica: 2026-12-24 02:34 UTC)\`
- **Status:** \`Draft\`
- **Environment:** \`Produ\xE7\xE3o OCI (yesode-identity-01)\`
- **Prerequisites:** \`OpenSSH Client, cloudflared, chave Ed25519 pessoal autorizada e MFA no Cloudflare Access\`
- **Expected output:** \`Shell autenticado com hostname yesode-identity-01, usu\xE1rio filipe (ou davi) e arquitetura aarch64\`
- **Related ADRs and services:** \`ADR-003, ADR-006, ADR-011 \xB7 Identity, Shield, Messaging Fase 1\`

---

## Steps

### 1. Acesso r\xE1pido (Esta\xE7\xE3o j\xE1 configurada \u2014 Desktop/Notebook)
> **Onde executar:** PowerShell, Linux ou macOS local. *(Somente conex\xE3o)*

\`\`\`bash
ssh yesode-prod
\`\`\`

Concluir autentica\xE7\xE3o + MFA no navegador aberto pelo Cloudflare Access e desbloquear a chave SSH com sua passphrase.

### 2. Verifica\xE7\xE3o obrigat\xF3ria de identidade do host
> **Onde executar:** Dentro da VPS (\`yesode-identity-01\`). *(Somente leitura)*

\`\`\`bash
hostname
whoami
uname -m
\`\`\`

**Expected output:**
\`\`\`text
yesode-identity-01
filipe
aarch64
\`\`\`
*(Para Davi, \`whoami\` deve retornar \`davi\` quando sua chave e pol\xEDtica estiverem validadas.)*

### 3. Configurar um Windows novo (Primeira vez)
> **Onde executar:** PowerShell no Windows novo. *(Modifica configura\xE7\xE3o local do usu\xE1rio)*

1. Verificar clientes:
   \`\`\`powershell
   Get-Command ssh -ErrorAction SilentlyContinue
   Get-Command cloudflared -ErrorAction SilentlyContinue
   \`\`\`
2. Se faltar OpenSSH Client (PowerShell elevado):
   \`\`\`powershell
   Add-WindowsCapability -Online -Name OpenSSH.Client~~~~0.0.1.0
   \`\`\`
3. Se faltar \`cloudflared\`:
   \`\`\`powershell
   winget install --id Cloudflare.cloudflared -e
   \`\`\`
   Reabrir o PowerShell e validar \`ssh -V\` e \`cloudflared --version\`.
4. Gerar **nova chave Ed25519 exclusiva para o dispositivo** (sem sobrescrever chaves existentes):
   \`\`\`powershell
   New-Item -ItemType Directory -Force "$env:USERPROFILE\\.ssh" | Out-Null
   ssh-keygen -t ed25519 -C "filipe-yesode-notebook" -f "$env:USERPROFILE\\.ssh\\yesode-identity-notebook"
   ssh-keygen -lf "$env:USERPROFILE\\.ssh\\yesode-identity-notebook.pub"
   \`\`\`
   Compartilhar **somente o \`.pub\`** pelo canal autenticado e confirmar a fingerprint com o administrador que far\xE1 o cadastro.
5. Adicionar ao \`"$env:USERPROFILE\\.ssh\\config"\` (ver [templates/ssh-config.example](../templates/ssh-config.example)):
   \`\`\`ssh-config
   Host yesode-prod
       HostName ssh-identity.yesode.com
       User filipe
       IdentityFile ~/.ssh/yesode-identity-notebook
       IdentitiesOnly yes
       ProxyCommand cloudflared access ssh --hostname %h
       ServerAliveInterval 30
       ServerAliveCountMax 3
   \`\`\`
6. Validar configura\xE7\xE3o e conectar:
   \`\`\`powershell
   ssh -G yesode-prod | Select-String 'hostname|user |identityfile|proxycommand'
   Resolve-DnsName ssh-identity.yesode.com
   ssh yesode-prod
   \`\`\`

### 4. Diagn\xF3stico somente leitura na VPS
> **Onde executar:** Dentro da VPS (\`yesode-identity-01\`). *(Somente leitura)*

\`\`\`bash
uptime
free -h
df -h /
sudo systemctl is-active ssh cloudflared docker
sudo docker ps --format 'table {{.Names}}\\t{{.Status}}\\t{{.Ports}}'
sudo ss -lnt
sudo sshd -T | grep -E '^(permitrootlogin|passwordauthentication|pubkeyauthentication|maxauthtries|loglevel) '
sudo systemctl status yesode-ipv6-firewall --no-pager
sudo iptables -S DOCKER-USER
\`\`\`

---

## STOP conditions

- **PARE** se \`hostname != yesode-identity-01\` ou \`uname -m != aarch64\`.
- **PARE** se houver aviso \`REMOTE HOST IDENTIFICATION HAS CHANGED\` \u2014 validar \`sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub\` por canal confi\xE1vel.
- **PARE** antes de rodar scripts se o release ativo em \`/opt/yesode/releases/identity\` n\xE3o tiver sido confirmado.

---

## Troubleshooting

- \`cloudflared\` n\xE3o encontrado no \`ProxyCommand\`: verificar PATH ou usar caminho completo entre aspas.
- Falha de token/Access: sincronizar rel\xF3gio do sistema (\`Get-Date\` / \`Get-Service W32Time\`) e reautenticar no Cloudflare Access.
- \`Permission denied (publickey)\`: conferir \`User\`, \`IdentityFile\` e cadastro da chave \`.pub\` em \`authorized_keys\`.

---

## Recovery / rollback

- Nunca abrir porta 22 p\xFAblica, habilitar senha ou desativar MFA para contornar falha.
- Em perda total de acesso via Cloudflare Access, acionar recupera\xE7\xE3o formal via console OCI com conta autorizada.
- Consultar [../operations/access-management.md](../operations/access-management.md) e [../operations/incident-response.md](../operations/incident-response.md).`,searchText:`produ\xE7\xE3o oci \u2014 vps principal (yesode-identity-01)
- title: produ\xE7\xE3o oci \u2014 vps principal (yesode-identity-01)
- owner: filipe nogueira (revis\xE3o: davi ribeiro)
- last validated (utc): pending (evid\xEAncia hist\xF3rica: 2026-12-24 02:34 u
# produ\xE7\xE3o oci \u2014 vps principal (\`yesode-identity-01\`)

- **title:** \`produ\xE7\xE3o oci \u2014 vps principal (yesode-identity-01)\`
- **owner:** \`filipe nogueira (revis\xE3o: davi ribeiro)\`
- **last validated (utc):** \`pending (evid\xEAncia hist\xF3rica: 2026-12-24 02:34 utc)\`
- **status:** \`draft\`
- **environment:** \`produ\xE7\xE3o oci (yesode-identity-01)\`
- **prerequisites:** \`openssh client, cloudflared, chave ed25519 pessoal autorizada e mfa no cloudflare access\`
- **expected output:** \`shell autenticado com hostname yesode-identity-01, usu\xE1rio filipe (ou davi) e arquitetura aarch64\`
- **related adrs and services:** \`adr-003, adr-006, adr-011 \xB7 identity, shield, messaging fase 1\`

---

## steps

### 1. acesso r\xE1pido (esta\xE7\xE3o j\xE1 configurada \u2014 desktop/notebook)
> **onde executar:** powershell, linux ou macos local. *(somente conex\xE3o)*

\`\`\`bash
ssh yesode-prod
\`\`\`

concluir autentica\xE7\xE3o + mfa no navegador aberto pelo cloudflare access e desbloquear a chave ssh com sua passphrase.

### 2. verifica\xE7\xE3o obrigat\xF3ria de identidade do host
> **onde executar:** dentro da vps (\`yesode-identity-01\`). *(somente leitura)*

\`\`\`bash
hostname
whoami
uname -m
\`\`\`

**expected output:**
\`\`\`text
yesode-identity-01
filipe
aarch64
\`\`\`
*(para davi, \`whoami\` deve retornar \`davi\` quando sua chave e pol\xEDtica estiverem validadas.)*

### 3. configurar um windows novo (primeira vez)
> **onde executar:** powershell no windows novo. *(modifica configura\xE7\xE3o local do usu\xE1rio)*

1. verificar clientes:
   \`\`\`powershell
   get-command ssh -erroraction silentlycontinue
   get-command cloudflared -erroraction silentlycontinue
   \`\`\`
2. se faltar openssh client (powershell elevado):
   \`\`\`powershell
   add-windowscapability -online -name openssh.client~~~~0.0.1.0
   \`\`\`
3. se faltar \`cloudflared\`:
   \`\`\`powershell
   winget install --id cloudflare.cloudflared -e
   \`\`\`
   reabrir o powershell e validar \`ssh -v\` e \`cloudflared --version\`.
4. gerar **nova chave ed25519 exclusiva para o dispositivo** (sem sobrescrever chaves existentes):
   \`\`\`powershell
   new-item -itemtype directory -force "$env:userprofile\\.ssh" | out-null
   ssh-keygen -t ed25519 -c "filipe-yesode-notebook" -f "$env:userprofile\\.ssh\\yesode-identity-notebook"
   ssh-keygen -lf "$env:userprofile\\.ssh\\yesode-identity-notebook.pub"
   \`\`\`
   compartilhar **somente o \`.pub\`** pelo canal autenticado e confirmar a fingerprint com o administrador que far\xE1 o cadastro.
5. adicionar ao \`"$env:userprofile\\.ssh\\config"\` (ver [templates/ssh-config.example](../templates/ssh-config.example)):
   \`\`\`ssh-config
   host yesode-prod
       hostname ssh-identity.yesode.com
       user filipe
       identityfile ~/.ssh/yesode-identity-notebook
       identitiesonly yes
       proxycommand cloudflared access ssh --hostname %h
       serveraliveinterval 30
       serveralivecountmax 3
   \`\`\`
6. validar configura\xE7\xE3o e conectar:
   \`\`\`powershell
   ssh -g yesode-prod | select-string 'hostname|user |identityfile|proxycommand'
   resolve-dnsname ssh-identity.yesode.com
   ssh yesode-prod
   \`\`\`

### 4. diagn\xF3stico somente leitura na vps
> **onde executar:** dentro da vps (\`yesode-identity-01\`). *(somente leitura)*

\`\`\`bash
uptime
free -h
df -h /
sudo systemctl is-active ssh cloudflared docker
sudo docker ps --format 'table {{.names}}\\t{{.status}}\\t{{.ports}}'
sudo ss -lnt
sudo sshd -t | grep -e '^(permitrootlogin|passwordauthentication|pubkeyauthentication|maxauthtries|loglevel) '
sudo systemctl status yesode-ipv6-firewall --no-pager
sudo iptables -s docker-user
\`\`\`

---

## stop conditions

- **pare** se \`hostname != yesode-identity-01\` ou \`uname -m != aarch64\`.
- **pare** se houver aviso \`remote host identification has changed\` \u2014 validar \`sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub\` por canal confi\xE1vel.
- **pare** antes de rodar scripts se o release ativo em \`/opt/yesode/releases/identity\` n\xE3o tiver sido confirmado.

---

## troubleshooting

- \`cloudflared\` n\xE3o encontrado no \`proxycommand\`: verificar path ou usar caminho completo entre aspas.
- falha de token/access: sincronizar rel\xF3gio do sistema (\`get-date\` / \`get-service w32time\`) e reautenticar no cloudflare access.
- \`permission denied (publickey)\`: conferir \`user\`, \`identityfile\` e cadastro da chave \`.pub\` em \`authorized_keys\`.

---

## recovery / rollback

- nunca abrir porta 22 p\xFAblica, habilitar senha ou desativar mfa para contornar falha.
- em perda total de acesso via cloudflare access, acionar recupera\xE7\xE3o formal via console oci com conta autorizada.
- consultar [../operations/access-management.md](../operations/access-management.md) e [../operations/incident-response.md](../operations/incident-response.md).
`,headings:[{level:2,text:"Steps",id:"steps"},{level:3,text:"1. Acesso r\xE1pido (Esta\xE7\xE3o j\xE1 configurada \u2014 Desktop/Notebook)",id:"1-acesso-rapido-estacao-ja-configurada-desktop-notebook"},{level:3,text:"2. Verifica\xE7\xE3o obrigat\xF3ria de identidade do host",id:"2-verificacao-obrigatoria-de-identidade-do-host"},{level:3,text:"3. Configurar um Windows novo (Primeira vez)",id:"3-configurar-um-windows-novo-primeira-vez"},{level:3,text:"4. Diagn\xF3stico somente leitura na VPS",id:"4-diagnostico-somente-leitura-na-vps"},{level:2,text:"STOP conditions",id:"stop-conditions"},{level:2,text:"Troubleshooting",id:"troubleshooting"},{level:2,text:"Recovery / rollback",id:"recovery-rollback"}]},{slug:"infrastructure/release-agent-oci",id:"infrastructure-release-agent-oci",title:"Release Agent OCI \u2014 VPS Dedicada (yesode-release-agent-01)",section:"infrastructure",order:30,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`- Title: Release Agent OCI \u2014 VPS Dedicada (yesode-release-agent-01)
- Owner: Filipe Nogueira (revis\xE3o: Davi Ribeiro)
- Last validated (UTC): Pending (evid\xEAncia hist\xF3rica: 2026-12-2`,tags:[],sourcePath:"docs/yesode/infrastructure/release-agent-oci.md",kind:"markdown",markdown:'# Release Agent OCI \u2014 VPS Dedicada (`yesode-release-agent-01`)\n\n- **Title:** `Release Agent OCI \u2014 VPS Dedicada (yesode-release-agent-01)`\n- **Owner:** `Filipe Nogueira (revis\xE3o: Davi Ribeiro)`\n- **Last validated (UTC):** `Pending (evid\xEAncia hist\xF3rica: 2026-12-22)`\n- **Status:** `Draft`\n- **Environment:** `Release Agent OCI (yesode-release-agent-01)`\n- **Prerequisites:** `Acesso ao console OCI (Bastion YesodeReleaseBastion), chave ~/.ssh/yesode-release-agent autorizada`\n- **Expected output:** `Shell autenticado com hostname yesode-release-agent-01, usu\xE1rio ubuntu, arquitetura x86_64 e doctor: OK`\n- **Related ADRs and services:** `YesodeDF/release-agent \xB7 YesodeDF/identity`\n\n---\n\n## 1. Invent\xE1rio Hist\xF3rico\n\n| Campo | Valor hist\xF3rico |\n| :--- | :--- |\n| Inst\xE2ncia | `yesode-release-agent-01` (`VM.Standard.E2.1.Micro`, 1 GB RAM \u2014 confirmar no console) |\n| Sistema / Arquitetura | Ubuntu 22.04.5 LTS Minimal \xB7 `x86_64` |\n| Bastion / Compartment | `YesodeReleaseBastion` (`yesode-identity-staging` \u2014 confirmar localiza\xE7\xE3o efetiva) |\n| IP privado / Porta | `10.20.1.85` \xB7 TCP `22` (t\xFAnel local: `127.0.0.1:2222`) |\n| Usu\xE1rio Linux / Servi\xE7o | `ubuntu` \xB7 conta de execu\xE7\xE3o `yesode-release-agent` |\n\n---\n\n## Steps\n\n### 1. Abrir t\xFAnel pelo OCI Bastion (Windows)\n> **Onde executar:** PowerShell no desktop/notebook autorizado. *(Somente conex\xE3o/t\xFAnel)*\n\n1. Copiar **somente a chave p\xFAblica** para criar a sess\xE3o:\n   ```powershell\n   Get-Content "$HOME\\.ssh\\yesode-release-agent.pub" | Set-Clipboard\n   ```\n2. No console **OCI \u2192 Identity & Security \u2192 Bastion \u2192 `YesodeReleaseBastion` \u2192 Sessions \u2192 Create session**:\n   - Tipo: **SSH port forwarding session** (`YesodeReleaseAdmin`)\n   - Target IP: `10.20.1.85`, Porta: `22`, TTL at\xE9 180 minutos, colar chave p\xFAblica.\n3. Aguardar estado **Active**, copiar o comando SSH da sess\xE3o e abrir o t\xFAnel no **Terminal 1** (manter aberto):\n   ```powershell\n   ssh -i "$HOME\\.ssh\\yesode-release-agent" -o IdentitiesOnly=yes -o ExitOnForwardFailure=yes -o ServerAliveInterval=30 -N -L 127.0.0.1:2222:10.20.1.85:22 -p 22 SESSION_USER@BASTION_HOST\n   ```\n4. No **Terminal 2**, abrir o shell (ou usar `ssh yesode-release` de [templates/ssh-config.example](../templates/ssh-config.example)):\n   ```powershell\n   ssh -i "$HOME\\.ssh\\yesode-release-agent" -o IdentitiesOnly=yes -o ServerAliveInterval=30 -p 2222 ubuntu@127.0.0.1\n   ```\n\n### 2. Verifica\xE7\xE3o de ambiente e pol\xEDtica (Somente leitura)\n> **Onde executar:** Dentro da VPS `yesode-release-agent-01`. *(Somente leitura)*\n\n```bash\ntest "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }\nsudo -u yesode-release-agent \\\n  /opt/yesode/release-agent/venv/bin/yesode-release-agent \\\n  --config /etc/yesode/release-agent/projects.toml doctor\nsystemctl is-active yesode-release-launcher.socket\nsystemctl is-enabled yesode-release-agent.timer\nsudo grep -E \'^[[:space:]]*(promotion_mode|enable_controlled_dispatch|use_systemd_run)[[:space:]]*=\' /etc/yesode/release-agent/projects.toml\nfree -h\ndf -h /\n```\n\n**Expected output (hist\xF3rico 22/12/2026):** `doctor: OK`, socket `active`, timer `disabled`, `use_systemd_run = true`, `enable_controlled_dispatch = false`, `promotion_mode = "dry_run"`.\n\n---\n\n## STOP conditions\n\n- **PARE** se `hostname != yesode-release-agent-01` ou `uname -m != x86_64`.\n- **N\xE3o** ligar `yesode-release-agent.timer` nem alterar `promotion_mode` / `enable_controlled_dispatch` antes da homologa\xE7\xE3o planejada para janeiro/2027.\n- **N\xE3o** executar comandos do Release Agent na VPS `yesode-identity-01` nem na VM Hyper-V.\n\n---\n\n## Troubleshooting\n\n- **Sess\xE3o expirada:** Criar nova sess\xE3o no Bastion (n\xE3o reutilizar OCIDs antigos).\n- **Porta `2222` ocupada:** Usar outra porta livre nos dois comandos sem encerrar processos desconhecidos.\n- **Timeout:** Conferir sess\xE3o `Active`, allowlist do Bastion, IP privado e NSG/rota.\n- **`Permission denied`:** Validar separadamente a chave da sess\xE3o Bastion e a chave do usu\xE1rio `ubuntu`.\n\n---\n\n## Recovery / rollback\n\n- Ao finalizar, encerrar primeiro o shell (`exit`), depois o t\xFAnel (`Ctrl+C`) e revogar a sess\xE3o no console OCI se n\xE3o for mais necess\xE1ria.',searchText:'release agent oci \u2014 vps dedicada (yesode-release-agent-01)\n- title: release agent oci \u2014 vps dedicada (yesode-release-agent-01)\n- owner: filipe nogueira (revis\xE3o: davi ribeiro)\n- last validated (utc): pending (evid\xEAncia hist\xF3rica: 2026-12-2\n# release agent oci \u2014 vps dedicada (`yesode-release-agent-01`)\n\n- **title:** `release agent oci \u2014 vps dedicada (yesode-release-agent-01)`\n- **owner:** `filipe nogueira (revis\xE3o: davi ribeiro)`\n- **last validated (utc):** `pending (evid\xEAncia hist\xF3rica: 2026-12-22)`\n- **status:** `draft`\n- **environment:** `release agent oci (yesode-release-agent-01)`\n- **prerequisites:** `acesso ao console oci (bastion yesodereleasebastion), chave ~/.ssh/yesode-release-agent autorizada`\n- **expected output:** `shell autenticado com hostname yesode-release-agent-01, usu\xE1rio ubuntu, arquitetura x86_64 e doctor: ok`\n- **related adrs and services:** `yesodedf/release-agent \xB7 yesodedf/identity`\n\n---\n\n## 1. invent\xE1rio hist\xF3rico\n\n| campo | valor hist\xF3rico |\n| :--- | :--- |\n| inst\xE2ncia | `yesode-release-agent-01` (`vm.standard.e2.1.micro`, 1 gb ram \u2014 confirmar no console) |\n| sistema / arquitetura | ubuntu 22.04.5 lts minimal \xB7 `x86_64` |\n| bastion / compartment | `yesodereleasebastion` (`yesode-identity-staging` \u2014 confirmar localiza\xE7\xE3o efetiva) |\n| ip privado / porta | `10.20.1.85` \xB7 tcp `22` (t\xFAnel local: `127.0.0.1:2222`) |\n| usu\xE1rio linux / servi\xE7o | `ubuntu` \xB7 conta de execu\xE7\xE3o `yesode-release-agent` |\n\n---\n\n## steps\n\n### 1. abrir t\xFAnel pelo oci bastion (windows)\n> **onde executar:** powershell no desktop/notebook autorizado. *(somente conex\xE3o/t\xFAnel)*\n\n1. copiar **somente a chave p\xFAblica** para criar a sess\xE3o:\n   ```powershell\n   get-content "$home\\.ssh\\yesode-release-agent.pub" | set-clipboard\n   ```\n2. no console **oci \u2192 identity & security \u2192 bastion \u2192 `yesodereleasebastion` \u2192 sessions \u2192 create session**:\n   - tipo: **ssh port forwarding session** (`yesodereleaseadmin`)\n   - target ip: `10.20.1.85`, porta: `22`, ttl at\xE9 180 minutos, colar chave p\xFAblica.\n3. aguardar estado **active**, copiar o comando ssh da sess\xE3o e abrir o t\xFAnel no **terminal 1** (manter aberto):\n   ```powershell\n   ssh -i "$home\\.ssh\\yesode-release-agent" -o identitiesonly=yes -o exitonforwardfailure=yes -o serveraliveinterval=30 -n -l 127.0.0.1:2222:10.20.1.85:22 -p 22 session_user@bastion_host\n   ```\n4. no **terminal 2**, abrir o shell (ou usar `ssh yesode-release` de [templates/ssh-config.example](../templates/ssh-config.example)):\n   ```powershell\n   ssh -i "$home\\.ssh\\yesode-release-agent" -o identitiesonly=yes -o serveraliveinterval=30 -p 2222 ubuntu@127.0.0.1\n   ```\n\n### 2. verifica\xE7\xE3o de ambiente e pol\xEDtica (somente leitura)\n> **onde executar:** dentro da vps `yesode-release-agent-01`. *(somente leitura)*\n\n```bash\ntest "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "wrong host"; exit 1; }\nsudo -u yesode-release-agent \\\n  /opt/yesode/release-agent/venv/bin/yesode-release-agent \\\n  --config /etc/yesode/release-agent/projects.toml doctor\nsystemctl is-active yesode-release-launcher.socket\nsystemctl is-enabled yesode-release-agent.timer\nsudo grep -e \'^[[:space:]]*(promotion_mode|enable_controlled_dispatch|use_systemd_run)[[:space:]]*=\' /etc/yesode/release-agent/projects.toml\nfree -h\ndf -h /\n```\n\n**expected output (hist\xF3rico 22/12/2026):** `doctor: ok`, socket `active`, timer `disabled`, `use_systemd_run = true`, `enable_controlled_dispatch = false`, `promotion_mode = "dry_run"`.\n\n---\n\n## stop conditions\n\n- **pare** se `hostname != yesode-release-agent-01` ou `uname -m != x86_64`.\n- **n\xE3o** ligar `yesode-release-agent.timer` nem alterar `promotion_mode` / `enable_controlled_dispatch` antes da homologa\xE7\xE3o planejada para janeiro/2027.\n- **n\xE3o** executar comandos do release agent na vps `yesode-identity-01` nem na vm hyper-v.\n\n---\n\n## troubleshooting\n\n- **sess\xE3o expirada:** criar nova sess\xE3o no bastion (n\xE3o reutilizar ocids antigos).\n- **porta `2222` ocupada:** usar outra porta livre nos dois comandos sem encerrar processos desconhecidos.\n- **timeout:** conferir sess\xE3o `active`, allowlist do bastion, ip privado e nsg/rota.\n- **`permission denied`:** validar separadamente a chave da sess\xE3o bastion e a chave do usu\xE1rio `ubuntu`.\n\n---\n\n## recovery / rollback\n\n- ao finalizar, encerrar primeiro o shell (`exit`), depois o t\xFAnel (`ctrl+c`) e revogar a sess\xE3o no console oci se n\xE3o for mais necess\xE1ria.\n',headings:[{level:2,text:"1. Invent\xE1rio Hist\xF3rico",id:"1-inventario-historico"},{level:2,text:"Steps",id:"steps"},{level:3,text:"1. Abrir t\xFAnel pelo OCI Bastion (Windows)",id:"1-abrir-tunel-pelo-oci-bastion-windows"},{level:3,text:"2. Verifica\xE7\xE3o de ambiente e pol\xEDtica (Somente leitura)",id:"2-verificacao-de-ambiente-e-politica-somente-leitura"},{level:2,text:"STOP conditions",id:"stop-conditions"},{level:2,text:"Troubleshooting",id:"troubleshooting"},{level:2,text:"Recovery / rollback",id:"recovery-rollback"}]},{slug:"infrastructure/operations/access-management",id:"infrastructure-operations-access-management",title:"Gest\xE3o de Acessos, Onboarding e Fingerprints",section:"infrastructure",order:60,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`- Title: Gest\xE3o de Acessos, Onboarding e Fingerprints
- Owner: Filipe Nogueira (revis\xE3o: Davi Ribeiro)
- Last validated (UTC): Pending
- Status: Draft
- Environment: Todos os hosts`,tags:[],sourcePath:"docs/yesode/operations/access-management.md",kind:"markdown",markdown:`# Gest\xE3o de Acessos, Onboarding e Fingerprints

- **Title:** \`Gest\xE3o de Acessos, Onboarding e Fingerprints\`
- **Owner:** \`Filipe Nogueira (revis\xE3o: Davi Ribeiro)\`
- **Last validated (UTC):** \`Pending\`
- **Status:** \`Draft\`
- **Environment:** \`Todos os hosts (Produ\xE7\xE3o OCI, Release Agent OCI, VM Local)\`
- **Prerequisites:** \`Sess\xE3o administrativa ativa de um operador autorizado\`
- **Expected output:** \`Operador/dispositivo com acesso nominal, chave exclusiva, MFA validado e fingerprint registrada\`
- **Related ADRs and services:** \`templates/ssh-config.example \xB7 templates/access-validation.md\`

---

## 1. Princ\xEDpios Obrigat\xF3rios

- Contas nominais individuais (\`filipe\`, \`davi\`), nunca compartilhar usu\xE1rio/chave privada entre pessoas ou dispositivos.
- MFA obrigat\xF3rio no Cloudflare Access para \`ssh-identity.yesode.com\`.
- Nunca usar \`StrictHostKeyChecking=no\`, nunca apagar \`known_hosts\` em massa e nunca registrar chaves privadas, senhas ou tokens em Markdown, Git ou chats.

---

## Steps

### 1. Onboarding de dispositivo novo (Esta\xE7\xE3o local)
> **Onde executar:** Esta\xE7\xE3o nova do operador. *(Modifica estado local)*

1. Gerar chave Ed25519 exclusiva para o dispositivo com passphrase forte:
   \`\`\`powershell
   ssh-keygen -t ed25519 -C "<operador>-yesode-<dispositivo>" -f "$env:USERPROFILE\\.ssh\\yesode-identity-<dispositivo>"
   ssh-keygen -lf "$env:USERPROFILE\\.ssh\\yesode-identity-<dispositivo>.pub"
   \`\`\`
2. Enviar **somente o \`.pub\`** por canal interno autenticado ao administrador que far\xE1 o cadastro e confirmar a fingerprint verbalmente/por segundo canal.

### 2. Autorizar chave p\xFAblica no servidor
> **Onde executar:** Host destino (ex.: \`yesode-identity-01\`) via sess\xE3o j\xE1 autenticada. *(Modifica estado no host)*

1. Fazer backup restrito do \`authorized_keys\` antes de editar.
2. Adicionar **apenas a nova linha \`.pub\`** sem sobrescrever chaves existentes.
3. Garantir permiss\xF5es: diret\xF3rio \`~/.ssh\` com \`0700\` e \`~/.ssh/authorized_keys\` com \`0600\`, pertencentes ao usu\xE1rio correto.
4. **Manter a sess\xE3o atual aberta** e testar o login em uma **segunda sess\xE3o** antes de encerrar.
5. Preencher [templates/access-validation.md](../templates/access-validation.md) registrando data, operador, dispositivo e fingerprint p\xFAblica.

### 3. Verificar fingerprint do host
> **Onde executar:** Host destino (via sess\xE3o j\xE1 confi\xE1vel ou console OCI / VMConnect). *(Somente leitura)*

\`\`\`bash
sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
\`\`\`

### 4. Revoga\xE7\xE3o por perda ou troca de dispositivo
1. Revogar a sess\xE3o ativa no **Cloudflare Zero Trust Access**.
2. Remover **somente a linha da chave p\xFAblica comprometida** em \`authorized_keys\` (sem apagar as demais).
3. Revisar logs de autentica\xE7\xE3o (\`/var/log/auth.log\`) e rotacionar segredos eventualmente acess\xEDveis pelo dispositivo.

---

## STOP conditions & Recovery

- **PARE** se o segundo teste de conex\xE3o falhar \u2014 n\xE3o feche a sess\xE3o antiga.
- Em perda total de acesso de ambos os administradores ao Cloudflare Access, recuperar via **console OCI autorizado** (nunca abrindo porta 22 p\xFAblica).`,searchText:`gest\xE3o de acessos, onboarding e fingerprints
- title: gest\xE3o de acessos, onboarding e fingerprints
- owner: filipe nogueira (revis\xE3o: davi ribeiro)
- last validated (utc): pending
- status: draft
- environment: todos os hosts
# gest\xE3o de acessos, onboarding e fingerprints

- **title:** \`gest\xE3o de acessos, onboarding e fingerprints\`
- **owner:** \`filipe nogueira (revis\xE3o: davi ribeiro)\`
- **last validated (utc):** \`pending\`
- **status:** \`draft\`
- **environment:** \`todos os hosts (produ\xE7\xE3o oci, release agent oci, vm local)\`
- **prerequisites:** \`sess\xE3o administrativa ativa de um operador autorizado\`
- **expected output:** \`operador/dispositivo com acesso nominal, chave exclusiva, mfa validado e fingerprint registrada\`
- **related adrs and services:** \`templates/ssh-config.example \xB7 templates/access-validation.md\`

---

## 1. princ\xEDpios obrigat\xF3rios

- contas nominais individuais (\`filipe\`, \`davi\`), nunca compartilhar usu\xE1rio/chave privada entre pessoas ou dispositivos.
- mfa obrigat\xF3rio no cloudflare access para \`ssh-identity.yesode.com\`.
- nunca usar \`stricthostkeychecking=no\`, nunca apagar \`known_hosts\` em massa e nunca registrar chaves privadas, senhas ou tokens em markdown, git ou chats.

---

## steps

### 1. onboarding de dispositivo novo (esta\xE7\xE3o local)
> **onde executar:** esta\xE7\xE3o nova do operador. *(modifica estado local)*

1. gerar chave ed25519 exclusiva para o dispositivo com passphrase forte:
   \`\`\`powershell
   ssh-keygen -t ed25519 -c "<operador>-yesode-<dispositivo>" -f "$env:userprofile\\.ssh\\yesode-identity-<dispositivo>"
   ssh-keygen -lf "$env:userprofile\\.ssh\\yesode-identity-<dispositivo>.pub"
   \`\`\`
2. enviar **somente o \`.pub\`** por canal interno autenticado ao administrador que far\xE1 o cadastro e confirmar a fingerprint verbalmente/por segundo canal.

### 2. autorizar chave p\xFAblica no servidor
> **onde executar:** host destino (ex.: \`yesode-identity-01\`) via sess\xE3o j\xE1 autenticada. *(modifica estado no host)*

1. fazer backup restrito do \`authorized_keys\` antes de editar.
2. adicionar **apenas a nova linha \`.pub\`** sem sobrescrever chaves existentes.
3. garantir permiss\xF5es: diret\xF3rio \`~/.ssh\` com \`0700\` e \`~/.ssh/authorized_keys\` com \`0600\`, pertencentes ao usu\xE1rio correto.
4. **manter a sess\xE3o atual aberta** e testar o login em uma **segunda sess\xE3o** antes de encerrar.
5. preencher [templates/access-validation.md](../templates/access-validation.md) registrando data, operador, dispositivo e fingerprint p\xFAblica.

### 3. verificar fingerprint do host
> **onde executar:** host destino (via sess\xE3o j\xE1 confi\xE1vel ou console oci / vmconnect). *(somente leitura)*

\`\`\`bash
sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
\`\`\`

### 4. revoga\xE7\xE3o por perda ou troca de dispositivo
1. revogar a sess\xE3o ativa no **cloudflare zero trust access**.
2. remover **somente a linha da chave p\xFAblica comprometida** em \`authorized_keys\` (sem apagar as demais).
3. revisar logs de autentica\xE7\xE3o (\`/var/log/auth.log\`) e rotacionar segredos eventualmente acess\xEDveis pelo dispositivo.

---

## stop conditions & recovery

- **pare** se o segundo teste de conex\xE3o falhar \u2014 n\xE3o feche a sess\xE3o antiga.
- em perda total de acesso de ambos os administradores ao cloudflare access, recuperar via **console oci autorizado** (nunca abrindo porta 22 p\xFAblica).
`,headings:[{level:2,text:"1. Princ\xEDpios Obrigat\xF3rios",id:"1-principios-obrigatorios"},{level:2,text:"Steps",id:"steps"},{level:3,text:"1. Onboarding de dispositivo novo (Esta\xE7\xE3o local)",id:"1-onboarding-de-dispositivo-novo-estacao-local"},{level:3,text:"2. Autorizar chave p\xFAblica no servidor",id:"2-autorizar-chave-publica-no-servidor"},{level:3,text:"3. Verificar fingerprint do host",id:"3-verificar-fingerprint-do-host"},{level:3,text:"4. Revoga\xE7\xE3o por perda ou troca de dispositivo",id:"4-revogacao-por-perda-ou-troca-de-dispositivo"},{level:2,text:"STOP conditions & Recovery",id:"stop-conditions-recovery"}]},{slug:"infrastructure/operations/backup-restore",id:"infrastructure-operations-backup-restore",title:"Backup e Restaura\xE7\xE3o",section:"infrastructure",order:60,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`- Title: Backup e Restaura\xE7\xE3o
- Owner: Filipe Nogueira (revis\xE3o: Davi Ribeiro)
- Last validated (UTC): Pending (meta de ensaio peri\xF3dico)
- Status: Draft
- Environment: Produ\xE7\xE3o OC`,tags:[],sourcePath:"docs/yesode/operations/backup-restore.md",kind:"markdown",markdown:"# Backup e Restaura\xE7\xE3o\n\n- **Title:** `Backup e Restaura\xE7\xE3o`\n- **Owner:** `Filipe Nogueira (revis\xE3o: Davi Ribeiro)`\n- **Last validated (UTC):** `Pending (meta de ensaio peri\xF3dico)`\n- **Status:** `Draft`\n- **Environment:** `Produ\xE7\xE3o OCI (yesode-identity-01) \xB7 OCI Object Storage (yesode-production-backups)`\n- **Prerequisites:** `Acesso autorizado \xE0 VPS yesode-identity-01 e credenciais Restic em /etc/yesode/backup`\n- **Expected output:** `Backups criptografados \xEDntegros e restaura\xE7\xE3o validada em banco isolado sem afetar produ\xE7\xE3o`\n- **Related ADRs and services:** `ADR-010, ADR-011, ADR-014 \xB7 Identity \xB7 Messaging`\n\n---\n\n## 1. Metas de Continuidade (Sujeitas a Valida\xE7\xE3o)\n\n- **SLO:** `99,5%`\n- **RPO:** `1 hora` *(exige backups incrementais/WAL archiving al\xE9m do dump di\xE1rio)*\n- **RTO:** `4 horas`\n\n> **Regra:** N\xE3o declarar conformidade de backup/restore sem executar teste real de restaura\xE7\xE3o em ambiente isolado.\n\n---\n\n## 2. Scripts Oficiais nos Reposit\xF3rios (N\xE3o Duplicar)\n\n### Yesode Identity (`YesodeDF/identity`)\n- `infrastructure/production/scripts/backup.sh` \u2014 Backup l\xF3gico dos 3 bancos (`yesode_identity`, `yesode_identity_auth_customer`, `yesode_identity_auth_admin`) + roles globais via Restic para OCI Object Storage.\n- `infrastructure/production/scripts/restore.sh` \u2014 Restaura\xE7\xE3o controlada e verifica\xE7\xE3o isolada.\n- `infrastructure/production/scripts/validate-environment.sh` \u2014 Valida\xE7\xE3o de segredos e ambiente.\n- `infrastructure/production/scripts/migrate.sh` e `provision-infra.sh`.\n- Runbook de refer\xEAncia no reposit\xF3rio: `docs/runbooks/backup-and-restore.md`.\n\n### Yesode Messaging (`YesodeDF/messaging`)\n- `infrastructure/production/scripts/backup.sh` \u2014 `flock` + `pg_dump -F c` + SHA-256 + Restic.\n- `infrastructure/production/scripts/restore.sh` \u2014 Modo `--verify-only` (padr\xE3o seguro em banco tempor\xE1rio `yesode_messaging_verify`) e `--confirm-destructive` (com `--env-file`).\n- `infrastructure/production/scripts/provision-infra.sh` e `init-roles.sql`.\n\n---\n\n## Steps (Verifica\xE7\xE3o Isolada Segura)\n\n> **Onde executar:** `yesode-identity-01` (`ssh yesode-prod`).\n\n1. Confirmar host (`yesode-identity-01` / `aarch64`) e verificar diret\xF3rio `/var/backups/yesode`.\n2. Executar verifica\xE7\xE3o isolada (nunca usar `--confirm-destructive` em rotina de teste):\n   - No Messaging, rodar `restore.sh <backup_dir> --verify-only`.\n   - No Identity, seguir `docs/runbooks/backup-and-restore.md` restaurando os 3 bancos + roles globais + confer\xEAncia de `FORCE ROW LEVEL SECURITY` em banco/inst\xE2ncia isolada.\n3. Registrar data, tamanho, dura\xE7\xE3o (RTO medido) e resultado no `CHANGELOG.md` ou registro de auditoria.\n\n---\n\n## STOP conditions & Recovery\n\n- **PARE** imediatamente se o comando apontar para o banco ativo de produ\xE7\xE3o sem janela de manuten\xE7\xE3o aprovada e `--confirm-destructive` expl\xEDcito.\n- **PARE** se o backup n\xE3o incluir roles globais ou n\xE3o preservar ownership/grants/RLS.",searchText:"backup e restaura\xE7\xE3o\n- title: backup e restaura\xE7\xE3o\n- owner: filipe nogueira (revis\xE3o: davi ribeiro)\n- last validated (utc): pending (meta de ensaio peri\xF3dico)\n- status: draft\n- environment: produ\xE7\xE3o oc\n# backup e restaura\xE7\xE3o\n\n- **title:** `backup e restaura\xE7\xE3o`\n- **owner:** `filipe nogueira (revis\xE3o: davi ribeiro)`\n- **last validated (utc):** `pending (meta de ensaio peri\xF3dico)`\n- **status:** `draft`\n- **environment:** `produ\xE7\xE3o oci (yesode-identity-01) \xB7 oci object storage (yesode-production-backups)`\n- **prerequisites:** `acesso autorizado \xE0 vps yesode-identity-01 e credenciais restic em /etc/yesode/backup`\n- **expected output:** `backups criptografados \xEDntegros e restaura\xE7\xE3o validada em banco isolado sem afetar produ\xE7\xE3o`\n- **related adrs and services:** `adr-010, adr-011, adr-014 \xB7 identity \xB7 messaging`\n\n---\n\n## 1. metas de continuidade (sujeitas a valida\xE7\xE3o)\n\n- **slo:** `99,5%`\n- **rpo:** `1 hora` *(exige backups incrementais/wal archiving al\xE9m do dump di\xE1rio)*\n- **rto:** `4 horas`\n\n> **regra:** n\xE3o declarar conformidade de backup/restore sem executar teste real de restaura\xE7\xE3o em ambiente isolado.\n\n---\n\n## 2. scripts oficiais nos reposit\xF3rios (n\xE3o duplicar)\n\n### yesode identity (`yesodedf/identity`)\n- `infrastructure/production/scripts/backup.sh` \u2014 backup l\xF3gico dos 3 bancos (`yesode_identity`, `yesode_identity_auth_customer`, `yesode_identity_auth_admin`) + roles globais via restic para oci object storage.\n- `infrastructure/production/scripts/restore.sh` \u2014 restaura\xE7\xE3o controlada e verifica\xE7\xE3o isolada.\n- `infrastructure/production/scripts/validate-environment.sh` \u2014 valida\xE7\xE3o de segredos e ambiente.\n- `infrastructure/production/scripts/migrate.sh` e `provision-infra.sh`.\n- runbook de refer\xEAncia no reposit\xF3rio: `docs/runbooks/backup-and-restore.md`.\n\n### yesode messaging (`yesodedf/messaging`)\n- `infrastructure/production/scripts/backup.sh` \u2014 `flock` + `pg_dump -f c` + sha-256 + restic.\n- `infrastructure/production/scripts/restore.sh` \u2014 modo `--verify-only` (padr\xE3o seguro em banco tempor\xE1rio `yesode_messaging_verify`) e `--confirm-destructive` (com `--env-file`).\n- `infrastructure/production/scripts/provision-infra.sh` e `init-roles.sql`.\n\n---\n\n## steps (verifica\xE7\xE3o isolada segura)\n\n> **onde executar:** `yesode-identity-01` (`ssh yesode-prod`).\n\n1. confirmar host (`yesode-identity-01` / `aarch64`) e verificar diret\xF3rio `/var/backups/yesode`.\n2. executar verifica\xE7\xE3o isolada (nunca usar `--confirm-destructive` em rotina de teste):\n   - no messaging, rodar `restore.sh <backup_dir> --verify-only`.\n   - no identity, seguir `docs/runbooks/backup-and-restore.md` restaurando os 3 bancos + roles globais + confer\xEAncia de `force row level security` em banco/inst\xE2ncia isolada.\n3. registrar data, tamanho, dura\xE7\xE3o (rto medido) e resultado no `changelog.md` ou registro de auditoria.\n\n---\n\n## stop conditions & recovery\n\n- **pare** imediatamente se o comando apontar para o banco ativo de produ\xE7\xE3o sem janela de manuten\xE7\xE3o aprovada e `--confirm-destructive` expl\xEDcito.\n- **pare** se o backup n\xE3o incluir roles globais ou n\xE3o preservar ownership/grants/rls.\n",headings:[{level:2,text:"1. Metas de Continuidade (Sujeitas a Valida\xE7\xE3o)",id:"1-metas-de-continuidade-sujeitas-a-validacao"},{level:2,text:"2. Scripts Oficiais nos Reposit\xF3rios (N\xE3o Duplicar)",id:"2-scripts-oficiais-nos-repositorios-nao-duplicar"},{level:3,text:"Yesode Identity (YesodeDF/identity)",id:"yesode-identity-yesodedf-identity"},{level:3,text:"Yesode Messaging (YesodeDF/messaging)",id:"yesode-messaging-yesodedf-messaging"},{level:2,text:"Steps (Verifica\xE7\xE3o Isolada Segura)",id:"steps-verificacao-isolada-segura"},{level:2,text:"STOP conditions & Recovery",id:"stop-conditions-recovery"}]},{slug:"infrastructure/operations/health-checks",id:"infrastructure-operations-health-checks",title:"Diagn\xF3stico Somente Leitura (Health Checks)",section:"infrastructure",order:60,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`- Title: Diagn\xF3stico Somente Leitura (Health Checks)
- Owner: Filipe Nogueira
- Last validated (UTC): Pending
- Status: Draft
- Environment: Produ\xE7\xE3o OCI \xB7 Release Agent OCI \xB7 VM L`,tags:[],sourcePath:"docs/yesode/operations/health-checks.md",kind:"markdown",markdown:`# Diagn\xF3stico Somente Leitura (Health Checks)

- **Title:** \`Diagn\xF3stico Somente Leitura (Health Checks)\`
- **Owner:** \`Filipe Nogueira\`
- **Last validated (UTC):** \`Pending\`
- **Status:** \`Draft\`
- **Environment:** \`Produ\xE7\xE3o OCI \xB7 Release Agent OCI \xB7 VM Local Hyper-V\`
- **Prerequisites:** \`Acesso SSH somente leitura ao host alvo\`
- **Expected output:** \`Vis\xE3o de sa\xFAde de SO, rede, servi\xE7os, containers e disco sem alterar estado\`
- **Related ADRs and services:** \`Identity, Shield, Messaging, Release Agent\`

---

## Regra Geral
Todos os comandos abaixo s\xE3o **exclusivamente de leitura**. Execute sempre a verifica\xE7\xE3o de \`hostname\` e \`uname -m\` antes de qualquer diagn\xF3stico.

---

## Steps

### 1. Produ\xE7\xE3o OCI (\`yesode-identity-01\` \u2014 \`aarch64\`)
> **Onde executar:** \`ssh yesode-prod\`

\`\`\`bash
test "$(hostname)" = "yesode-identity-01" && test "$(uname -m)" = "aarch64" || { echo "WRONG HOST"; exit 1; }
uptime
free -h
df -h /
sudo systemctl is-active ssh cloudflared docker
sudo docker ps --format 'table {{.Names}}\\t{{.Status}}\\t{{.Ports}}'
sudo ss -lnt
curl -fsS http://127.0.0.1:8081/health/ready && echo ""
curl -fsS http://127.0.0.1:8082/health/ready && echo ""
curl -fsS http://127.0.0.1:8084/health/ready && echo ""
curl -fsS http://127.0.0.1:8085/health/ready && echo ""
curl -fsS http://127.0.0.1:8090/health/ready && echo ""
\`\`\`

### 2. Release Agent OCI (\`yesode-release-agent-01\` \u2014 \`x86_64\`)
> **Onde executar:** \`ssh yesode-release\` *(via t\xFAnel Bastion)*

\`\`\`bash
test "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
sudo -u yesode-release-agent \\
  /opt/yesode/release-agent/venv/bin/yesode-release-agent \\
  --config /etc/yesode/release-agent/projects.toml doctor
systemctl is-active yesode-release-launcher.socket
systemctl is-enabled yesode-release-agent.timer
free -h && df -h /
\`\`\`

### 3. VM Local Hyper-V (\`yesode-ci-local-01\` \u2014 \`x86_64\`)
> **Onde executar:** \`ssh yesode-ci\` ou \`vmconnect.exe\`

\`\`\`bash
test "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
systemctl list-units --all 'actions.runner.*'
df -h / && free -h
sudo docker system df
sudo docker buildx ls
\`\`\`

---

## STOP conditions & Troubleshooting

- **PARE** se qualquer servi\xE7o cr\xEDtico estiver \`inactive\` ou se o disco \`/\` estiver acima de 85%.
- N\xE3o execute \`docker system prune\` ou rein\xEDcios autom\xE1ticos antes de coletar logs (\`sudo docker logs --tail 100 <container>\` ou \`journalctl\`).`,searchText:`diagn\xF3stico somente leitura (health checks)
- title: diagn\xF3stico somente leitura (health checks)
- owner: filipe nogueira
- last validated (utc): pending
- status: draft
- environment: produ\xE7\xE3o oci \xB7 release agent oci \xB7 vm l
# diagn\xF3stico somente leitura (health checks)

- **title:** \`diagn\xF3stico somente leitura (health checks)\`
- **owner:** \`filipe nogueira\`
- **last validated (utc):** \`pending\`
- **status:** \`draft\`
- **environment:** \`produ\xE7\xE3o oci \xB7 release agent oci \xB7 vm local hyper-v\`
- **prerequisites:** \`acesso ssh somente leitura ao host alvo\`
- **expected output:** \`vis\xE3o de sa\xFAde de so, rede, servi\xE7os, containers e disco sem alterar estado\`
- **related adrs and services:** \`identity, shield, messaging, release agent\`

---

## regra geral
todos os comandos abaixo s\xE3o **exclusivamente de leitura**. execute sempre a verifica\xE7\xE3o de \`hostname\` e \`uname -m\` antes de qualquer diagn\xF3stico.

---

## steps

### 1. produ\xE7\xE3o oci (\`yesode-identity-01\` \u2014 \`aarch64\`)
> **onde executar:** \`ssh yesode-prod\`

\`\`\`bash
test "$(hostname)" = "yesode-identity-01" && test "$(uname -m)" = "aarch64" || { echo "wrong host"; exit 1; }
uptime
free -h
df -h /
sudo systemctl is-active ssh cloudflared docker
sudo docker ps --format 'table {{.names}}\\t{{.status}}\\t{{.ports}}'
sudo ss -lnt
curl -fss http://127.0.0.1:8081/health/ready && echo ""
curl -fss http://127.0.0.1:8082/health/ready && echo ""
curl -fss http://127.0.0.1:8084/health/ready && echo ""
curl -fss http://127.0.0.1:8085/health/ready && echo ""
curl -fss http://127.0.0.1:8090/health/ready && echo ""
\`\`\`

### 2. release agent oci (\`yesode-release-agent-01\` \u2014 \`x86_64\`)
> **onde executar:** \`ssh yesode-release\` *(via t\xFAnel bastion)*

\`\`\`bash
test "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "wrong host"; exit 1; }
sudo -u yesode-release-agent \\
  /opt/yesode/release-agent/venv/bin/yesode-release-agent \\
  --config /etc/yesode/release-agent/projects.toml doctor
systemctl is-active yesode-release-launcher.socket
systemctl is-enabled yesode-release-agent.timer
free -h && df -h /
\`\`\`

### 3. vm local hyper-v (\`yesode-ci-local-01\` \u2014 \`x86_64\`)
> **onde executar:** \`ssh yesode-ci\` ou \`vmconnect.exe\`

\`\`\`bash
test "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "wrong host"; exit 1; }
systemctl list-units --all 'actions.runner.*'
df -h / && free -h
sudo docker system df
sudo docker buildx ls
\`\`\`

---

## stop conditions & troubleshooting

- **pare** se qualquer servi\xE7o cr\xEDtico estiver \`inactive\` ou se o disco \`/\` estiver acima de 85%.
- n\xE3o execute \`docker system prune\` ou rein\xEDcios autom\xE1ticos antes de coletar logs (\`sudo docker logs --tail 100 <container>\` ou \`journalctl\`).
`,headings:[{level:2,text:"Regra Geral",id:"regra-geral"},{level:2,text:"Steps",id:"steps"},{level:3,text:"1. Produ\xE7\xE3o OCI (yesode-identity-01 \u2014 aarch64)",id:"1-producao-oci-yesode-identity-01-aarch64"},{level:3,text:"2. Release Agent OCI (yesode-release-agent-01 \u2014 x86_64)",id:"2-release-agent-oci-yesode-release-agent-01-x86-64"},{level:3,text:"3. VM Local Hyper-V (yesode-ci-local-01 \u2014 x86_64)",id:"3-vm-local-hyper-v-yesode-ci-local-01-x86-64"},{level:2,text:"STOP conditions & Troubleshooting",id:"stop-conditions-troubleshooting"}]},{slug:"infrastructure/operations/incident-response",id:"infrastructure-operations-incident-response",title:"Resposta a Incidentes e Perda de Acesso",section:"infrastructure",order:60,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`- Title: Resposta a Incidentes e Perda de Acesso
- Owner: Filipe Nogueira \xB7 Davi Ribeiro
- Last validated (UTC): Pending
- Status: Draft
- Environment: Desktop, Cloudflare Access, `,tags:[],sourcePath:"docs/yesode/operations/incident-response.md",kind:"markdown",markdown:"# Resposta a Incidentes e Perda de Acesso\n\n- **Title:** `Resposta a Incidentes e Perda de Acesso`\n- **Owner:** `Filipe Nogueira \xB7 Davi Ribeiro`\n- **Last validated (UTC):** `Pending`\n- **Status:** `Draft`\n- **Environment:** `Desktop, Cloudflare Access, OCI, Hyper-V`\n- **Prerequisites:** `Acesso ao outro administrador ou ao console OCI autorizado`\n- **Expected output:** `Diagn\xF3stico seguro sem expor credenciais e restaura\xE7\xE3o controlada do acesso/servi\xE7o`\n- **Related ADRs and services:** `access-management.md \xB7 network.md \xB7 backup-restore.md`\n\n---\n\n## 1. Matriz de Sintomas e A\xE7\xF5es Seguras\n\n| Sintoma | A\xE7\xE3o Segura |\n| :--- | :--- |\n| `ssh: Could not resolve hostname yesode-prod` | Verificar `~/.ssh/config` e rodar `ssh -G yesode-prod`. |\n| `cloudflared` n\xE3o encontrado | Instalar/verificar `PATH` e reabrir o PowerShell. |\n| Falha de Cloudflare Access/MFA ou token expirado | Conferir rel\xF3gio do sistema (`Get-Date` / `Get-Service W32Time`) \u2014 desvio de hor\xE1rio quebra tokens/certificados; reautenticar. |\n| `Permission denied (publickey)` | Conferir `User`, `IdentityFile`, permiss\xF5es `.ssh` (`0700`/`0600`) e cadastro do `.pub` no servidor. |\n| Aviso `REMOTE HOST IDENTIFICATION HAS CHANGED` | **PARE.** Comparar `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` por canal confi\xE1vel antes de atualizar `known_hosts`. |\n| Timeout na VM local Hyper-V | Confirmar VM ligada, IP atual via `Get-VMNetworkAdapter` e switch ativo; usar `vmconnect.exe localhost yesode-ci-local-01`. |\n| Falha de internet dentro da VM Hyper-V | Validar rota/DNS dentro da VM sem alterar a OCI. |\n| Runner GitHub Actions offline | Verificar `systemctl status actions.runner.*` e se a pausa \xE9 intencional. |\n| `permission denied` no Docker | Confirmar usu\xE1rio/grupo `docker` e pol\xEDtica `sudo`; **nunca** rodar `chmod 777` no socket. |\n| Disco cheio | Inventariar consumo preservando volumes/backups antes de limpar. |\n\n---\n\n## 2. Diagn\xF3stico R\xE1pido no Windows (Sem Expor Segredos)\n\n```powershell\nGet-Date\nGet-Service W32Time\nResolve-DnsName ssh-identity.yesode.com\nssh -v yesode-prod\n```\n*(Revisar qualquer sa\xEDda de `-v` antes de compartilhar \u2014 nunca postar tokens, URLs de sess\xE3o ou chaves.)*\n\n---\n\n## 3. Escalonamento por Perda Total de Acesso\n\n1. **Perda de acesso de um operador:** Acionar o segundo administrador (`Filipe` \u2194 `Davi`) para validar/cadastrar nova chave p\xFAblica seguindo [access-management.md](access-management.md).\n2. **Indisponibilidade do Cloudflare Access / perda de ambos os acessos:** Utilizar recupera\xE7\xE3o formal via **console OCI autorizado** (console serial/bastion autorizado).\n3. **Proibido:** Abrir porta 22 p\xFAblica na Internet, habilitar autentica\xE7\xE3o por senha ou desabilitar MFA em produ\xE7\xE3o.",searchText:"resposta a incidentes e perda de acesso\n- title: resposta a incidentes e perda de acesso\n- owner: filipe nogueira \xB7 davi ribeiro\n- last validated (utc): pending\n- status: draft\n- environment: desktop, cloudflare access, \n# resposta a incidentes e perda de acesso\n\n- **title:** `resposta a incidentes e perda de acesso`\n- **owner:** `filipe nogueira \xB7 davi ribeiro`\n- **last validated (utc):** `pending`\n- **status:** `draft`\n- **environment:** `desktop, cloudflare access, oci, hyper-v`\n- **prerequisites:** `acesso ao outro administrador ou ao console oci autorizado`\n- **expected output:** `diagn\xF3stico seguro sem expor credenciais e restaura\xE7\xE3o controlada do acesso/servi\xE7o`\n- **related adrs and services:** `access-management.md \xB7 network.md \xB7 backup-restore.md`\n\n---\n\n## 1. matriz de sintomas e a\xE7\xF5es seguras\n\n| sintoma | a\xE7\xE3o segura |\n| :--- | :--- |\n| `ssh: could not resolve hostname yesode-prod` | verificar `~/.ssh/config` e rodar `ssh -g yesode-prod`. |\n| `cloudflared` n\xE3o encontrado | instalar/verificar `path` e reabrir o powershell. |\n| falha de cloudflare access/mfa ou token expirado | conferir rel\xF3gio do sistema (`get-date` / `get-service w32time`) \u2014 desvio de hor\xE1rio quebra tokens/certificados; reautenticar. |\n| `permission denied (publickey)` | conferir `user`, `identityfile`, permiss\xF5es `.ssh` (`0700`/`0600`) e cadastro do `.pub` no servidor. |\n| aviso `remote host identification has changed` | **pare.** comparar `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` por canal confi\xE1vel antes de atualizar `known_hosts`. |\n| timeout na vm local hyper-v | confirmar vm ligada, ip atual via `get-vmnetworkadapter` e switch ativo; usar `vmconnect.exe localhost yesode-ci-local-01`. |\n| falha de internet dentro da vm hyper-v | validar rota/dns dentro da vm sem alterar a oci. |\n| runner github actions offline | verificar `systemctl status actions.runner.*` e se a pausa \xE9 intencional. |\n| `permission denied` no docker | confirmar usu\xE1rio/grupo `docker` e pol\xEDtica `sudo`; **nunca** rodar `chmod 777` no socket. |\n| disco cheio | inventariar consumo preservando volumes/backups antes de limpar. |\n\n---\n\n## 2. diagn\xF3stico r\xE1pido no windows (sem expor segredos)\n\n```powershell\nget-date\nget-service w32time\nresolve-dnsname ssh-identity.yesode.com\nssh -v yesode-prod\n```\n*(revisar qualquer sa\xEDda de `-v` antes de compartilhar \u2014 nunca postar tokens, urls de sess\xE3o ou chaves.)*\n\n---\n\n## 3. escalonamento por perda total de acesso\n\n1. **perda de acesso de um operador:** acionar o segundo administrador (`filipe` \u2194 `davi`) para validar/cadastrar nova chave p\xFAblica seguindo [access-management.md](access-management.md).\n2. **indisponibilidade do cloudflare access / perda de ambos os acessos:** utilizar recupera\xE7\xE3o formal via **console oci autorizado** (console serial/bastion autorizado).\n3. **proibido:** abrir porta 22 p\xFAblica na internet, habilitar autentica\xE7\xE3o por senha ou desabilitar mfa em produ\xE7\xE3o.\n",headings:[{level:2,text:"1. Matriz de Sintomas e A\xE7\xF5es Seguras",id:"1-matriz-de-sintomas-e-acoes-seguras"},{level:2,text:"2. Diagn\xF3stico R\xE1pido no Windows (Sem Expor Segredos)",id:"2-diagnostico-rapido-no-windows-sem-expor-segredos"},{level:2,text:"3. Escalonamento por Perda Total de Acesso",id:"3-escalonamento-por-perda-total-de-acesso"}]},{slug:"infrastructure/operations/release-process",id:"infrastructure-operations-release-process",title:"Processo de Release, Valida\xE7\xE3o e Rollback",section:"infrastructure",order:60,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`- Title: Processo de Release, Valida\xE7\xE3o e Rollback
- Owner: Filipe Nogueira (revis\xE3o: Davi Ribeiro)
- Last validated (UTC): Pending
- Status: Draft
- Environment: VM Local (yesode-`,tags:[],sourcePath:"docs/yesode/operations/release-process.md",kind:"markdown",markdown:'# Processo de Release, Valida\xE7\xE3o e Rollback\n\n- **Title:** `Processo de Release, Valida\xE7\xE3o e Rollback`\n- **Owner:** `Filipe Nogueira (revis\xE3o: Davi Ribeiro)`\n- **Last validated (UTC):** `Pending`\n- **Status:** `Draft`\n- **Environment:** `VM Local (yesode-ci-local-01) \xB7 Release Agent (yesode-release-agent-01) \xB7 Produ\xE7\xE3o OCI (yesode-identity-01)`\n- **Prerequisites:** `PR revisado e aprovado na main; acesso aos ambientes autorizados`\n- **Expected output:** `Release ARM64 assinada, verificada e implantada com caminho de rollback preservado`\n- **Related ADRs and services:** `ADR-014 \xB7 YesodeDF/identity \xB7 YesodeDF/messaging \xB7 YesodeDF/release-agent`\n\n---\n\n## 1. Guarda Obrigat\xF3ria de Ambiente\n\nAntes de qualquer script de build, migra\xE7\xE3o ou deploy, validar o host alvo:\n\n```bash\n# Produ\xE7\xE3o OCI:\ntest "$(hostname)" = "yesode-identity-01" && test "$(uname -m)" = "aarch64" || { echo "WRONG HOST"; exit 1; }\n\n# Release Agent OCI:\ntest "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }\n\n# CI Local Hyper-V:\ntest "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }\n```\n\n---\n\n## 2. Fluxo Provis\xF3rio Manual ARM64 (At\xE9 Janeiro/2027)\n\n1. Desenvolver e executar testes na m\xE1quina local / VM CI (`yesode-ci-local-01`).\n2. Construir imagens `linux/arm64`, gerar SBOMs CycloneDX, rodar Trivy (`HIGH,CRITICAL`), assinar com Cosign e gerar `release.env` com digests imut\xE1veis (`infrastructure/production/scripts/manual-arm64-release.sh` nos reposit\xF3rios `Identity` e `Messaging`).\n   - **Nunca** armazenar a chave privada do Cosign na VPS de produ\xE7\xE3o ou no reposit\xF3rio Git.\n3. Aprovar promo\xE7\xE3o manual por administrador autorizado.\n4. Transferir `cosign.pub` e `release.env` para `yesode-prod` via `scp` autenticado, validando hashes antes e depois:\n   ```powershell\n   scp "filipe@<IP_VM>:~/ARTEFATO_VALIDADO" .\n   scp ".\\ARTEFATO_VALIDADO" yesode-prod:~/\n   ```\n5. Na VPS de produ\xE7\xE3o (`yesode-identity-01`), executar backup pr\xE9vio, verificar release, migrar e subir containers:\n   - **Identity:** `verify-release.sh` \u2192 `BOOTSTRAP_INTERNAL_CLIENTS=true ./scripts/migrate.sh` \u2192 `./scripts/deploy.sh`\n   - **Messaging:** `verify-release.sh` \u2192 `./scripts/deploy.sh`\n6. Confirmar health checks (`/health/ready`) e fluxos ponta a ponta.\n\n---\n\n## 3. Fluxo Futuro via Release Agent (Janeiro/2027+)\n\n- Merge na `main` (com PR aprovado por revisor independente e CI verde) \u2192 `discover` \u2192 valida\xE7\xE3o isolada em `yesode-release-agent-01` (incluindo testes reais OCI HSM e recibos criptogr\xE1ficos) \u2192 promo\xE7\xE3o controlada apenas ap\xF3s aprova\xE7\xE3o expl\xEDcita.\n- N\xE3o alterar `promotion_mode = "dry_run"` nem `enable_controlled_dispatch = false` antes da conclus\xE3o da homologa\xE7\xE3o.\n\n---\n\n## STOP conditions & Recovery / rollback\n\n- **STOP:** Falha no Trivy, assinatura Cosign ausente/inv\xE1lida, digest n\xE3o correspondente ou falha no `migrate.sh`.\n- **Rollback seguro:** Manter o `release.env` anterior salvo como `release.env.prev` em `/opt/yesode/releases/<servico>/`. Para reverter, restaurar `release.env.prev` e reexecutar `deploy.sh` (migrations seguem `ADR-014` aditivo; confirmar compatibilidade de schema antes de reverter).',searchText:'processo de release, valida\xE7\xE3o e rollback\n- title: processo de release, valida\xE7\xE3o e rollback\n- owner: filipe nogueira (revis\xE3o: davi ribeiro)\n- last validated (utc): pending\n- status: draft\n- environment: vm local (yesode-\n# processo de release, valida\xE7\xE3o e rollback\n\n- **title:** `processo de release, valida\xE7\xE3o e rollback`\n- **owner:** `filipe nogueira (revis\xE3o: davi ribeiro)`\n- **last validated (utc):** `pending`\n- **status:** `draft`\n- **environment:** `vm local (yesode-ci-local-01) \xB7 release agent (yesode-release-agent-01) \xB7 produ\xE7\xE3o oci (yesode-identity-01)`\n- **prerequisites:** `pr revisado e aprovado na main; acesso aos ambientes autorizados`\n- **expected output:** `release arm64 assinada, verificada e implantada com caminho de rollback preservado`\n- **related adrs and services:** `adr-014 \xB7 yesodedf/identity \xB7 yesodedf/messaging \xB7 yesodedf/release-agent`\n\n---\n\n## 1. guarda obrigat\xF3ria de ambiente\n\nantes de qualquer script de build, migra\xE7\xE3o ou deploy, validar o host alvo:\n\n```bash\n# produ\xE7\xE3o oci:\ntest "$(hostname)" = "yesode-identity-01" && test "$(uname -m)" = "aarch64" || { echo "wrong host"; exit 1; }\n\n# release agent oci:\ntest "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "wrong host"; exit 1; }\n\n# ci local hyper-v:\ntest "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "wrong host"; exit 1; }\n```\n\n---\n\n## 2. fluxo provis\xF3rio manual arm64 (at\xE9 janeiro/2027)\n\n1. desenvolver e executar testes na m\xE1quina local / vm ci (`yesode-ci-local-01`).\n2. construir imagens `linux/arm64`, gerar sboms cyclonedx, rodar trivy (`high,critical`), assinar com cosign e gerar `release.env` com digests imut\xE1veis (`infrastructure/production/scripts/manual-arm64-release.sh` nos reposit\xF3rios `identity` e `messaging`).\n   - **nunca** armazenar a chave privada do cosign na vps de produ\xE7\xE3o ou no reposit\xF3rio git.\n3. aprovar promo\xE7\xE3o manual por administrador autorizado.\n4. transferir `cosign.pub` e `release.env` para `yesode-prod` via `scp` autenticado, validando hashes antes e depois:\n   ```powershell\n   scp "filipe@<ip_vm>:~/artefato_validado" .\n   scp ".\\artefato_validado" yesode-prod:~/\n   ```\n5. na vps de produ\xE7\xE3o (`yesode-identity-01`), executar backup pr\xE9vio, verificar release, migrar e subir containers:\n   - **identity:** `verify-release.sh` \u2192 `bootstrap_internal_clients=true ./scripts/migrate.sh` \u2192 `./scripts/deploy.sh`\n   - **messaging:** `verify-release.sh` \u2192 `./scripts/deploy.sh`\n6. confirmar health checks (`/health/ready`) e fluxos ponta a ponta.\n\n---\n\n## 3. fluxo futuro via release agent (janeiro/2027+)\n\n- merge na `main` (com pr aprovado por revisor independente e ci verde) \u2192 `discover` \u2192 valida\xE7\xE3o isolada em `yesode-release-agent-01` (incluindo testes reais oci hsm e recibos criptogr\xE1ficos) \u2192 promo\xE7\xE3o controlada apenas ap\xF3s aprova\xE7\xE3o expl\xEDcita.\n- n\xE3o alterar `promotion_mode = "dry_run"` nem `enable_controlled_dispatch = false` antes da conclus\xE3o da homologa\xE7\xE3o.\n\n---\n\n## stop conditions & recovery / rollback\n\n- **stop:** falha no trivy, assinatura cosign ausente/inv\xE1lida, digest n\xE3o correspondente ou falha no `migrate.sh`.\n- **rollback seguro:** manter o `release.env` anterior salvo como `release.env.prev` em `/opt/yesode/releases/<servico>/`. para reverter, restaurar `release.env.prev` e reexecutar `deploy.sh` (migrations seguem `adr-014` aditivo; confirmar compatibilidade de schema antes de reverter).\n',headings:[{level:2,text:"1. Guarda Obrigat\xF3ria de Ambiente",id:"1-guarda-obrigatoria-de-ambiente"},{level:2,text:"2. Fluxo Provis\xF3rio Manual ARM64 (At\xE9 Janeiro/2027)",id:"2-fluxo-provisorio-manual-arm64-ate-janeiro-2027"},{level:2,text:"3. Fluxo Futuro via Release Agent (Janeiro/2027+)",id:"3-fluxo-futuro-via-release-agent-janeiro-2027"},{level:2,text:"STOP conditions & Recovery / rollback",id:"stop-conditions-recovery-rollback"}]},{slug:"infrastructure/templates/access-validation",id:"infrastructure-templates-access-validation",title:"Checklist de Valida\xE7\xE3o de Acesso \u2014 Operador / Dispositivo",section:"infrastructure",order:80,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`- Operador: <Nome (<usuariolinux)
- Dispositivo: <Desktop / Notebook
- Data (UTC): YYYY-MM-DD
- Revisor que autorizou: <Outro administrador

---


- [ ] OpenSSH Client e cloudflare`,tags:[],sourcePath:"docs/yesode/templates/access-validation.md",kind:"markdown",markdown:"# Checklist de Valida\xE7\xE3o de Acesso \u2014 Operador / Dispositivo\n\n- **Operador:** `<Nome>` (`<usuario_linux>`)\n- **Dispositivo:** `<Desktop / Notebook>`\n- **Data (UTC):** `YYYY-MM-DD`\n- **Revisor que autorizou:** `<Outro administrador>`\n\n---\n\n## 1. Esta\xE7\xE3o Local e Chave\n- [ ] OpenSSH Client e `cloudflared` instalados e atualizados.\n- [ ] Chave Ed25519 exclusiva criada para este dispositivo (sem copiar chave privada de outro host/pessoa).\n- [ ] Passphrase forte definida na chave privada.\n- [ ] Apenas a chave p\xFAblica (`.pub`) compartilhada por canal autenticado.\n- [ ] Fingerprint p\xFAblica conferida pelo administrador respons\xE1vel: `<SHA256:...>` *(nunca registrar chave privada)*.\n\n## 2. Acesso Produ\xE7\xE3o OCI (`yesode-identity-01`)\n- [ ] Pol\xEDtica Cloudflare Access + MFA validada para o e-mail corporativo do operador.\n- [ ] Fingerprint do host (`ssh_host_ed25519_key.pub`) verificada por segunda fonte confi\xE1vel.\n- [ ] `ssh yesode-prod` conectado retornando `yesode-identity-01` / `aarch64`.\n- [ ] Permiss\xF5es `sudo` testadas conforme escopo autorizado.\n\n## 3. Acesso Release Agent OCI (`yesode-release-agent-01`)\n- [ ] Acesso ao compartment/Bastion `YesodeReleaseBastion` confirmado no console OCI.\n- [ ] Sess\xE3o port-forwarding criada com sucesso e t\xFAnel conectado na porta local `2222`.\n- [ ] `hostname` = `yesode-release-agent-01` e `uname -m` = `x86_64` confirmados.\n\n## 4. Acesso VM Local Hyper-V (`yesode-ci-local-01`) *(quando aplic\xE1vel)*\n- [ ] Chave exclusiva de CI cadastrada (separada da chave de produ\xE7\xE3o).\n- [ ] `ssh yesode-ci` ou `vmconnect.exe` validados retornando `yesode-ci-local-01` / `x86_64`.",searchText:"checklist de valida\xE7\xE3o de acesso \u2014 operador / dispositivo\n- operador: <nome (<usuariolinux)\n- dispositivo: <desktop / notebook\n- data (utc): yyyy-mm-dd\n- revisor que autorizou: <outro administrador\n\n---\n\n\n- [ ] openssh client e cloudflare\n# checklist de valida\xE7\xE3o de acesso \u2014 operador / dispositivo\n\n- **operador:** `<nome>` (`<usuario_linux>`)\n- **dispositivo:** `<desktop / notebook>`\n- **data (utc):** `yyyy-mm-dd`\n- **revisor que autorizou:** `<outro administrador>`\n\n---\n\n## 1. esta\xE7\xE3o local e chave\n- [ ] openssh client e `cloudflared` instalados e atualizados.\n- [ ] chave ed25519 exclusiva criada para este dispositivo (sem copiar chave privada de outro host/pessoa).\n- [ ] passphrase forte definida na chave privada.\n- [ ] apenas a chave p\xFAblica (`.pub`) compartilhada por canal autenticado.\n- [ ] fingerprint p\xFAblica conferida pelo administrador respons\xE1vel: `<sha256:...>` *(nunca registrar chave privada)*.\n\n## 2. acesso produ\xE7\xE3o oci (`yesode-identity-01`)\n- [ ] pol\xEDtica cloudflare access + mfa validada para o e-mail corporativo do operador.\n- [ ] fingerprint do host (`ssh_host_ed25519_key.pub`) verificada por segunda fonte confi\xE1vel.\n- [ ] `ssh yesode-prod` conectado retornando `yesode-identity-01` / `aarch64`.\n- [ ] permiss\xF5es `sudo` testadas conforme escopo autorizado.\n\n## 3. acesso release agent oci (`yesode-release-agent-01`)\n- [ ] acesso ao compartment/bastion `yesodereleasebastion` confirmado no console oci.\n- [ ] sess\xE3o port-forwarding criada com sucesso e t\xFAnel conectado na porta local `2222`.\n- [ ] `hostname` = `yesode-release-agent-01` e `uname -m` = `x86_64` confirmados.\n\n## 4. acesso vm local hyper-v (`yesode-ci-local-01`) *(quando aplic\xE1vel)*\n- [ ] chave exclusiva de ci cadastrada (separada da chave de produ\xE7\xE3o).\n- [ ] `ssh yesode-ci` ou `vmconnect.exe` validados retornando `yesode-ci-local-01` / `x86_64`.\n",headings:[{level:2,text:"1. Esta\xE7\xE3o Local e Chave",id:"1-estacao-local-e-chave"},{level:2,text:"2. Acesso Produ\xE7\xE3o OCI (yesode-identity-01)",id:"2-acesso-producao-oci-yesode-identity-01"},{level:2,text:"3. Acesso Release Agent OCI (yesode-release-agent-01)",id:"3-acesso-release-agent-oci-yesode-release-agent-01"},{level:2,text:"4. Acesso VM Local Hyper-V (yesode-ci-local-01) *(quando aplic\xE1vel)*",id:"4-acesso-vm-local-hyper-v-yesode-ci-local-01-quando-aplicavel"}]},{slug:"infrastructure/templates/runbook-template",id:"infrastructure-templates-runbook-template",title:"<T\xEDtulo do Runbook>",section:"infrastructure",order:80,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`- Title: <T\xEDtulo do Runbook
- Owner: <Respons\xE1vel
- Last validated (UTC): YYYY-MM-DD HH:MM UTC (ou Pending)
- Status: Draft  Validated  Needs review
- Environment: Desktop  VM Loca`,tags:[],sourcePath:"docs/yesode/templates/runbook-template.md",kind:"markdown",markdown:"# <T\xEDtulo do Runbook>\n\n- **Title:** `<T\xEDtulo do Runbook>`\n- **Owner:** `<Respons\xE1vel>`\n- **Last validated (UTC):** `YYYY-MM-DD HH:MM UTC` *(ou `Pending`)*\n- **Status:** `Draft` | `Validated` | `Needs review`\n- **Environment:** `Desktop` | `VM Local (yesode-ci-local-01)` | `Produ\xE7\xE3o OCI (yesode-identity-01)` | `Release Agent OCI (yesode-release-agent-01)`\n- **Prerequisites:** `<Pr\xE9-requisitos de acesso, permiss\xF5es, ferramentas>`\n- **Expected output:** `<Sa\xEDda esperada confirmando sucesso>`\n- **Related ADRs and services:** `<ADRs, scripts e servi\xE7os relacionados>`\n\n---\n\n## Steps\n\n### 1. Identifica\xE7\xE3o do ambiente (Somente leitura)\n```bash\nhostname && whoami && uname -m\n```\n\n### 2. Passos operacionais\n> Indicar claramente onde executar cada comando e se ele \xE9 **somente leitura** ou **modifica estado**.\n\n---\n\n## STOP conditions\n\n- Hostname ou arquitetura (`uname -m`) divergentes do ambiente alvo.\n- Aus\xEAncia de valida\xE7\xE3o independente de fingerprint quando solicitada.\n\n---\n\n## Troubleshooting\n\n- `<Sintoma>` \u2192 `<A\xE7\xE3o segura>`\n\n---\n\n## Recovery / rollback\n\n- `<Procedimento seguro de revers\xE3o sem enfraquecer controles>`",searchText:`<t\xEDtulo do runbook>
- title: <t\xEDtulo do runbook
- owner: <respons\xE1vel
- last validated (utc): yyyy-mm-dd hh:mm utc (ou pending)
- status: draft  validated  needs review
- environment: desktop  vm loca
# <t\xEDtulo do runbook>

- **title:** \`<t\xEDtulo do runbook>\`
- **owner:** \`<respons\xE1vel>\`
- **last validated (utc):** \`yyyy-mm-dd hh:mm utc\` *(ou \`pending\`)*
- **status:** \`draft\` | \`validated\` | \`needs review\`
- **environment:** \`desktop\` | \`vm local (yesode-ci-local-01)\` | \`produ\xE7\xE3o oci (yesode-identity-01)\` | \`release agent oci (yesode-release-agent-01)\`
- **prerequisites:** \`<pr\xE9-requisitos de acesso, permiss\xF5es, ferramentas>\`
- **expected output:** \`<sa\xEDda esperada confirmando sucesso>\`
- **related adrs and services:** \`<adrs, scripts e servi\xE7os relacionados>\`

---

## steps

### 1. identifica\xE7\xE3o do ambiente (somente leitura)
\`\`\`bash
hostname && whoami && uname -m
\`\`\`

### 2. passos operacionais
> indicar claramente onde executar cada comando e se ele \xE9 **somente leitura** ou **modifica estado**.

---

## stop conditions

- hostname ou arquitetura (\`uname -m\`) divergentes do ambiente alvo.
- aus\xEAncia de valida\xE7\xE3o independente de fingerprint quando solicitada.

---

## troubleshooting

- \`<sintoma>\` \u2192 \`<a\xE7\xE3o segura>\`

---

## recovery / rollback

- \`<procedimento seguro de revers\xE3o sem enfraquecer controles>\`
`,headings:[{level:2,text:"Steps",id:"steps"},{level:3,text:"1. Identifica\xE7\xE3o do ambiente (Somente leitura)",id:"1-identificacao-do-ambiente-somente-leitura"},{level:3,text:"2. Passos operacionais",id:"2-passos-operacionais"},{level:2,text:"STOP conditions",id:"stop-conditions"},{level:2,text:"Troubleshooting",id:"troubleshooting"},{level:2,text:"Recovery / rollback",id:"recovery-rollback"}]},{slug:"infrastructure/templates/ssh-config.example",id:"infrastructure-templates-ssh-config.example",title:"Template: ssh-config.example",section:"infrastructure",order:80,defaultVisibility:"admin_only",sensitiveOps:!0,owner:"Filipe Nogueira",status:"Draft",lastValidatedUtc:"Pending",summary:`ssh-config







Host yesode-prod
    HostName ssh-identity.yesode.com
    User <OPERADOR                       ex.: filipe ou davi
    IdentityFile ~/.ssh/<CHAVEPESSOAL   ex.: ~/`,tags:[],sourcePath:"docs/yesode/templates/ssh-config.example",kind:"markdown",markdown:`# Template: ssh-config.example

\`\`\`ssh-config
# ==============================================================================
# Yesode \u2014 Modelo de ~/.ssh/config (sem segredos ou chaves privadas)
# Copiar para ~/.ssh/config no Windows (%USERPROFILE%\\.ssh\\config), Linux ou macOS.
# Substituir os placeholders pelos valores reais do seu operador e dispositivo.
# ==============================================================================

# 1. VPS Principal de Produ\xE7\xE3o (OCI ARM64 via Cloudflare Access + Tunnel)
Host yesode-prod
    HostName ssh-identity.yesode.com
    User <OPERADOR>                      # ex.: filipe ou davi
    IdentityFile ~/.ssh/<CHAVE_PESSOAL>  # ex.: ~/.ssh/yesode-identity-notebook
    IdentitiesOnly yes
    ProxyCommand cloudflared access ssh --hostname %h
    ServerAliveInterval 30
    ServerAliveCountMax 3

# 2. VPS Dedicada do Release Agent (OCI x86_64 via t\xFAnel ativo do OCI Bastion)
# Exige sess\xE3o Bastion ativa em outro terminal encaminhando 127.0.0.1:2222 -> 10.20.1.85:22
Host yesode-release
    HostName 127.0.0.1
    Port 2222
    User ubuntu
    IdentityFile ~/.ssh/<CHAVE_RELEASE_AGENT> # ex.: ~/.ssh/yesode-release-agent
    IdentitiesOnly yes
    ServerAliveInterval 30

# 3. VM Local de Build e Conting\xEAncia (Hyper-V x86_64 na LAN)
# Atualizar HostName com o IPv4 atual obtido via Get-VMNetworkAdapter ou vmconnect.exe
Host yesode-ci
    HostName <IP_ATUAL_DA_VM>            # ex.: 192.168.15.19
    User <OPERADOR>                      # ex.: filipe
    IdentityFile ~/.ssh/<CHAVE_CI_LOCAL> # ex.: ~/.ssh/yesode-ci-local
    IdentitiesOnly yes
    ServerAliveInterval 30
    ServerAliveCountMax 3
\`\`\``,searchText:`template: ssh-config.example
ssh-config







host yesode-prod
    hostname ssh-identity.yesode.com
    user <operador                       ex.: filipe ou davi
    identityfile ~/.ssh/<chavepessoal   ex.: ~/
# template: ssh-config.example

\`\`\`ssh-config
# ==============================================================================
# yesode \u2014 modelo de ~/.ssh/config (sem segredos ou chaves privadas)
# copiar para ~/.ssh/config no windows (%userprofile%\\.ssh\\config), linux ou macos.
# substituir os placeholders pelos valores reais do seu operador e dispositivo.
# ==============================================================================

# 1. vps principal de produ\xE7\xE3o (oci arm64 via cloudflare access + tunnel)
host yesode-prod
    hostname ssh-identity.yesode.com
    user <operador>                      # ex.: filipe ou davi
    identityfile ~/.ssh/<chave_pessoal>  # ex.: ~/.ssh/yesode-identity-notebook
    identitiesonly yes
    proxycommand cloudflared access ssh --hostname %h
    serveraliveinterval 30
    serveralivecountmax 3

# 2. vps dedicada do release agent (oci x86_64 via t\xFAnel ativo do oci bastion)
# exige sess\xE3o bastion ativa em outro terminal encaminhando 127.0.0.1:2222 -> 10.20.1.85:22
host yesode-release
    hostname 127.0.0.1
    port 2222
    user ubuntu
    identityfile ~/.ssh/<chave_release_agent> # ex.: ~/.ssh/yesode-release-agent
    identitiesonly yes
    serveraliveinterval 30

# 3. vm local de build e conting\xEAncia (hyper-v x86_64 na lan)
# atualizar hostname com o ipv4 atual obtido via get-vmnetworkadapter ou vmconnect.exe
host yesode-ci
    hostname <ip_atual_da_vm>            # ex.: 192.168.15.19
    user <operador>                      # ex.: filipe
    identityfile ~/.ssh/<chave_ci_local> # ex.: ~/.ssh/yesode-ci-local
    identitiesonly yes
    serveraliveinterval 30
    serveralivecountmax 3
\`\`\`
`,headings:[]},{slug:"company/plano-geral-pdf",id:"plano-geral-pdf",title:"Plano Geral da Empresa (PDF Executivo)",section:"company",order:20,defaultVisibility:"internal",sensitiveOps:!1,owner:"Filipe Nogueira",status:"Validated",lastValidatedUtc:"2026-12-25",summary:"Vers\xE3o executiva em PDF (8 p\xE1ginas) com capa, arquitetura do ecossistema, Manifesto, Master Plans e roadmap.",tags:["pdf","executivo","empresa"],sourcePath:"assets-private/YESODE-PLANO-GERAL-DA-EMPRESA.pdf",kind:"pdf_asset",markdown:`# Plano Geral da Empresa (PDF Executivo)

Documento consolidado de 8 p\xE1ginas com capa, vis\xE3o executiva, Manifesto de Engenharia, diagrama de arquitetura do ecossistema, Master Plans de Identity & Messaging, infraestrutura, custos, SLO/RPO/RTO e roadmap.

Use o bot\xE3o acima para **visualizar ou baixar o PDF** conforme sua permiss\xE3o de acesso.`,searchText:"plano geral da empresa pdf executivo yesode manifesto arquitetura roadmap identidade messaging",headings:[]}];import Ss from"node:crypto";import Ja from"node:fs";import xs from"node:path";var he=Object.freeze({role:"anonymous",scopes:[],authenticated:!1});function Lo(p){switch(p){case"anonymous":return 0;case"member":return 1;case"admin":return 2}}function qo(p){return p==="anonymous"||p==="member"}function co(p){return p==="public"||p==="internal"||p==="admin_only"}function _e(p,o="admin_only"){return co(p)?p:o}function Vo(p){switch(p){case"public":return 0;case"internal":return 1;case"admin_only":return 2}}var ie=class extends Error{code;statusCode;constructor(o,s,i=400){super(s),this.name="AccessPolicyError",this.code=o,this.statusCode=i}};function we(p,o,s){let i=o.get(p.slug);if(i)return{visibility:i.visibility,source:"document_override"};let a=s.get(p.section);return a?{visibility:a.visibility,source:"section_override"}:p.defaultVisibility?{visibility:p.defaultVisibility,source:"frontmatter_default"}:{visibility:"admin_only",source:"fail_closed_default"}}function Me(p,o){return p.role==="admin"&&(o==="anonymous"||o==="member")?o:p.role}function an(p,o){return Lo(p)>=Vo(o)}function Le(p,o,s,i,a){let n=Me(p,a),{visibility:c}=we(o,s,i);return an(n,c)}function No(p,o){if(!p.authenticated||p.role!=="admin")throw new ie("admin_passkey_required","Only an authenticated admin (Passkey amr=hwk) can change visibility.",403);if(!p.scopes.includes("docs.visibility.manage"))throw new ie("insufficient_scope","Missing required scope docs.visibility.manage.",403);if(o.containsSensitiveOps&&o.toVisibility==="public"){let s=(o.reason||"").trim();if(!o.confirmSensitivePublic)throw new ie("sensitive_ops_confirmation_required","Sensitive operational documentation requires explicit confirmation to be made public.",400);if(s.length<10)throw new ie("reason_required","Provide a justification of at least 10 characters when publishing sensitive documentation.",400)}}var qe=[{id:"onboarding",title:"Comece Aqui (Onboarding)",description:"Trilha guiada para novos integrantes da Yesode at\xE9 o primeiro PR.",order:10,defaultVisibility:"internal"},{id:"engineering",title:"Engenharia & Manifesto (YES)",description:"Manifesto v0.2.0, perfis Core/Lean/Systems e pol\xEDtica de Pull Requests.",order:20,defaultVisibility:"public"},{id:"company",title:"Empresa & Plano Geral",description:"Vis\xE3o institucional, ecossistema, custos, SLOs e PDF executivo.",order:30,defaultVisibility:"internal"},{id:"products",title:"Master Plans de Produtos",description:"Identity, Messaging e plano de integra\xE7\xE3o ponta a ponta.",order:40,defaultVisibility:"internal"},{id:"infrastructure",title:"Infraestrutura & Opera\xE7\xF5es",description:"Runbooks restritos dos hosts OCI, Hyper-V, acessos, backups e incidentes.",order:50,defaultVisibility:"admin_only"}];async function Bo(p,o,s,i){let[a,n]=await Promise.all([o.getDocumentOverrides(),o.getSectionOverrides()]),c=Me(s,i),t=s.role==="admin"&&c==="admin",m=new Map;for(let v of p.getAllDocuments()){if(!Le(s,v,a,n,i))continue;let{visibility:w}=we(v,a,n),f=m.get(v.section)??[];f.push({slug:v.slug,id:v.id,title:v.title,section:v.section,order:v.order,summary:v.summary,status:v.status,kind:v.kind,tags:v.tags,...t?{visibility:w,sensitiveOps:v.sensitiveOps}:{}}),m.set(v.section,f)}let y=[];for(let v of[...qe].sort((w,f)=>w.order-f.order)){let w=(m.get(v.id)??[]).sort((f,S)=>f.order-S.order||f.title.localeCompare(S.title));w.length>0&&y.push({id:v.id,title:v.title,description:v.description,order:v.order,items:w})}return{role:s.role,effectiveRole:c,sections:y}}async function lo(p,o,s,i,a){let n=p.getBySlug(i);if(!n)return null;let[c,t]=await Promise.all([o.getDocumentOverrides(),o.getSectionOverrides()]);if(!Le(s,n,c,t,a))return null;let m=we(n,c,t),y=Me(s,a),v=s.role==="admin"&&y==="admin";return{slug:n.slug,id:n.id,title:n.title,section:n.section,summary:n.summary,owner:n.owner,status:n.status,lastValidatedUtc:n.lastValidatedUtc,tags:n.tags,kind:n.kind,markdown:n.markdown,headings:n.headings,...v?{visibility:m.visibility,visibilitySource:m.source,sensitiveOps:n.sensitiveOps}:{}}}async function Fo(p,o,s,i,a){let n=i.trim().toLowerCase();if(n.length<2)return[];let[c,t]=await Promise.all([o.getDocumentOverrides(),o.getSectionOverrides()]),m=[];for(let y of p.getAllDocuments()){if(!Le(s,y,c,t,a))continue;let v=y.searchText,w=v.indexOf(n);if(w===-1)continue;let f=Math.max(0,w-50),S=Math.min(v.length,w+n.length+110),h=v.slice(f,S).replace(/\s+/g," ").trim();m.push({slug:y.slug,title:y.title,section:y.section,summary:y.summary,kind:y.kind,snippet:`${f>0?"\u2026":""}${h}${S<v.length?"\u2026":""}`})}return m.slice(0,25)}async function jo(p,o,s,i){let[a,n]=await Promise.all([o.getDocumentOverrides(),o.getSectionOverrides()]),c=!1,t="admin_only";if(i.targetType==="document"){let y=p.getBySlug(i.targetKey);if(!y)throw new ie("document_not_found","Document not found.",404);c=y.sensitiveOps,t=we(y,a,n).visibility}else{let y=p.getAllDocuments().filter(w=>w.section===i.targetKey);if(y.length===0)throw new ie("section_not_found","Section not found.",404);c=y.some(w=>w.sensitiveOps);let v=qe.find(w=>w.id===i.targetKey);t=n.get(i.targetKey)?.visibility??v?.defaultVisibility??"admin_only"}return No(s,{targetType:i.targetType,targetKey:i.targetKey,toVisibility:i.toVisibility,confirmSensitivePublic:i.confirmSensitivePublic,reason:i.reason,containsSensitiveOps:c}),await o.upsertOverrideWithAudit({targetType:i.targetType,targetKey:i.targetKey,fromVisibility:t,toVisibility:i.toVisibility,sensitiveOpsAck:!!(c&&i.toVisibility==="public"&&i.confirmSensitivePublic),reason:i.reason?.trim()||null,actorIssuer:s.issuer||"unknown",actorSub:s.subject||"unknown",actorEmail:s.email||"unknown",ipHash:i.ipHash??null,nowUtc:new Date().toISOString()})}async function zo(p,o,s){if(!s.authenticated||s.role!=="admin")throw new ie("admin_passkey_required","Admin session required.",403);let[i,a]=await Promise.all([o.getDocumentOverrides(),o.getSectionOverrides()]),n=[...qe].sort((t,m)=>t.order-m.order).map(t=>{let m=a.get(t.id),y=p.getAllDocuments().filter(v=>v.section===t.id);return{id:t.id,title:t.title,defaultVisibility:t.defaultVisibility,effectiveVisibility:m?.visibility??t.defaultVisibility,hasOverride:!!m,containsSensitiveOps:y.some(v=>v.sensitiveOps),documentCount:y.length}}),c=[...p.getAllDocuments()].sort((t,m)=>t.section.localeCompare(m.section)||t.order-m.order).map(t=>{let m=we(t,i,a),y=i.get(t.slug);return{slug:t.slug,title:t.title,section:t.section,kind:t.kind,status:t.status,sensitiveOps:t.sensitiveOps,defaultVisibility:t.defaultVisibility,effectiveVisibility:m.visibility,visibilitySource:m.source,updatedByEmail:y?.updatedByEmail??null,updatedAtUtc:y?.updatedAtUtc??null,reason:y?.reason??null}});return{sections:n,documents:c}}import ms from"node:crypto";var nn=Object.create,Se=Object.defineProperty,sn=Object.getOwnPropertyDescriptor,tn=Object.getOwnPropertyNames,rn=Object.getPrototypeOf,dn=Object.prototype.hasOwnProperty,cn=(p,o,s)=>o in p?Se(p,o,{enumerable:!0,configurable:!0,writable:!0,value:s}):p[o]=s,l=(p,o)=>Se(p,"name",{value:o,configurable:!0}),te=(p,o,s)=>()=>{if(s)throw s[0];try{return p&&(o=p(p=0)),o}catch(i){throw s=[i],i}},Y=(p,o)=>()=>{try{return o||p((o={exports:{}}).exports,o),o.exports}catch(s){throw o=0,s}},ue=(p,o)=>{for(var s in o)Se(p,s,{get:o[s],enumerable:!0})},Qo=(p,o,s,i)=>{if(o&&typeof o=="object"||typeof o=="function")for(let a of tn(o))!dn.call(p,a)&&a!==s&&Se(p,a,{get:()=>o[a],enumerable:!(i=sn(o,a))||i.enumerable});return p},ge=(p,o,s)=>(s=p!=null?nn(rn(p)):{},Qo(o||!p||!p.__esModule?Se(s,"default",{value:p,enumerable:!0}):s,p)),ne=p=>Qo(Se({},"__esModule",{value:!0}),p),U=(p,o,s)=>cn(p,typeof o!="symbol"?o+"":o,s),ln=Y(p=>{"use strict";F(),p.byteLength=m,p.toByteArray=v,p.fromByteArray=S;var o=[],s=[],i=typeof Uint8Array<"u"?Uint8Array:Array,a="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";for(n=0,c=a.length;n<c;++n)o[n]=a[n],s[a.charCodeAt(n)]=n;var n,c;s[45]=62,s[95]=63;function t(h){var d=h.length;if(d%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var g=h.indexOf("=");g===-1&&(g=d);var A=g===d?0:4-g%4;return[g,A]}l(t,"getLens");function m(h){var d=t(h),g=d[0],A=d[1];return(g+A)*3/4-A}l(m,"byteLength");function y(h,d,g){return(d+g)*3/4-g}l(y,"_byteLength");function v(h){var d,g=t(h),A=g[0],_=g[1],E=new i(y(h,A,_)),M=0,L=_>0?A-4:A,x;for(x=0;x<L;x+=4)d=s[h.charCodeAt(x)]<<18|s[h.charCodeAt(x+1)]<<12|s[h.charCodeAt(x+2)]<<6|s[h.charCodeAt(x+3)],E[M++]=d>>16&255,E[M++]=d>>8&255,E[M++]=d&255;return _===2&&(d=s[h.charCodeAt(x)]<<2|s[h.charCodeAt(x+1)]>>4,E[M++]=d&255),_===1&&(d=s[h.charCodeAt(x)]<<10|s[h.charCodeAt(x+1)]<<4|s[h.charCodeAt(x+2)]>>2,E[M++]=d>>8&255,E[M++]=d&255),E}l(v,"toByteArray");function w(h){return o[h>>18&63]+o[h>>12&63]+o[h>>6&63]+o[h&63]}l(w,"tripletToBase64");function f(h,d,g){for(var A,_=[],E=d;E<g;E+=3)A=(h[E]<<16&16711680)+(h[E+1]<<8&65280)+(h[E+2]&255),_.push(w(A));return _.join("")}l(f,"encodeChunk");function S(h){for(var d,g=h.length,A=g%3,_=[],E=16383,M=0,L=g-A;M<L;M+=E)_.push(f(h,M,M+E>L?L:M+E));return A===1?(d=h[g-1],_.push(o[d>>2]+o[d<<4&63]+"==")):A===2&&(d=(h[g-2]<<8)+h[g-1],_.push(o[d>>10]+o[d>>4&63]+o[d<<2&63]+"=")),_.join("")}l(S,"fromByteArray")}),un=Y(p=>{F(),p.read=function(o,s,i,a,n){var c,t,m=n*8-a-1,y=(1<<m)-1,v=y>>1,w=-7,f=i?n-1:0,S=i?-1:1,h=o[s+f];for(f+=S,c=h&(1<<-w)-1,h>>=-w,w+=m;w>0;c=c*256+o[s+f],f+=S,w-=8);for(t=c&(1<<-w)-1,c>>=-w,w+=a;w>0;t=t*256+o[s+f],f+=S,w-=8);if(c===0)c=1-v;else{if(c===y)return t?NaN:(h?-1:1)*(1/0);t=t+Math.pow(2,a),c=c-v}return(h?-1:1)*t*Math.pow(2,c-a)},p.write=function(o,s,i,a,n,c){var t,m,y,v=c*8-n-1,w=(1<<v)-1,f=w>>1,S=n===23?Math.pow(2,-24)-Math.pow(2,-77):0,h=a?0:c-1,d=a?1:-1,g=s<0||s===0&&1/s<0?1:0;for(s=Math.abs(s),isNaN(s)||s===1/0?(m=isNaN(s)?1:0,t=w):(t=Math.floor(Math.log(s)/Math.LN2),s*(y=Math.pow(2,-t))<1&&(t--,y*=2),t+f>=1?s+=S/y:s+=S*Math.pow(2,1-f),s*y>=2&&(t++,y/=2),t+f>=w?(m=0,t=w):t+f>=1?(m=(s*y-1)*Math.pow(2,n),t=t+f):(m=s*Math.pow(2,f-1)*Math.pow(2,n),t=0));n>=8;o[i+h]=m&255,h+=d,m/=256,n-=8);for(t=t<<n|m,v+=n;v>0;o[i+h]=t&255,h+=d,t/=256,v-=8);o[i+h-d]|=g*128}}),pn=Y(p=>{"use strict";F();var o=ln(),s=un(),i=typeof Symbol=="function"&&typeof Symbol.for=="function"?Symbol.for("nodejs.util.inspect.custom"):null;p.Buffer=t,p.SlowBuffer=_,p.INSPECT_MAX_BYTES=50;var a=2147483647;p.kMaxLength=a,t.TYPED_ARRAY_SUPPORT=n(),!t.TYPED_ARRAY_SUPPORT&&typeof console<"u"&&typeof console.error=="function"&&console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");function n(){try{let e=new Uint8Array(1),r={foo:l(function(){return 42},"foo")};return Object.setPrototypeOf(r,Uint8Array.prototype),Object.setPrototypeOf(e,r),e.foo()===42}catch{return!1}}l(n,"typedArraySupport"),Object.defineProperty(t.prototype,"parent",{enumerable:!0,get:l(function(){if(t.isBuffer(this))return this.buffer},"get")}),Object.defineProperty(t.prototype,"offset",{enumerable:!0,get:l(function(){if(t.isBuffer(this))return this.byteOffset},"get")});function c(e){if(e>a)throw new RangeError('The value "'+e+'" is invalid for option "size"');let r=new Uint8Array(e);return Object.setPrototypeOf(r,t.prototype),r}l(c,"createBuffer");function t(e,r,u){if(typeof e=="number"){if(typeof r=="string")throw new TypeError('The "string" argument must be of type string. Received type number');return w(e)}return m(e,r,u)}l(t,"Buffer"),t.poolSize=8192;function m(e,r,u){if(typeof e=="string")return f(e,r);if(ArrayBuffer.isView(e))return h(e);if(e==null)throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof e);if(le(e,ArrayBuffer)||e&&le(e.buffer,ArrayBuffer)||typeof SharedArrayBuffer<"u"&&(le(e,SharedArrayBuffer)||e&&le(e.buffer,SharedArrayBuffer)))return d(e,r,u);if(typeof e=="number")throw new TypeError('The "value" argument must not be of type number. Received type number');let k=e.valueOf&&e.valueOf();if(k!=null&&k!==e)return t.from(k,r,u);let I=g(e);if(I)return I;if(typeof Symbol<"u"&&Symbol.toPrimitive!=null&&typeof e[Symbol.toPrimitive]=="function")return t.from(e[Symbol.toPrimitive]("string"),r,u);throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type "+typeof e)}l(m,"from"),t.from=function(e,r,u){return m(e,r,u)},Object.setPrototypeOf(t.prototype,Uint8Array.prototype),Object.setPrototypeOf(t,Uint8Array);function y(e){if(typeof e!="number")throw new TypeError('"size" argument must be of type number');if(e<0)throw new RangeError('The value "'+e+'" is invalid for option "size"')}l(y,"assertSize");function v(e,r,u){return y(e),e<=0?c(e):r!==void 0?typeof u=="string"?c(e).fill(r,u):c(e).fill(r):c(e)}l(v,"alloc"),t.alloc=function(e,r,u){return v(e,r,u)};function w(e){return y(e),c(e<0?0:A(e)|0)}l(w,"allocUnsafe"),t.allocUnsafe=function(e){return w(e)},t.allocUnsafeSlow=function(e){return w(e)};function f(e,r){if((typeof r!="string"||r==="")&&(r="utf8"),!t.isEncoding(r))throw new TypeError("Unknown encoding: "+r);let u=E(e,r)|0,k=c(u),I=k.write(e,r);return I!==u&&(k=k.slice(0,I)),k}l(f,"fromString");function S(e){let r=e.length<0?0:A(e.length)|0,u=c(r);for(let k=0;k<r;k+=1)u[k]=e[k]&255;return u}l(S,"fromArrayLike");function h(e){if(le(e,Uint8Array)){let r=new Uint8Array(e);return d(r.buffer,r.byteOffset,r.byteLength)}return S(e)}l(h,"fromArrayView");function d(e,r,u){if(r<0||e.byteLength<r)throw new RangeError('"offset" is outside of buffer bounds');if(e.byteLength<r+(u||0))throw new RangeError('"length" is outside of buffer bounds');let k;return r===void 0&&u===void 0?k=new Uint8Array(e):u===void 0?k=new Uint8Array(e,r):k=new Uint8Array(e,r,u),Object.setPrototypeOf(k,t.prototype),k}l(d,"fromArrayBuffer");function g(e){if(t.isBuffer(e)){let r=A(e.length)|0,u=c(r);return u.length===0||e.copy(u,0,0,r),u}if(e.length!==void 0)return typeof e.length!="number"||De(e.length)?c(0):S(e);if(e.type==="Buffer"&&Array.isArray(e.data))return S(e.data)}l(g,"fromObject");function A(e){if(e>=a)throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+a.toString(16)+" bytes");return e|0}l(A,"checked");function _(e){return+e!=e&&(e=0),t.alloc(+e)}l(_,"SlowBuffer"),t.isBuffer=l(function(e){return e!=null&&e._isBuffer===!0&&e!==t.prototype},"isBuffer"),t.compare=l(function(e,r){if(le(e,Uint8Array)&&(e=t.from(e,e.offset,e.byteLength)),le(r,Uint8Array)&&(r=t.from(r,r.offset,r.byteLength)),!t.isBuffer(e)||!t.isBuffer(r))throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');if(e===r)return 0;let u=e.length,k=r.length;for(let I=0,D=Math.min(u,k);I<D;++I)if(e[I]!==r[I]){u=e[I],k=r[I];break}return u<k?-1:k<u?1:0},"compare"),t.isEncoding=l(function(e){switch(String(e).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}},"isEncoding"),t.concat=l(function(e,r){if(!Array.isArray(e))throw new TypeError('"list" argument must be an Array of Buffers');if(e.length===0)return t.alloc(0);let u;if(r===void 0)for(r=0,u=0;u<e.length;++u)r+=e[u].length;let k=t.allocUnsafe(r),I=0;for(u=0;u<e.length;++u){let D=e[u];if(le(D,Uint8Array))I+D.length>k.length?(t.isBuffer(D)||(D=t.from(D)),D.copy(k,I)):Uint8Array.prototype.set.call(k,D,I);else if(t.isBuffer(D))D.copy(k,I);else throw new TypeError('"list" argument must be an Array of Buffers');I+=D.length}return k},"concat");function E(e,r){if(t.isBuffer(e))return e.length;if(ArrayBuffer.isView(e)||le(e,ArrayBuffer))return e.byteLength;if(typeof e!="string")throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type '+typeof e);let u=e.length,k=arguments.length>2&&arguments[2]===!0;if(!k&&u===0)return 0;let I=!1;for(;;)switch(r){case"ascii":case"latin1":case"binary":return u;case"utf8":case"utf-8":return Te(e).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return u*2;case"hex":return u>>>1;case"base64":return io(e).length;default:if(I)return k?-1:Te(e).length;r=(""+r).toLowerCase(),I=!0}}l(E,"byteLength"),t.byteLength=E;function M(e,r,u){let k=!1;if((r===void 0||r<0)&&(r=0),r>this.length||((u===void 0||u>this.length)&&(u=this.length),u<=0)||(u>>>=0,r>>>=0,u<=r))return"";for(e||(e="utf8");;)switch(e){case"hex":return W(this,r,u);case"utf8":case"utf-8":return R(this,r,u);case"ascii":return H(this,r,u);case"latin1":case"binary":return Q(this,r,u);case"base64":return N(this,r,u);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return re(this,r,u);default:if(k)throw new TypeError("Unknown encoding: "+e);e=(e+"").toLowerCase(),k=!0}}l(M,"slowToString"),t.prototype._isBuffer=!0;function L(e,r,u){let k=e[r];e[r]=e[u],e[u]=k}l(L,"swap"),t.prototype.swap16=l(function(){let e=this.length;if(e%2!==0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(let r=0;r<e;r+=2)L(this,r,r+1);return this},"swap16"),t.prototype.swap32=l(function(){let e=this.length;if(e%4!==0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(let r=0;r<e;r+=4)L(this,r,r+3),L(this,r+1,r+2);return this},"swap32"),t.prototype.swap64=l(function(){let e=this.length;if(e%8!==0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(let r=0;r<e;r+=8)L(this,r,r+7),L(this,r+1,r+6),L(this,r+2,r+5),L(this,r+3,r+4);return this},"swap64"),t.prototype.toString=l(function(){let e=this.length;return e===0?"":arguments.length===0?R(this,0,e):M.apply(this,arguments)},"toString"),t.prototype.toLocaleString=t.prototype.toString,t.prototype.equals=l(function(e){if(!t.isBuffer(e))throw new TypeError("Argument must be a Buffer");return this===e?!0:t.compare(this,e)===0},"equals"),t.prototype.inspect=l(function(){let e="",r=p.INSPECT_MAX_BYTES;return e=this.toString("hex",0,r).replace(/(.{2})/g,"$1 ").trim(),this.length>r&&(e+=" ... "),"<Buffer "+e+">"},"inspect"),i&&(t.prototype[i]=t.prototype.inspect),t.prototype.compare=l(function(e,r,u,k,I){if(le(e,Uint8Array)&&(e=t.from(e,e.offset,e.byteLength)),!t.isBuffer(e))throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type '+typeof e);if(r===void 0&&(r=0),u===void 0&&(u=e?e.length:0),k===void 0&&(k=0),I===void 0&&(I=this.length),r<0||u>e.length||k<0||I>this.length)throw new RangeError("out of range index");if(k>=I&&r>=u)return 0;if(k>=I)return-1;if(r>=u)return 1;if(r>>>=0,u>>>=0,k>>>=0,I>>>=0,this===e)return 0;let D=I-k,B=u-r,K=Math.min(D,B),ae=this.slice(k,I),X=e.slice(r,u);for(let J=0;J<K;++J)if(ae[J]!==X[J]){D=ae[J],B=X[J];break}return D<B?-1:B<D?1:0},"compare");function x(e,r,u,k,I){if(e.length===0)return-1;if(typeof u=="string"?(k=u,u=0):u>2147483647?u=2147483647:u<-2147483648&&(u=-2147483648),u=+u,De(u)&&(u=I?0:e.length-1),u<0&&(u=e.length+u),u>=e.length){if(I)return-1;u=e.length-1}else if(u<0)if(I)u=0;else return-1;if(typeof r=="string"&&(r=t.from(r,k)),t.isBuffer(r))return r.length===0?-1:T(e,r,u,k,I);if(typeof r=="number")return r=r&255,typeof Uint8Array.prototype.indexOf=="function"?I?Uint8Array.prototype.indexOf.call(e,r,u):Uint8Array.prototype.lastIndexOf.call(e,r,u):T(e,[r],u,k,I);throw new TypeError("val must be string, number or Buffer")}l(x,"bidirectionalIndexOf");function T(e,r,u,k,I){let D=1,B=e.length,K=r.length;if(k!==void 0&&(k=String(k).toLowerCase(),k==="ucs2"||k==="ucs-2"||k==="utf16le"||k==="utf-16le")){if(e.length<2||r.length<2)return-1;D=2,B/=2,K/=2,u/=2}function ae(J,ee){return D===1?J[ee]:J.readUInt16BE(ee*D)}l(ae,"read");let X;if(I){let J=-1;for(X=u;X<B;X++)if(ae(e,X)===ae(r,J===-1?0:X-J)){if(J===-1&&(J=X),X-J+1===K)return J*D}else J!==-1&&(X-=X-J),J=-1}else for(u+K>B&&(u=B-K),X=u;X>=0;X--){let J=!0;for(let ee=0;ee<K;ee++)if(ae(e,X+ee)!==ae(r,ee)){J=!1;break}if(J)return X}return-1}l(T,"arrayIndexOf"),t.prototype.includes=l(function(e,r,u){return this.indexOf(e,r,u)!==-1},"includes"),t.prototype.indexOf=l(function(e,r,u){return x(this,e,r,u,!0)},"indexOf"),t.prototype.lastIndexOf=l(function(e,r,u){return x(this,e,r,u,!1)},"lastIndexOf");function O(e,r,u,k){u=Number(u)||0;let I=e.length-u;k?(k=Number(k),k>I&&(k=I)):k=I;let D=r.length;k>D/2&&(k=D/2);let B;for(B=0;B<k;++B){let K=parseInt(r.substr(B*2,2),16);if(De(K))return B;e[u+B]=K}return B}l(O,"hexWrite");function b(e,r,u,k){return ke(Te(r,e.length-u),e,u,k)}l(b,"utf8Write");function P(e,r,u,k){return ke(To(r),e,u,k)}l(P,"asciiWrite");function C(e,r,u,k){return ke(io(r),e,u,k)}l(C,"base64Write");function q(e,r,u,k){return ke(Do(r,e.length-u),e,u,k)}l(q,"ucs2Write"),t.prototype.write=l(function(e,r,u,k){if(r===void 0)k="utf8",u=this.length,r=0;else if(u===void 0&&typeof r=="string")k=r,u=this.length,r=0;else if(isFinite(r))r=r>>>0,isFinite(u)?(u=u>>>0,k===void 0&&(k="utf8")):(k=u,u=void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");let I=this.length-r;if((u===void 0||u>I)&&(u=I),e.length>0&&(u<0||r<0)||r>this.length)throw new RangeError("Attempt to write outside buffer bounds");k||(k="utf8");let D=!1;for(;;)switch(k){case"hex":return O(this,e,r,u);case"utf8":case"utf-8":return b(this,e,r,u);case"ascii":case"latin1":case"binary":return P(this,e,r,u);case"base64":return C(this,e,r,u);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return q(this,e,r,u);default:if(D)throw new TypeError("Unknown encoding: "+k);k=(""+k).toLowerCase(),D=!0}},"write"),t.prototype.toJSON=l(function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}},"toJSON");function N(e,r,u){return r===0&&u===e.length?o.fromByteArray(e):o.fromByteArray(e.slice(r,u))}l(N,"base64Slice");function R(e,r,u){u=Math.min(e.length,u);let k=[],I=r;for(;I<u;){let D=e[I],B=null,K=D>239?4:D>223?3:D>191?2:1;if(I+K<=u){let ae,X,J,ee;switch(K){case 1:D<128&&(B=D);break;case 2:ae=e[I+1],(ae&192)===128&&(ee=(D&31)<<6|ae&63,ee>127&&(B=ee));break;case 3:ae=e[I+1],X=e[I+2],(ae&192)===128&&(X&192)===128&&(ee=(D&15)<<12|(ae&63)<<6|X&63,ee>2047&&(ee<55296||ee>57343)&&(B=ee));break;case 4:ae=e[I+1],X=e[I+2],J=e[I+3],(ae&192)===128&&(X&192)===128&&(J&192)===128&&(ee=(D&15)<<18|(ae&63)<<12|(X&63)<<6|J&63,ee>65535&&ee<1114112&&(B=ee))}}B===null?(B=65533,K=1):B>65535&&(B-=65536,k.push(B>>>10&1023|55296),B=56320|B&1023),k.push(B),I+=K}return j(k)}l(R,"utf8Slice");var V=4096;function j(e){let r=e.length;if(r<=V)return String.fromCharCode.apply(String,e);let u="",k=0;for(;k<r;)u+=String.fromCharCode.apply(String,e.slice(k,k+=V));return u}l(j,"decodeCodePointsArray");function H(e,r,u){let k="";u=Math.min(e.length,u);for(let I=r;I<u;++I)k+=String.fromCharCode(e[I]&127);return k}l(H,"asciiSlice");function Q(e,r,u){let k="";u=Math.min(e.length,u);for(let I=r;I<u;++I)k+=String.fromCharCode(e[I]);return k}l(Q,"latin1Slice");function W(e,r,u){let k=e.length;(!r||r<0)&&(r=0),(!u||u<0||u>k)&&(u=k);let I="";for(let D=r;D<u;++D)I+=on[e[D]];return I}l(W,"hexSlice");function re(e,r,u){let k=e.slice(r,u),I="";for(let D=0;D<k.length-1;D+=2)I+=String.fromCharCode(k[D]+k[D+1]*256);return I}l(re,"utf16leSlice"),t.prototype.slice=l(function(e,r){let u=this.length;e=~~e,r=r===void 0?u:~~r,e<0?(e+=u,e<0&&(e=0)):e>u&&(e=u),r<0?(r+=u,r<0&&(r=0)):r>u&&(r=u),r<e&&(r=e);let k=this.subarray(e,r);return Object.setPrototypeOf(k,t.prototype),k},"slice");function Z(e,r,u){if(e%1!==0||e<0)throw new RangeError("offset is not uint");if(e+r>u)throw new RangeError("Trying to access beyond buffer length")}l(Z,"checkOffset"),t.prototype.readUintLE=t.prototype.readUIntLE=l(function(e,r,u){e=e>>>0,r=r>>>0,u||Z(e,r,this.length);let k=this[e],I=1,D=0;for(;++D<r&&(I*=256);)k+=this[e+D]*I;return k},"readUIntLE"),t.prototype.readUintBE=t.prototype.readUIntBE=l(function(e,r,u){e=e>>>0,r=r>>>0,u||Z(e,r,this.length);let k=this[e+--r],I=1;for(;r>0&&(I*=256);)k+=this[e+--r]*I;return k},"readUIntBE"),t.prototype.readUint8=t.prototype.readUInt8=l(function(e,r){return e=e>>>0,r||Z(e,1,this.length),this[e]},"readUInt8"),t.prototype.readUint16LE=t.prototype.readUInt16LE=l(function(e,r){return e=e>>>0,r||Z(e,2,this.length),this[e]|this[e+1]<<8},"readUInt16LE"),t.prototype.readUint16BE=t.prototype.readUInt16BE=l(function(e,r){return e=e>>>0,r||Z(e,2,this.length),this[e]<<8|this[e+1]},"readUInt16BE"),t.prototype.readUint32LE=t.prototype.readUInt32LE=l(function(e,r){return e=e>>>0,r||Z(e,4,this.length),(this[e]|this[e+1]<<8|this[e+2]<<16)+this[e+3]*16777216},"readUInt32LE"),t.prototype.readUint32BE=t.prototype.readUInt32BE=l(function(e,r){return e=e>>>0,r||Z(e,4,this.length),this[e]*16777216+(this[e+1]<<16|this[e+2]<<8|this[e+3])},"readUInt32BE"),t.prototype.readBigUInt64LE=pe(l(function(e){e=e>>>0,fe(e,"offset");let r=this[e],u=this[e+7];(r===void 0||u===void 0)&&be(e,this.length-8);let k=r+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24,I=this[++e]+this[++e]*2**8+this[++e]*2**16+u*2**24;return BigInt(k)+(BigInt(I)<<BigInt(32))},"readBigUInt64LE")),t.prototype.readBigUInt64BE=pe(l(function(e){e=e>>>0,fe(e,"offset");let r=this[e],u=this[e+7];(r===void 0||u===void 0)&&be(e,this.length-8);let k=r*2**24+this[++e]*2**16+this[++e]*2**8+this[++e],I=this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+u;return(BigInt(k)<<BigInt(32))+BigInt(I)},"readBigUInt64BE")),t.prototype.readIntLE=l(function(e,r,u){e=e>>>0,r=r>>>0,u||Z(e,r,this.length);let k=this[e],I=1,D=0;for(;++D<r&&(I*=256);)k+=this[e+D]*I;return I*=128,k>=I&&(k-=Math.pow(2,8*r)),k},"readIntLE"),t.prototype.readIntBE=l(function(e,r,u){e=e>>>0,r=r>>>0,u||Z(e,r,this.length);let k=r,I=1,D=this[e+--k];for(;k>0&&(I*=256);)D+=this[e+--k]*I;return I*=128,D>=I&&(D-=Math.pow(2,8*r)),D},"readIntBE"),t.prototype.readInt8=l(function(e,r){return e=e>>>0,r||Z(e,1,this.length),this[e]&128?(255-this[e]+1)*-1:this[e]},"readInt8"),t.prototype.readInt16LE=l(function(e,r){e=e>>>0,r||Z(e,2,this.length);let u=this[e]|this[e+1]<<8;return u&32768?u|4294901760:u},"readInt16LE"),t.prototype.readInt16BE=l(function(e,r){e=e>>>0,r||Z(e,2,this.length);let u=this[e+1]|this[e]<<8;return u&32768?u|4294901760:u},"readInt16BE"),t.prototype.readInt32LE=l(function(e,r){return e=e>>>0,r||Z(e,4,this.length),this[e]|this[e+1]<<8|this[e+2]<<16|this[e+3]<<24},"readInt32LE"),t.prototype.readInt32BE=l(function(e,r){return e=e>>>0,r||Z(e,4,this.length),this[e]<<24|this[e+1]<<16|this[e+2]<<8|this[e+3]},"readInt32BE"),t.prototype.readBigInt64LE=pe(l(function(e){e=e>>>0,fe(e,"offset");let r=this[e],u=this[e+7];(r===void 0||u===void 0)&&be(e,this.length-8);let k=this[e+4]+this[e+5]*2**8+this[e+6]*2**16+(u<<24);return(BigInt(k)<<BigInt(32))+BigInt(r+this[++e]*2**8+this[++e]*2**16+this[++e]*2**24)},"readBigInt64LE")),t.prototype.readBigInt64BE=pe(l(function(e){e=e>>>0,fe(e,"offset");let r=this[e],u=this[e+7];(r===void 0||u===void 0)&&be(e,this.length-8);let k=(r<<24)+this[++e]*2**16+this[++e]*2**8+this[++e];return(BigInt(k)<<BigInt(32))+BigInt(this[++e]*2**24+this[++e]*2**16+this[++e]*2**8+u)},"readBigInt64BE")),t.prototype.readFloatLE=l(function(e,r){return e=e>>>0,r||Z(e,4,this.length),s.read(this,e,!0,23,4)},"readFloatLE"),t.prototype.readFloatBE=l(function(e,r){return e=e>>>0,r||Z(e,4,this.length),s.read(this,e,!1,23,4)},"readFloatBE"),t.prototype.readDoubleLE=l(function(e,r){return e=e>>>0,r||Z(e,8,this.length),s.read(this,e,!0,52,8)},"readDoubleLE"),t.prototype.readDoubleBE=l(function(e,r){return e=e>>>0,r||Z(e,8,this.length),s.read(this,e,!1,52,8)},"readDoubleBE");function se(e,r,u,k,I,D){if(!t.isBuffer(e))throw new TypeError('"buffer" argument must be a Buffer instance');if(r>I||r<D)throw new RangeError('"value" argument is out of bounds');if(u+k>e.length)throw new RangeError("Index out of range")}l(se,"checkInt"),t.prototype.writeUintLE=t.prototype.writeUIntLE=l(function(e,r,u,k){if(e=+e,r=r>>>0,u=u>>>0,!k){let B=Math.pow(2,8*u)-1;se(this,e,r,u,B,0)}let I=1,D=0;for(this[r]=e&255;++D<u&&(I*=256);)this[r+D]=e/I&255;return r+u},"writeUIntLE"),t.prototype.writeUintBE=t.prototype.writeUIntBE=l(function(e,r,u,k){if(e=+e,r=r>>>0,u=u>>>0,!k){let B=Math.pow(2,8*u)-1;se(this,e,r,u,B,0)}let I=u-1,D=1;for(this[r+I]=e&255;--I>=0&&(D*=256);)this[r+I]=e/D&255;return r+u},"writeUIntBE"),t.prototype.writeUint8=t.prototype.writeUInt8=l(function(e,r,u){return e=+e,r=r>>>0,u||se(this,e,r,1,255,0),this[r]=e&255,r+1},"writeUInt8"),t.prototype.writeUint16LE=t.prototype.writeUInt16LE=l(function(e,r,u){return e=+e,r=r>>>0,u||se(this,e,r,2,65535,0),this[r]=e&255,this[r+1]=e>>>8,r+2},"writeUInt16LE"),t.prototype.writeUint16BE=t.prototype.writeUInt16BE=l(function(e,r,u){return e=+e,r=r>>>0,u||se(this,e,r,2,65535,0),this[r]=e>>>8,this[r+1]=e&255,r+2},"writeUInt16BE"),t.prototype.writeUint32LE=t.prototype.writeUInt32LE=l(function(e,r,u){return e=+e,r=r>>>0,u||se(this,e,r,4,4294967295,0),this[r+3]=e>>>24,this[r+2]=e>>>16,this[r+1]=e>>>8,this[r]=e&255,r+4},"writeUInt32LE"),t.prototype.writeUint32BE=t.prototype.writeUInt32BE=l(function(e,r,u){return e=+e,r=r>>>0,u||se(this,e,r,4,4294967295,0),this[r]=e>>>24,this[r+1]=e>>>16,this[r+2]=e>>>8,this[r+3]=e&255,r+4},"writeUInt32BE");function Ze(e,r,u,k,I){to(r,k,I,e,u,7);let D=Number(r&BigInt(4294967295));e[u++]=D,D=D>>8,e[u++]=D,D=D>>8,e[u++]=D,D=D>>8,e[u++]=D;let B=Number(r>>BigInt(32)&BigInt(4294967295));return e[u++]=B,B=B>>8,e[u++]=B,B=B>>8,e[u++]=B,B=B>>8,e[u++]=B,u}l(Ze,"wrtBigUInt64LE");function eo(e,r,u,k,I){to(r,k,I,e,u,7);let D=Number(r&BigInt(4294967295));e[u+7]=D,D=D>>8,e[u+6]=D,D=D>>8,e[u+5]=D,D=D>>8,e[u+4]=D;let B=Number(r>>BigInt(32)&BigInt(4294967295));return e[u+3]=B,B=B>>8,e[u+2]=B,B=B>>8,e[u+1]=B,B=B>>8,e[u]=B,u+8}l(eo,"wrtBigUInt64BE"),t.prototype.writeBigUInt64LE=pe(l(function(e,r=0){return Ze(this,e,r,BigInt(0),BigInt("0xffffffffffffffff"))},"writeBigUInt64LE")),t.prototype.writeBigUInt64BE=pe(l(function(e,r=0){return eo(this,e,r,BigInt(0),BigInt("0xffffffffffffffff"))},"writeBigUInt64BE")),t.prototype.writeIntLE=l(function(e,r,u,k){if(e=+e,r=r>>>0,!k){let K=Math.pow(2,8*u-1);se(this,e,r,u,K-1,-K)}let I=0,D=1,B=0;for(this[r]=e&255;++I<u&&(D*=256);)e<0&&B===0&&this[r+I-1]!==0&&(B=1),this[r+I]=(e/D>>0)-B&255;return r+u},"writeIntLE"),t.prototype.writeIntBE=l(function(e,r,u,k){if(e=+e,r=r>>>0,!k){let K=Math.pow(2,8*u-1);se(this,e,r,u,K-1,-K)}let I=u-1,D=1,B=0;for(this[r+I]=e&255;--I>=0&&(D*=256);)e<0&&B===0&&this[r+I+1]!==0&&(B=1),this[r+I]=(e/D>>0)-B&255;return r+u},"writeIntBE"),t.prototype.writeInt8=l(function(e,r,u){return e=+e,r=r>>>0,u||se(this,e,r,1,127,-128),e<0&&(e=255+e+1),this[r]=e&255,r+1},"writeInt8"),t.prototype.writeInt16LE=l(function(e,r,u){return e=+e,r=r>>>0,u||se(this,e,r,2,32767,-32768),this[r]=e&255,this[r+1]=e>>>8,r+2},"writeInt16LE"),t.prototype.writeInt16BE=l(function(e,r,u){return e=+e,r=r>>>0,u||se(this,e,r,2,32767,-32768),this[r]=e>>>8,this[r+1]=e&255,r+2},"writeInt16BE"),t.prototype.writeInt32LE=l(function(e,r,u){return e=+e,r=r>>>0,u||se(this,e,r,4,2147483647,-2147483648),this[r]=e&255,this[r+1]=e>>>8,this[r+2]=e>>>16,this[r+3]=e>>>24,r+4},"writeInt32LE"),t.prototype.writeInt32BE=l(function(e,r,u){return e=+e,r=r>>>0,u||se(this,e,r,4,2147483647,-2147483648),e<0&&(e=4294967295+e+1),this[r]=e>>>24,this[r+1]=e>>>16,this[r+2]=e>>>8,this[r+3]=e&255,r+4},"writeInt32BE"),t.prototype.writeBigInt64LE=pe(l(function(e,r=0){return Ze(this,e,r,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))},"writeBigInt64LE")),t.prototype.writeBigInt64BE=pe(l(function(e,r=0){return eo(this,e,r,-BigInt("0x8000000000000000"),BigInt("0x7fffffffffffffff"))},"writeBigInt64BE"));function oo(e,r,u,k,I,D){if(u+k>e.length)throw new RangeError("Index out of range");if(u<0)throw new RangeError("Index out of range")}l(oo,"checkIEEE754");function ao(e,r,u,k,I){return r=+r,u=u>>>0,I||oo(e,r,u,4,34028234663852886e22,-34028234663852886e22),s.write(e,r,u,k,23,4),u+4}l(ao,"writeFloat"),t.prototype.writeFloatLE=l(function(e,r,u){return ao(this,e,r,!0,u)},"writeFloatLE"),t.prototype.writeFloatBE=l(function(e,r,u){return ao(this,e,r,!1,u)},"writeFloatBE");function no(e,r,u,k,I){return r=+r,u=u>>>0,I||oo(e,r,u,8,17976931348623157e292,-17976931348623157e292),s.write(e,r,u,k,52,8),u+8}l(no,"writeDouble"),t.prototype.writeDoubleLE=l(function(e,r,u){return no(this,e,r,!0,u)},"writeDoubleLE"),t.prototype.writeDoubleBE=l(function(e,r,u){return no(this,e,r,!1,u)},"writeDoubleBE"),t.prototype.copy=l(function(e,r,u,k){if(!t.isBuffer(e))throw new TypeError("argument should be a Buffer");if(u||(u=0),!k&&k!==0&&(k=this.length),r>=e.length&&(r=e.length),r||(r=0),k>0&&k<u&&(k=u),k===u||e.length===0||this.length===0)return 0;if(r<0)throw new RangeError("targetStart out of bounds");if(u<0||u>=this.length)throw new RangeError("Index out of range");if(k<0)throw new RangeError("sourceEnd out of bounds");k>this.length&&(k=this.length),e.length-r<k-u&&(k=e.length-r+u);let I=k-u;return this===e&&typeof Uint8Array.prototype.copyWithin=="function"?this.copyWithin(r,u,k):Uint8Array.prototype.set.call(e,this.subarray(u,k),r),I},"copy"),t.prototype.fill=l(function(e,r,u,k){if(typeof e=="string"){if(typeof r=="string"?(k=r,r=0,u=this.length):typeof u=="string"&&(k=u,u=this.length),k!==void 0&&typeof k!="string")throw new TypeError("encoding must be a string");if(typeof k=="string"&&!t.isEncoding(k))throw new TypeError("Unknown encoding: "+k);if(e.length===1){let D=e.charCodeAt(0);(k==="utf8"&&D<128||k==="latin1")&&(e=D)}}else typeof e=="number"?e=e&255:typeof e=="boolean"&&(e=Number(e));if(r<0||this.length<r||this.length<u)throw new RangeError("Out of range index");if(u<=r)return this;r=r>>>0,u=u===void 0?this.length:u>>>0,e||(e=0);let I;if(typeof e=="number")for(I=r;I<u;++I)this[I]=e;else{let D=t.isBuffer(e)?e:t.from(e,k),B=D.length;if(B===0)throw new TypeError('The value "'+e+'" is invalid for argument "value"');for(I=0;I<u-r;++I)this[I+r]=D[I%B]}return this},"fill");var ye={};function Oe(e,r,u){var k;ye[e]=(k=class extends u{constructor(){super(),Object.defineProperty(this,"message",{value:r.apply(this,arguments),writable:!0,configurable:!0}),this.name=`${this.name} [${e}]`,this.stack,delete this.name}get code(){return e}set code(I){Object.defineProperty(this,"code",{configurable:!0,enumerable:!0,value:I,writable:!0})}toString(){return`${this.name} [${e}]: ${this.message}`}},l(k,"NodeError"),k)}l(Oe,"E"),Oe("ERR_BUFFER_OUT_OF_BOUNDS",function(e){return e?`${e} is outside of buffer bounds`:"Attempt to access memory outside buffer bounds"},RangeError),Oe("ERR_INVALID_ARG_TYPE",function(e,r){return`The "${e}" argument must be of type number. Received type ${typeof r}`},TypeError),Oe("ERR_OUT_OF_RANGE",function(e,r,u){let k=`The value of "${e}" is out of range.`,I=u;return Number.isInteger(u)&&Math.abs(u)>2**32?I=so(String(u)):typeof u=="bigint"&&(I=String(u),(u>BigInt(2)**BigInt(32)||u<-(BigInt(2)**BigInt(32)))&&(I=so(I)),I+="n"),k+=` It must be ${r}. Received ${I}`,k},RangeError);function so(e){let r="",u=e.length,k=e[0]==="-"?1:0;for(;u>=k+4;u-=3)r=`_${e.slice(u-3,u)}${r}`;return`${e.slice(0,u)}${r}`}l(so,"addNumericalSeparator");function Ro(e,r,u){fe(r,"offset"),(e[r]===void 0||e[r+u]===void 0)&&be(r,e.length-(u+1))}l(Ro,"checkBounds");function to(e,r,u,k,I,D){if(e>u||e<r){let B=typeof r=="bigint"?"n":"",K;throw D>3?r===0||r===BigInt(0)?K=`>= 0${B} and < 2${B} ** ${(D+1)*8}${B}`:K=`>= -(2${B} ** ${(D+1)*8-1}${B}) and < 2 ** ${(D+1)*8-1}${B}`:K=`>= ${r}${B} and <= ${u}${B}`,new ye.ERR_OUT_OF_RANGE("value",K,e)}Ro(k,I,D)}l(to,"checkIntBI");function fe(e,r){if(typeof e!="number")throw new ye.ERR_INVALID_ARG_TYPE(r,"number",e)}l(fe,"validateNumber");function be(e,r,u){throw Math.floor(e)!==e?(fe(e,u),new ye.ERR_OUT_OF_RANGE(u||"offset","an integer",e)):r<0?new ye.ERR_BUFFER_OUT_OF_BOUNDS:new ye.ERR_OUT_OF_RANGE(u||"offset",`>= ${u?1:0} and <= ${r}`,e)}l(be,"boundsError");var en=/[^+/0-9A-Za-z-_]/g;function Oo(e){if(e=e.split("=")[0],e=e.trim().replace(en,""),e.length<2)return"";for(;e.length%4!==0;)e=e+"=";return e}l(Oo,"base64clean");function Te(e,r){r=r||1/0;let u,k=e.length,I=null,D=[];for(let B=0;B<k;++B){if(u=e.charCodeAt(B),u>55295&&u<57344){if(!I){if(u>56319){(r-=3)>-1&&D.push(239,191,189);continue}else if(B+1===k){(r-=3)>-1&&D.push(239,191,189);continue}I=u;continue}if(u<56320){(r-=3)>-1&&D.push(239,191,189),I=u;continue}u=(I-55296<<10|u-56320)+65536}else I&&(r-=3)>-1&&D.push(239,191,189);if(I=null,u<128){if((r-=1)<0)break;D.push(u)}else if(u<2048){if((r-=2)<0)break;D.push(u>>6|192,u&63|128)}else if(u<65536){if((r-=3)<0)break;D.push(u>>12|224,u>>6&63|128,u&63|128)}else if(u<1114112){if((r-=4)<0)break;D.push(u>>18|240,u>>12&63|128,u>>6&63|128,u&63|128)}else throw new Error("Invalid code point")}return D}l(Te,"utf8ToBytes");function To(e){let r=[];for(let u=0;u<e.length;++u)r.push(e.charCodeAt(u)&255);return r}l(To,"asciiToBytes");function Do(e,r){let u,k,I,D=[];for(let B=0;B<e.length&&!((r-=2)<0);++B)u=e.charCodeAt(B),k=u>>8,I=u%256,D.push(I),D.push(k);return D}l(Do,"utf16leToBytes");function io(e){return o.toByteArray(Oo(e))}l(io,"base64ToBytes");function ke(e,r,u,k){let I;for(I=0;I<k&&!(I+u>=r.length||I>=e.length);++I)r[I+u]=e[I];return I}l(ke,"blitBuffer");function le(e,r){return e instanceof r||e!=null&&e.constructor!=null&&e.constructor.name!=null&&e.constructor.name===r.name}l(le,"isInstance");function De(e){return e!==e}l(De,"numberIsNaN");var on=(function(){let e="0123456789abcdef",r=new Array(256);for(let u=0;u<16;++u){let k=u*16;for(let I=0;I<16;++I)r[k+I]=e[u]+e[I]}return r})();function pe(e){return typeof BigInt>"u"?Mo:e}l(pe,"defineBigIntMethod");function Mo(){throw new Error("BigInt not supported")}l(Mo,"BufferBigIntNotDefined")}),je,yo,mn,$,G,F=te(()=>{"use strict";je=globalThis,yo=globalThis.setImmediate??(p=>setTimeout(p,0)),mn=globalThis.clearImmediate??(p=>clearTimeout(p)),$=typeof globalThis.Buffer=="function"&&typeof globalThis.Buffer.allocUnsafe=="function"?globalThis.Buffer:pn().Buffer,G=globalThis.process??{},G.env??(G.env={});try{G.nextTick(()=>{})}catch{let p=Promise.resolve();G.nextTick=p.then.bind(p)}}),ve=Y((p,o)=>{"use strict";F();var s=typeof Reflect=="object"?Reflect:null,i=s&&typeof s.apply=="function"?s.apply:l(function(x,T,O){return Function.prototype.apply.call(x,T,O)},"ReflectApply"),a;s&&typeof s.ownKeys=="function"?a=s.ownKeys:Object.getOwnPropertySymbols?a=l(function(x){return Object.getOwnPropertyNames(x).concat(Object.getOwnPropertySymbols(x))},"ReflectOwnKeys"):a=l(function(x){return Object.getOwnPropertyNames(x)},"ReflectOwnKeys");function n(x){console&&console.warn&&console.warn(x)}l(n,"ProcessEmitWarning");var c=Number.isNaN||l(function(x){return x!==x},"NumberIsNaN");function t(){t.init.call(this)}l(t,"EventEmitter"),o.exports=t,o.exports.once=E,t.EventEmitter=t,t.prototype._events=void 0,t.prototype._eventsCount=0,t.prototype._maxListeners=void 0;var m=10;function y(x){if(typeof x!="function")throw new TypeError('The "listener" argument must be of type Function. Received type '+typeof x)}l(y,"checkListener"),Object.defineProperty(t,"defaultMaxListeners",{enumerable:!0,get:l(function(){return m},"get"),set:l(function(x){if(typeof x!="number"||x<0||c(x))throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received '+x+".");m=x},"set")}),t.init=function(){(this._events===void 0||this._events===Object.getPrototypeOf(this)._events)&&(this._events=Object.create(null),this._eventsCount=0),this._maxListeners=this._maxListeners||void 0},t.prototype.setMaxListeners=l(function(x){if(typeof x!="number"||x<0||c(x))throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received '+x+".");return this._maxListeners=x,this},"setMaxListeners");function v(x){return x._maxListeners===void 0?t.defaultMaxListeners:x._maxListeners}l(v,"_getMaxListeners"),t.prototype.getMaxListeners=l(function(){return v(this)},"getMaxListeners"),t.prototype.emit=l(function(x){for(var T=[],O=1;O<arguments.length;O++)T.push(arguments[O]);var b=x==="error",P=this._events;if(P!==void 0)b=b&&P.error===void 0;else if(!b)return!1;if(b){var C;if(T.length>0&&(C=T[0]),C instanceof Error)throw C;var q=new Error("Unhandled error."+(C?" ("+C.message+")":""));throw q.context=C,q}var N=P[x];if(N===void 0)return!1;if(typeof N=="function")i(N,this,T);else for(var R=N.length,V=g(N,R),O=0;O<R;++O)i(V[O],this,T);return!0},"emit");function w(x,T,O,b){var P,C,q;if(y(O),C=x._events,C===void 0?(C=x._events=Object.create(null),x._eventsCount=0):(C.newListener!==void 0&&(x.emit("newListener",T,O.listener?O.listener:O),C=x._events),q=C[T]),q===void 0)q=C[T]=O,++x._eventsCount;else if(typeof q=="function"?q=C[T]=b?[O,q]:[q,O]:b?q.unshift(O):q.push(O),P=v(x),P>0&&q.length>P&&!q.warned){q.warned=!0;var N=new Error("Possible EventEmitter memory leak detected. "+q.length+" "+String(T)+" listeners added. Use emitter.setMaxListeners() to increase limit");N.name="MaxListenersExceededWarning",N.emitter=x,N.type=T,N.count=q.length,n(N)}return x}l(w,"_addListener"),t.prototype.addListener=l(function(x,T){return w(this,x,T,!1)},"addListener"),t.prototype.on=t.prototype.addListener,t.prototype.prependListener=l(function(x,T){return w(this,x,T,!0)},"prependListener");function f(){if(!this.fired)return this.target.removeListener(this.type,this.wrapFn),this.fired=!0,arguments.length===0?this.listener.call(this.target):this.listener.apply(this.target,arguments)}l(f,"onceWrapper");function S(x,T,O){var b={fired:!1,wrapFn:void 0,target:x,type:T,listener:O},P=f.bind(b);return P.listener=O,b.wrapFn=P,P}l(S,"_onceWrap"),t.prototype.once=l(function(x,T){return y(T),this.on(x,S(this,x,T)),this},"once"),t.prototype.prependOnceListener=l(function(x,T){return y(T),this.prependListener(x,S(this,x,T)),this},"prependOnceListener"),t.prototype.removeListener=l(function(x,T){var O,b,P,C,q;if(y(T),b=this._events,b===void 0)return this;if(O=b[x],O===void 0)return this;if(O===T||O.listener===T)--this._eventsCount===0?this._events=Object.create(null):(delete b[x],b.removeListener&&this.emit("removeListener",x,O.listener||T));else if(typeof O!="function"){for(P=-1,C=O.length-1;C>=0;C--)if(O[C]===T||O[C].listener===T){q=O[C].listener,P=C;break}if(P<0)return this;P===0?O.shift():A(O,P),O.length===1&&(b[x]=O[0]),b.removeListener!==void 0&&this.emit("removeListener",x,q||T)}return this},"removeListener"),t.prototype.off=t.prototype.removeListener,t.prototype.removeAllListeners=l(function(x){var T,O,b;if(O=this._events,O===void 0)return this;if(O.removeListener===void 0)return arguments.length===0?(this._events=Object.create(null),this._eventsCount=0):O[x]!==void 0&&(--this._eventsCount===0?this._events=Object.create(null):delete O[x]),this;if(arguments.length===0){var P=Object.keys(O),C;for(b=0;b<P.length;++b)C=P[b],C!=="removeListener"&&this.removeAllListeners(C);return this.removeAllListeners("removeListener"),this._events=Object.create(null),this._eventsCount=0,this}if(T=O[x],typeof T=="function")this.removeListener(x,T);else if(T!==void 0)for(b=T.length-1;b>=0;b--)this.removeListener(x,T[b]);return this},"removeAllListeners");function h(x,T,O){var b=x._events;if(b===void 0)return[];var P=b[T];return P===void 0?[]:typeof P=="function"?O?[P.listener||P]:[P]:O?_(P):g(P,P.length)}l(h,"_listeners"),t.prototype.listeners=l(function(x){return h(this,x,!0)},"listeners"),t.prototype.rawListeners=l(function(x){return h(this,x,!1)},"rawListeners"),t.listenerCount=function(x,T){return typeof x.listenerCount=="function"?x.listenerCount(T):d.call(x,T)},t.prototype.listenerCount=d;function d(x){var T=this._events;if(T!==void 0){var O=T[x];if(typeof O=="function")return 1;if(O!==void 0)return O.length}return 0}l(d,"listenerCount"),t.prototype.eventNames=l(function(){return this._eventsCount>0?a(this._events):[]},"eventNames");function g(x,T){for(var O=new Array(T),b=0;b<T;++b)O[b]=x[b];return O}l(g,"arrayClone");function A(x,T){for(;T+1<x.length;T++)x[T]=x[T+1];x.pop()}l(A,"spliceOne");function _(x){for(var T=new Array(x.length),O=0;O<T.length;++O)T[O]=x[O].listener||x[O];return T}l(_,"unwrapListeners");function E(x,T){return new Promise(function(O,b){function P(q){x.removeListener(T,C),b(q)}l(P,"errorListener");function C(){typeof x.removeListener=="function"&&x.removeListener("error",P),O([].slice.call(arguments))}l(C,"resolver"),L(x,T,C,{once:!0}),T!=="error"&&M(x,P,{once:!0})})}l(E,"once");function M(x,T,O){typeof x.on=="function"&&L(x,"error",T,O)}l(M,"addErrorHandlerIfEventEmitter");function L(x,T,O,b){if(typeof x.on=="function")b.once?x.once(T,O):x.on(T,O);else if(typeof x.addEventListener=="function")x.addEventListener(T,l(function P(C){b.once&&x.removeEventListener(T,P),O(C)},"wrapListener"));else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type '+typeof x)}l(L,"eventTargetAgnosticAddListener")}),Ko={};ue(Ko,{Socket:()=>Ie,isIP:()=>Jo});function Jo(p){return 0}var Uo,uo,Ae,Ie,ze=te(()=>{"use strict";F(),Uo=ge(ve(),1),l(Jo,"isIP"),uo=/^[^.]+\./,Ae=class z extends Uo.EventEmitter{constructor(){super(...arguments),U(this,"opts",{}),U(this,"connecting",!1),U(this,"pending",!0),U(this,"writable",!0),U(this,"encrypted",!1),U(this,"authorized",!1),U(this,"destroyed",!1),U(this,"ws",null),U(this,"writeBuffer"),U(this,"tlsState",0),U(this,"tlsRead"),U(this,"tlsWrite")}static get poolQueryViaFetch(){return z.opts.poolQueryViaFetch??z.defaults.poolQueryViaFetch}static set poolQueryViaFetch(o){z.opts.poolQueryViaFetch=o}static get fetchEndpoint(){return z.opts.fetchEndpoint??z.defaults.fetchEndpoint}static set fetchEndpoint(o){z.opts.fetchEndpoint=o}static get fetchConnectionCache(){return!0}static set fetchConnectionCache(o){console.warn("The `fetchConnectionCache` option is deprecated (now always `true`)")}static get fetchFunction(){return z.opts.fetchFunction??z.defaults.fetchFunction}static set fetchFunction(o){z.opts.fetchFunction=o}static get webSocketConstructor(){return z.opts.webSocketConstructor??z.defaults.webSocketConstructor}static set webSocketConstructor(o){z.opts.webSocketConstructor=o}get webSocketConstructor(){return this.opts.webSocketConstructor??z.webSocketConstructor}set webSocketConstructor(o){this.opts.webSocketConstructor=o}static get wsProxy(){return z.opts.wsProxy??z.defaults.wsProxy}static set wsProxy(o){z.opts.wsProxy=o}get wsProxy(){return this.opts.wsProxy??z.wsProxy}set wsProxy(o){this.opts.wsProxy=o}static get coalesceWrites(){return z.opts.coalesceWrites??z.defaults.coalesceWrites}static set coalesceWrites(o){z.opts.coalesceWrites=o}get coalesceWrites(){return this.opts.coalesceWrites??z.coalesceWrites}set coalesceWrites(o){this.opts.coalesceWrites=o}static get useSecureWebSocket(){return z.opts.useSecureWebSocket??z.defaults.useSecureWebSocket}static set useSecureWebSocket(o){z.opts.useSecureWebSocket=o}get useSecureWebSocket(){return this.opts.useSecureWebSocket??z.useSecureWebSocket}set useSecureWebSocket(o){this.opts.useSecureWebSocket=o}static get forceDisablePgSSL(){return z.opts.forceDisablePgSSL??z.defaults.forceDisablePgSSL}static set forceDisablePgSSL(o){z.opts.forceDisablePgSSL=o}get forceDisablePgSSL(){return this.opts.forceDisablePgSSL??z.forceDisablePgSSL}set forceDisablePgSSL(o){this.opts.forceDisablePgSSL=o}static get disableSNI(){return z.opts.disableSNI??z.defaults.disableSNI}static set disableSNI(o){z.opts.disableSNI=o}get disableSNI(){return this.opts.disableSNI??z.disableSNI}set disableSNI(o){this.opts.disableSNI=o}static get disableWarningInBrowsers(){return z.opts.disableWarningInBrowsers??z.defaults.disableWarningInBrowsers}static set disableWarningInBrowsers(o){z.opts.disableWarningInBrowsers=o}get disableWarningInBrowsers(){return this.opts.disableWarningInBrowsers??z.disableWarningInBrowsers}set disableWarningInBrowsers(o){this.opts.disableWarningInBrowsers=o}static get pipelineConnect(){return z.opts.pipelineConnect??z.defaults.pipelineConnect}static set pipelineConnect(o){z.opts.pipelineConnect=o}get pipelineConnect(){return this.opts.pipelineConnect??z.pipelineConnect}set pipelineConnect(o){this.opts.pipelineConnect=o}static get subtls(){return z.opts.subtls??z.defaults.subtls}static set subtls(o){z.opts.subtls=o}get subtls(){return this.opts.subtls??z.subtls}set subtls(o){this.opts.subtls=o}static get pipelineTLS(){return z.opts.pipelineTLS??z.defaults.pipelineTLS}static set pipelineTLS(o){z.opts.pipelineTLS=o}get pipelineTLS(){return this.opts.pipelineTLS??z.pipelineTLS}set pipelineTLS(o){this.opts.pipelineTLS=o}static get rootCerts(){return z.opts.rootCerts??z.defaults.rootCerts}static set rootCerts(o){z.opts.rootCerts=o}get rootCerts(){return this.opts.rootCerts??z.rootCerts}set rootCerts(o){this.opts.rootCerts=o}wsProxyAddrForHost(o,s){let i=this.wsProxy;if(i===void 0)throw new Error("No WebSocket proxy is configured. Please see https://github.com/neondatabase/serverless/blob/main/CONFIG.md#wsproxy-string--host-string-port-number--string--string");return typeof i=="function"?i(o,s):`${i}?address=${o}:${s}`}setNoDelay(){return this}setKeepAlive(){return this}ref(){return this}unref(){return this}connect(o,s,i){this.connecting=!0,i&&this.once("connect",i);let a=l(()=>{this.connecting=!1,this.pending=!1,this.emit("connect"),this.emit("ready")},"handleWebSocketOpen"),n=l((t,m=!1)=>{t.binaryType="arraybuffer",t.addEventListener("error",y=>{this.emit("error",y),this.emit("close")}),t.addEventListener("message",y=>{if(this.tlsState===0){let v=$.from(y.data);this.emit("data",v)}}),t.addEventListener("close",()=>{this.destroyed=!0,this.emit("close")}),m?a():t.addEventListener("open",a)},"configureWebSocket"),c;try{c=this.wsProxyAddrForHost(s,typeof o=="string"?parseInt(o,10):o)}catch(t){this.emit("error",t),this.emit("close");return}try{let t=(this.useSecureWebSocket?"wss:":"ws:")+"//"+c;if(this.webSocketConstructor!==void 0)this.ws=new this.webSocketConstructor(t),n(this.ws);else try{this.ws=new WebSocket(t),n(this.ws)}catch{this.ws=new __unstable_WebSocket(t),n(this.ws)}}catch(t){let m=(this.useSecureWebSocket?"https:":"http:")+"//"+c;fetch(m,{headers:{Upgrade:"websocket"}}).then(y=>{if(this.ws=y.webSocket,this.ws==null)throw t;this.ws.accept(),n(this.ws,!0)}).catch(y=>{this.emit("error",new Error(`All attempts to open a WebSocket to connect to the database failed. Please refer to https://github.com/neondatabase/serverless/blob/main/CONFIG.md#websocketconstructor-typeof-websocket--undefined. Details: ${y}`)),this.emit("close")})}}async startTls(o){if(this.subtls===void 0)throw new Error("For Postgres SSL connections, you must set `neonConfig.subtls` to the subtls library. See https://github.com/neondatabase/serverless/blob/main/CONFIG.md for more information.");this.tlsState=1;let s=await this.subtls.TrustedCert.databaseFromPEM(this.rootCerts),i=new this.subtls.WebSocketReadQueue(this.ws),a=i.read.bind(i),n=this.rawWrite.bind(this),{read:c,write:t}=await this.subtls.startTls(o,s,a,n,{useSNI:!this.disableSNI,expectPreData:this.pipelineTLS?new Uint8Array([83]):void 0});this.tlsRead=c,this.tlsWrite=t,this.tlsState=2,this.encrypted=!0,this.authorized=!0,this.emit("secureConnection",this),this.tlsReadLoop().catch(m=>{this.destroyed||(this.destroyed=!0,this.emit("error",m),this.ws?.close())})}async tlsReadLoop(){for(;;){let o=await this.tlsRead();if(o===void 0)break;{let s=$.from(o);this.emit("data",s)}}}rawWrite(o){if(!this.coalesceWrites){this.ws&&this.ws.send(o);return}if(this.writeBuffer===void 0)this.writeBuffer=o,setTimeout(()=>{this.ws&&this.ws.send(this.writeBuffer),this.writeBuffer=void 0},0);else{let s=new Uint8Array(this.writeBuffer.length+o.length);s.set(this.writeBuffer),s.set(o,this.writeBuffer.length),this.writeBuffer=s}}write(o,s="utf8",i=a=>{}){return o.length===0?(i(),!0):(typeof o=="string"&&(o=$.from(o,s)),this.tlsState===0?(this.rawWrite(o),i()):this.tlsState===1?this.once("secureConnection",()=>{this.write(o,s,i)}):(this.tlsWrite(o),i()),!0)}end(o=$.alloc(0),s="utf8",i=()=>{}){return this.write(o,s,()=>{this.ws?.close(),i()}),this}destroy(){return this.destroyed=!0,this.end()}},l(Ae,"Socket"),U(Ae,"defaults",{poolQueryViaFetch:!1,fetchEndpoint:l((p,o,s)=>{let i;return s?.jwtAuth?i=p.replace(uo,"apiauth."):i=p.replace(uo,"api."),"https://"+i+"/sql"},"fetchEndpoint"),fetchConnectionCache:!0,fetchFunction:void 0,webSocketConstructor:void 0,wsProxy:l(p=>p+"/v2","wsProxy"),useSecureWebSocket:!0,forceDisablePgSSL:!0,coalesceWrites:!0,pipelineConnect:"password",subtls:void 0,rootCerts:"",pipelineTLS:!1,disableSNI:!1,disableWarningInBrowsers:!1}),U(Ae,"opts",{}),Ie=Ae}),Xo=Y(p=>{"use strict";F(),p.parse=function(a,n){return new s(a,n).parse()};var o=class Zo{constructor(n,c){this.source=n,this.transform=c||i,this.position=0,this.entries=[],this.recorded=[],this.dimension=0}isEof(){return this.position>=this.source.length}nextCharacter(){var n=this.source[this.position++];return n==="\\"?{value:this.source[this.position++],escaped:!0}:{value:n,escaped:!1}}record(n){this.recorded.push(n)}newEntry(n){var c;(this.recorded.length>0||n)&&(c=this.recorded.join(""),c==="NULL"&&!n&&(c=null),c!==null&&(c=this.transform(c)),this.entries.push(c),this.recorded=[])}consumeDimensions(){if(this.source[0]==="[")for(;!this.isEof();){var n=this.nextCharacter();if(n.value==="=")break}}parse(n){var c,t,m;for(this.consumeDimensions();!this.isEof();)if(c=this.nextCharacter(),c.value==="{"&&!m)this.dimension++,this.dimension>1&&(t=new Zo(this.source.substr(this.position-1),this.transform),this.entries.push(t.parse(!0)),this.position+=t.position-2);else if(c.value==="}"&&!m){if(this.dimension--,!this.dimension&&(this.newEntry(),n))return this.entries}else c.value==='"'&&!c.escaped?(m&&this.newEntry(!0),m=!m):c.value===","&&!m?this.newEntry():this.record(c.value);if(this.dimension!==0)throw new Error("array dimension not balanced");return this.entries}};l(o,"ArrayParser");var s=o;function i(a){return a}l(i,"identity")}),ea=Y((p,o)=>{F();var s=Xo();o.exports={create:l(function(i,a){return{parse:l(function(){return s.parse(i,a)},"parse")}},"create")}}),hn=Y((p,o)=>{"use strict";F();var s=/(\d{1,})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})(\.\d{1,})?.*?( BC)?$/,i=/^(\d{1,})-(\d{2})-(\d{2})( BC)?$/,a=/([Z+-])(\d{2})?:?(\d{2})?:?(\d{2})?/,n=/^-?infinity$/;o.exports=l(function(v){if(n.test(v))return Number(v.replace("i","I"));var w=s.exec(v);if(!w)return c(v)||null;var f=!!w[8],S=parseInt(w[1],10);f&&(S=m(S));var h=parseInt(w[2],10)-1,d=w[3],g=parseInt(w[4],10),A=parseInt(w[5],10),_=parseInt(w[6],10),E=w[7];E=E?1e3*parseFloat(E):0;var M,L=t(v);return L!=null?(M=new Date(Date.UTC(S,h,d,g,A,_,E)),y(S)&&M.setUTCFullYear(S),L!==0&&M.setTime(M.getTime()-L)):(M=new Date(S,h,d,g,A,_,E),y(S)&&M.setFullYear(S)),M},"parseDate");function c(v){var w=i.exec(v);if(w){var f=parseInt(w[1],10),S=!!w[4];S&&(f=m(f));var h=parseInt(w[2],10)-1,d=w[3],g=new Date(f,h,d);return y(f)&&g.setFullYear(f),g}}l(c,"getDate");function t(v){if(v.endsWith("+00"))return 0;var w=a.exec(v.split(" ")[1]);if(w){var f=w[1];if(f==="Z")return 0;var S=f==="-"?-1:1,h=parseInt(w[2],10)*3600+parseInt(w[3]||0,10)*60+parseInt(w[4]||0,10);return h*S*1e3}}l(t,"timeZoneOffset");function m(v){return-(v-1)}l(m,"bcYearToNegativeYear");function y(v){return v>=0&&v<100}l(y,"is0To99")}),gn=Y((p,o)=>{F(),o.exports=i;var s=Object.prototype.hasOwnProperty;function i(a){for(var n=1;n<arguments.length;n++){var c=arguments[n];for(var t in c)s.call(c,t)&&(a[t]=c[t])}return a}l(i,"extend")}),fn=Y((p,o)=>{"use strict";F();var s=gn();o.exports=i;function i(_){if(!(this instanceof i))return new i(_);s(this,A(_))}l(i,"PostgresInterval");var a=["seconds","minutes","hours","days","months","years"];i.prototype.toPostgres=function(){var _=a.filter(this.hasOwnProperty,this);return this.milliseconds&&_.indexOf("seconds")<0&&_.push("seconds"),_.length===0?"0":_.map(function(E){var M=this[E]||0;return E==="seconds"&&this.milliseconds&&(M=(M+this.milliseconds/1e3).toFixed(6).replace(/\.?0+$/,"")),M+" "+E},this).join(" ")};var n={years:"Y",months:"M",days:"D",hours:"H",minutes:"M",seconds:"S"},c=["years","months","days"],t=["hours","minutes","seconds"];i.prototype.toISOString=i.prototype.toISO=function(){var _=c.map(M,this).join(""),E=t.map(M,this).join("");return"P"+_+"T"+E;function M(L){var x=this[L]||0;return L==="seconds"&&this.milliseconds&&(x=(x+this.milliseconds/1e3).toFixed(6).replace(/0+$/,"")),x+n[L]}};var m="([+-]?\\d+)",y=m+"\\s+years?",v=m+"\\s+mons?",w=m+"\\s+days?",f="([+-])?([\\d]*):(\\d\\d):(\\d\\d)\\.?(\\d{1,6})?",S=new RegExp([y,v,w,f].map(function(_){return"("+_+")?"}).join("\\s*")),h={years:2,months:4,days:6,hours:9,minutes:10,seconds:11,milliseconds:12},d=["hours","minutes","seconds","milliseconds"];function g(_){var E=_+"000000".slice(_.length);return parseInt(E,10)/1e3}l(g,"parseMilliseconds");function A(_){if(!_)return{};var E=S.exec(_),M=E[8]==="-";return Object.keys(h).reduce(function(L,x){var T=h[x],O=E[T];return!O||(O=x==="milliseconds"?g(O):parseInt(O,10),!O)||(M&&~d.indexOf(x)&&(O*=-1),L[x]=O),L},{})}l(A,"parse")}),vn=Y((p,o)=>{"use strict";F();var s=$.from||$;o.exports=l(function(i){if(/^\\x/.test(i))return s(i.substr(2),"hex");for(var a="",n=0;n<i.length;)if(i[n]!=="\\")a+=i[n],++n;else if(/[0-7]{3}/.test(i.substr(n+1,3)))a+=String.fromCharCode(parseInt(i.substr(n+1,3),8)),n+=4;else{for(var c=1;n+c<i.length&&i[n+c]==="\\";)c++;for(var t=0;t<Math.floor(c/2);++t)a+="\\";n+=Math.floor(c/2)*2}return s(a,"binary")},"parseBytea")}),yn=Y((p,o)=>{F();var s=Xo(),i=ea(),a=hn(),n=fn(),c=vn();function t(b){return l(function(P){return P===null?P:b(P)},"nullAllowed")}l(t,"allowNull");function m(b){return b===null?b:b==="TRUE"||b==="t"||b==="true"||b==="y"||b==="yes"||b==="on"||b==="1"}l(m,"parseBool");function y(b){return b?s.parse(b,m):null}l(y,"parseBoolArray");function v(b){return parseInt(b,10)}l(v,"parseBaseTenInt");function w(b){return b?s.parse(b,t(v)):null}l(w,"parseIntegerArray");function f(b){return b?s.parse(b,t(function(P){return M(P).trim()})):null}l(f,"parseBigIntegerArray");var S=l(function(b){if(!b)return null;var P=i.create(b,function(C){return C!==null&&(C=x(C)),C});return P.parse()},"parsePointArray"),h=l(function(b){if(!b)return null;var P=i.create(b,function(C){return C!==null&&(C=parseFloat(C)),C});return P.parse()},"parseFloatArray"),d=l(function(b){if(!b)return null;var P=i.create(b);return P.parse()},"parseStringArray"),g=l(function(b){if(!b)return null;var P=i.create(b,function(C){return C!==null&&(C=a(C)),C});return P.parse()},"parseDateArray"),A=l(function(b){if(!b)return null;var P=i.create(b,function(C){return C!==null&&(C=n(C)),C});return P.parse()},"parseIntervalArray"),_=l(function(b){return b?s.parse(b,t(c)):null},"parseByteAArray"),E=l(function(b){return parseInt(b,10)},"parseInteger"),M=l(function(b){var P=String(b);return/^\d+$/.test(P)?P:b},"parseBigInteger"),L=l(function(b){return b?s.parse(b,t(JSON.parse)):null},"parseJsonArray"),x=l(function(b){return b[0]!=="("?null:(b=b.substring(1,b.length-1).split(","),{x:parseFloat(b[0]),y:parseFloat(b[1])})},"parsePoint"),T=l(function(b){if(b[0]!=="<"&&b[1]!=="(")return null;for(var P="(",C="",q=!1,N=2;N<b.length-1;N++){if(q||(P+=b[N]),b[N]===")"){q=!0;continue}else if(!q)continue;b[N]!==","&&(C+=b[N])}var R=x(P);return R.radius=parseFloat(C),R},"parseCircle"),O=l(function(b){b(20,M),b(21,E),b(23,E),b(26,E),b(700,parseFloat),b(701,parseFloat),b(16,m),b(1082,a),b(1114,a),b(1184,a),b(600,x),b(651,d),b(718,T),b(1e3,y),b(1001,_),b(1005,w),b(1007,w),b(1028,w),b(1016,f),b(1017,S),b(1021,h),b(1022,h),b(1231,h),b(1014,d),b(1015,d),b(1008,d),b(1009,d),b(1040,d),b(1041,d),b(1115,g),b(1182,g),b(1185,g),b(1186,n),b(1187,A),b(17,c),b(114,JSON.parse.bind(JSON)),b(3802,JSON.parse.bind(JSON)),b(199,L),b(3807,L),b(3907,d),b(2951,d),b(791,d),b(1183,d),b(1270,d)},"init");o.exports={init:O}}),bn=Y((p,o)=>{"use strict";F();var s=1e6;function i(a){var n=a.readInt32BE(0),c=a.readUInt32BE(4),t="";n<0&&(n=~n+(c===0),c=~c+1>>>0,t="-");var m="",y,v,w,f,S,h;{if(y=n%s,n=n/s>>>0,v=4294967296*y+c,c=v/s>>>0,w=""+(v-s*c),c===0&&n===0)return t+w+m;for(f="",S=6-w.length,h=0;h<S;h++)f+="0";m=f+w+m}{if(y=n%s,n=n/s>>>0,v=4294967296*y+c,c=v/s>>>0,w=""+(v-s*c),c===0&&n===0)return t+w+m;for(f="",S=6-w.length,h=0;h<S;h++)f+="0";m=f+w+m}{if(y=n%s,n=n/s>>>0,v=4294967296*y+c,c=v/s>>>0,w=""+(v-s*c),c===0&&n===0)return t+w+m;for(f="",S=6-w.length,h=0;h<S;h++)f+="0";m=f+w+m}return y=n%s,v=4294967296*y+c,w=""+v%s,t+w+m}l(i,"readInt8"),o.exports=i}),wn=Y((p,o)=>{F();var s=bn(),i=l(function(d,g,A,_,E){A=A||0,_=_||!1,E=E||function(q,N,R){return q*Math.pow(2,R)+N};var M=A>>3,L=l(function(q){return _?~q&255:q},"inv"),x=255,T=8-A%8;g<T&&(x=255<<8-g&255,T=g),A&&(x=x>>A%8);var O=0;A%8+g>=8&&(O=E(0,L(d[M])&x,T));for(var b=g+A>>3,P=M+1;P<b;P++)O=E(O,L(d[P]),8);var C=(g+A)%8;return C>0&&(O=E(O,L(d[b])>>8-C,C)),O},"parseBits"),a=l(function(d,g,A){var _=Math.pow(2,A-1)-1,E=i(d,1),M=i(d,A,1);if(M===0)return 0;var L=1,x=l(function(O,b,P){O===0&&(O=1);for(var C=1;C<=P;C++)L/=2,(b&1<<P-C)>0&&(O+=L);return O},"parsePrecisionBits"),T=i(d,g,A+1,!1,x);return M==Math.pow(2,A+1)-1?T===0?E===0?1/0:-1/0:NaN:(E===0?1:-1)*Math.pow(2,M-_)*T},"parseFloatFromBits"),n=l(function(d){return i(d,1)==1?-1*(i(d,15,1,!0)+1):i(d,15,1)},"parseInt16"),c=l(function(d){return i(d,1)==1?-1*(i(d,31,1,!0)+1):i(d,31,1)},"parseInt32"),t=l(function(d){return a(d,23,8)},"parseFloat32"),m=l(function(d){return a(d,52,11)},"parseFloat64"),y=l(function(d){var g=i(d,16,32);if(g==49152)return NaN;for(var A=Math.pow(1e4,i(d,16,16)),_=0,E=[],M=i(d,16),L=0;L<M;L++)_+=i(d,16,64+16*L)*A,A/=1e4;var x=Math.pow(10,i(d,16,48));return(g===0?1:-1)*Math.round(_*x)/x},"parseNumeric"),v=l(function(d,g){var A=i(g,1),_=i(g,63,1),E=new Date((A===0?1:-1)*_/1e3+9466848e5);return d||E.setTime(E.getTime()+E.getTimezoneOffset()*6e4),E.usec=_%1e3,E.getMicroSeconds=function(){return this.usec},E.setMicroSeconds=function(M){this.usec=M},E.getUTCMicroSeconds=function(){return this.usec},E},"parseDate"),w=l(function(d){for(var g=i(d,32),A=i(d,32,32),_=i(d,32,64),E=96,M=[],L=0;L<g;L++)M[L]=i(d,32,E),E+=32,E+=32;var x=l(function(O){var b=i(d,32,E);if(E+=32,b==4294967295)return null;var P;if(O==23||O==20)return P=i(d,b*8,E),E+=b*8,P;if(O==25)return P=d.toString(this.encoding,E>>3,(E+=b<<3)>>3),P;console.log("ERROR: ElementType not implemented: "+O)},"parseElement"),T=l(function(O,b){var P=[],C;if(O.length>1){var q=O.shift();for(C=0;C<q;C++)P[C]=T(O,b);O.unshift(q)}else for(C=0;C<O[0];C++)P[C]=x(b);return P},"parse");return T(M,_)},"parseArray"),f=l(function(d){return d.toString("utf8")},"parseText"),S=l(function(d){return d===null?null:i(d,8)>0},"parseBool"),h=l(function(d){d(20,s),d(21,n),d(23,c),d(26,c),d(1700,y),d(700,t),d(701,m),d(16,S),d(1114,v.bind(null,!1)),d(1184,v.bind(null,!0)),d(1e3,w),d(1007,w),d(1016,w),d(1008,w),d(1009,w),d(25,f)},"init");o.exports={init:h}}),Sn=Y((p,o)=>{F(),o.exports={BOOL:16,BYTEA:17,CHAR:18,INT8:20,INT2:21,INT4:23,REGPROC:24,TEXT:25,OID:26,TID:27,XID:28,CID:29,JSON:114,XML:142,PG_NODE_TREE:194,SMGR:210,PATH:602,POLYGON:604,CIDR:650,FLOAT4:700,FLOAT8:701,ABSTIME:702,RELTIME:703,TINTERVAL:704,CIRCLE:718,MACADDR8:774,MONEY:790,MACADDR:829,INET:869,ACLITEM:1033,BPCHAR:1042,VARCHAR:1043,DATE:1082,TIME:1083,TIMESTAMP:1114,TIMESTAMPTZ:1184,INTERVAL:1186,TIMETZ:1266,BIT:1560,VARBIT:1562,NUMERIC:1700,REFCURSOR:1790,REGPROCEDURE:2202,REGOPER:2203,REGOPERATOR:2204,REGCLASS:2205,REGTYPE:2206,UUID:2950,TXID_SNAPSHOT:2970,PG_LSN:3220,PG_NDISTINCT:3361,PG_DEPENDENCIES:3402,TSVECTOR:3614,TSQUERY:3615,GTSVECTOR:3642,REGCONFIG:3734,REGDICTIONARY:3769,JSONB:3802,REGNAMESPACE:4089,REGROLE:4096}}),Ue=Y(p=>{F();var o=yn(),s=wn(),i=ea(),a=Sn();p.getTypeParser=t,p.setTypeParser=m,p.arrayParser=i,p.builtins=a;var n={text:{},binary:{}};function c(y){return String(y)}l(c,"noParse");function t(y,v){return v=v||"text",n[v]&&n[v][y]||c}l(t,"getTypeParser");function m(y,v,w){typeof v=="function"&&(w=v,v="text"),n[v][y]=w}l(m,"setTypeParser"),o.init(function(y,v){n.text[y]=v}),s.init(function(y,v){n.binary[y]=v})}),bo=Y((p,o)=>{"use strict";F();var s=Ue();function i(a){this._types=a||s,this.text={},this.binary={}}l(i,"TypeOverrides"),i.prototype.getOverrides=function(a){switch(a){case"text":return this.text;case"binary":return this.binary;default:return{}}},i.prototype.setTypeParser=function(a,n,c){typeof n=="function"&&(c=n,n="text"),this.getOverrides(n)[a]=c},i.prototype.getTypeParser=function(a,n){return n=n||"text",this.getOverrides(n)[a]||this._types.getTypeParser(a,n)},o.exports=i});function Ce(p){let o=1779033703,s=3144134277,i=1013904242,a=2773480762,n=1359893119,c=2600822924,t=528734635,m=1541459225,y=0,v=0,w=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],f=l((_,E)=>_>>>E|_<<32-E,"rrot"),S=new Uint32Array(64),h=new Uint8Array(64),d=l(()=>{for(let P=0,C=0;P<16;P++,C+=4)S[P]=h[C]<<24|h[C+1]<<16|h[C+2]<<8|h[C+3];for(let P=16;P<64;P++){let C=f(S[P-15],7)^f(S[P-15],18)^S[P-15]>>>3,q=f(S[P-2],17)^f(S[P-2],19)^S[P-2]>>>10;S[P]=S[P-16]+C+S[P-7]+q|0}let _=o,E=s,M=i,L=a,x=n,T=c,O=t,b=m;for(let P=0;P<64;P++){let C=f(x,6)^f(x,11)^f(x,25),q=x&T^~x&O,N=b+C+q+w[P]+S[P]|0,R=f(_,2)^f(_,13)^f(_,22),V=_&E^_&M^E&M,j=R+V|0;b=O,O=T,T=x,x=L+N|0,L=M,M=E,E=_,_=N+j|0}o=o+_|0,s=s+E|0,i=i+M|0,a=a+L|0,n=n+x|0,c=c+T|0,t=t+O|0,m=m+b|0,v=0},"process"),g=l(_=>{typeof _=="string"&&(_=new TextEncoder().encode(_));for(let E=0;E<_.length;E++)h[v++]=_[E],v===64&&d();y+=_.length},"add"),A=l(()=>{if(h[v++]=128,v==64&&d(),v+8>64){for(;v<64;)h[v++]=0;d()}for(;v<58;)h[v++]=0;let _=y*8;h[v++]=_/1099511627776&255,h[v++]=_/4294967296&255,h[v++]=_>>>24,h[v++]=_>>>16&255,h[v++]=_>>>8&255,h[v++]=_&255,d();let E=new Uint8Array(32);return E[0]=o>>>24,E[1]=o>>>16&255,E[2]=o>>>8&255,E[3]=o&255,E[4]=s>>>24,E[5]=s>>>16&255,E[6]=s>>>8&255,E[7]=s&255,E[8]=i>>>24,E[9]=i>>>16&255,E[10]=i>>>8&255,E[11]=i&255,E[12]=a>>>24,E[13]=a>>>16&255,E[14]=a>>>8&255,E[15]=a&255,E[16]=n>>>24,E[17]=n>>>16&255,E[18]=n>>>8&255,E[19]=n&255,E[20]=c>>>24,E[21]=c>>>16&255,E[22]=c>>>8&255,E[23]=c&255,E[24]=t>>>24,E[25]=t>>>16&255,E[26]=t>>>8&255,E[27]=t&255,E[28]=m>>>24,E[29]=m>>>16&255,E[30]=m>>>8&255,E[31]=m&255,E},"digest");return p===void 0?{add:g,digest:A}:(g(p),A())}var xn=te(()=>{"use strict";F(),l(Ce,"sha256")}),me,mo,kn=te(()=>{"use strict";F(),me=class de{constructor(){U(this,"_dataLength",0),U(this,"_bufferLength",0),U(this,"_state",new Int32Array(4)),U(this,"_buffer",new ArrayBuffer(68)),U(this,"_buffer8"),U(this,"_buffer32"),this._buffer8=new Uint8Array(this._buffer,0,68),this._buffer32=new Uint32Array(this._buffer,0,17),this.start()}static hashByteArray(o,s=!1){return this.onePassHasher.start().appendByteArray(o).end(s)}static hashStr(o,s=!1){return this.onePassHasher.start().appendStr(o).end(s)}static hashAsciiStr(o,s=!1){return this.onePassHasher.start().appendAsciiStr(o).end(s)}static _hex(o){let s=de.hexChars,i=de.hexOut,a,n,c,t;for(t=0;t<4;t+=1)for(n=t*8,a=o[t],c=0;c<8;c+=2)i[n+1+c]=s.charAt(a&15),a>>>=4,i[n+0+c]=s.charAt(a&15),a>>>=4;return i.join("")}static _md5cycle(o,s){let i=o[0],a=o[1],n=o[2],c=o[3];i+=(a&n|~a&c)+s[0]-680876936|0,i=(i<<7|i>>>25)+a|0,c+=(i&a|~i&n)+s[1]-389564586|0,c=(c<<12|c>>>20)+i|0,n+=(c&i|~c&a)+s[2]+606105819|0,n=(n<<17|n>>>15)+c|0,a+=(n&c|~n&i)+s[3]-1044525330|0,a=(a<<22|a>>>10)+n|0,i+=(a&n|~a&c)+s[4]-176418897|0,i=(i<<7|i>>>25)+a|0,c+=(i&a|~i&n)+s[5]+1200080426|0,c=(c<<12|c>>>20)+i|0,n+=(c&i|~c&a)+s[6]-1473231341|0,n=(n<<17|n>>>15)+c|0,a+=(n&c|~n&i)+s[7]-45705983|0,a=(a<<22|a>>>10)+n|0,i+=(a&n|~a&c)+s[8]+1770035416|0,i=(i<<7|i>>>25)+a|0,c+=(i&a|~i&n)+s[9]-1958414417|0,c=(c<<12|c>>>20)+i|0,n+=(c&i|~c&a)+s[10]-42063|0,n=(n<<17|n>>>15)+c|0,a+=(n&c|~n&i)+s[11]-1990404162|0,a=(a<<22|a>>>10)+n|0,i+=(a&n|~a&c)+s[12]+1804603682|0,i=(i<<7|i>>>25)+a|0,c+=(i&a|~i&n)+s[13]-40341101|0,c=(c<<12|c>>>20)+i|0,n+=(c&i|~c&a)+s[14]-1502002290|0,n=(n<<17|n>>>15)+c|0,a+=(n&c|~n&i)+s[15]+1236535329|0,a=(a<<22|a>>>10)+n|0,i+=(a&c|n&~c)+s[1]-165796510|0,i=(i<<5|i>>>27)+a|0,c+=(i&n|a&~n)+s[6]-1069501632|0,c=(c<<9|c>>>23)+i|0,n+=(c&a|i&~a)+s[11]+643717713|0,n=(n<<14|n>>>18)+c|0,a+=(n&i|c&~i)+s[0]-373897302|0,a=(a<<20|a>>>12)+n|0,i+=(a&c|n&~c)+s[5]-701558691|0,i=(i<<5|i>>>27)+a|0,c+=(i&n|a&~n)+s[10]+38016083|0,c=(c<<9|c>>>23)+i|0,n+=(c&a|i&~a)+s[15]-660478335|0,n=(n<<14|n>>>18)+c|0,a+=(n&i|c&~i)+s[4]-405537848|0,a=(a<<20|a>>>12)+n|0,i+=(a&c|n&~c)+s[9]+568446438|0,i=(i<<5|i>>>27)+a|0,c+=(i&n|a&~n)+s[14]-1019803690|0,c=(c<<9|c>>>23)+i|0,n+=(c&a|i&~a)+s[3]-187363961|0,n=(n<<14|n>>>18)+c|0,a+=(n&i|c&~i)+s[8]+1163531501|0,a=(a<<20|a>>>12)+n|0,i+=(a&c|n&~c)+s[13]-1444681467|0,i=(i<<5|i>>>27)+a|0,c+=(i&n|a&~n)+s[2]-51403784|0,c=(c<<9|c>>>23)+i|0,n+=(c&a|i&~a)+s[7]+1735328473|0,n=(n<<14|n>>>18)+c|0,a+=(n&i|c&~i)+s[12]-1926607734|0,a=(a<<20|a>>>12)+n|0,i+=(a^n^c)+s[5]-378558|0,i=(i<<4|i>>>28)+a|0,c+=(i^a^n)+s[8]-2022574463|0,c=(c<<11|c>>>21)+i|0,n+=(c^i^a)+s[11]+1839030562|0,n=(n<<16|n>>>16)+c|0,a+=(n^c^i)+s[14]-35309556|0,a=(a<<23|a>>>9)+n|0,i+=(a^n^c)+s[1]-1530992060|0,i=(i<<4|i>>>28)+a|0,c+=(i^a^n)+s[4]+1272893353|0,c=(c<<11|c>>>21)+i|0,n+=(c^i^a)+s[7]-155497632|0,n=(n<<16|n>>>16)+c|0,a+=(n^c^i)+s[10]-1094730640|0,a=(a<<23|a>>>9)+n|0,i+=(a^n^c)+s[13]+681279174|0,i=(i<<4|i>>>28)+a|0,c+=(i^a^n)+s[0]-358537222|0,c=(c<<11|c>>>21)+i|0,n+=(c^i^a)+s[3]-722521979|0,n=(n<<16|n>>>16)+c|0,a+=(n^c^i)+s[6]+76029189|0,a=(a<<23|a>>>9)+n|0,i+=(a^n^c)+s[9]-640364487|0,i=(i<<4|i>>>28)+a|0,c+=(i^a^n)+s[12]-421815835|0,c=(c<<11|c>>>21)+i|0,n+=(c^i^a)+s[15]+530742520|0,n=(n<<16|n>>>16)+c|0,a+=(n^c^i)+s[2]-995338651|0,a=(a<<23|a>>>9)+n|0,i+=(n^(a|~c))+s[0]-198630844|0,i=(i<<6|i>>>26)+a|0,c+=(a^(i|~n))+s[7]+1126891415|0,c=(c<<10|c>>>22)+i|0,n+=(i^(c|~a))+s[14]-1416354905|0,n=(n<<15|n>>>17)+c|0,a+=(c^(n|~i))+s[5]-57434055|0,a=(a<<21|a>>>11)+n|0,i+=(n^(a|~c))+s[12]+1700485571|0,i=(i<<6|i>>>26)+a|0,c+=(a^(i|~n))+s[3]-1894986606|0,c=(c<<10|c>>>22)+i|0,n+=(i^(c|~a))+s[10]-1051523|0,n=(n<<15|n>>>17)+c|0,a+=(c^(n|~i))+s[1]-2054922799|0,a=(a<<21|a>>>11)+n|0,i+=(n^(a|~c))+s[8]+1873313359|0,i=(i<<6|i>>>26)+a|0,c+=(a^(i|~n))+s[15]-30611744|0,c=(c<<10|c>>>22)+i|0,n+=(i^(c|~a))+s[6]-1560198380|0,n=(n<<15|n>>>17)+c|0,a+=(c^(n|~i))+s[13]+1309151649|0,a=(a<<21|a>>>11)+n|0,i+=(n^(a|~c))+s[4]-145523070|0,i=(i<<6|i>>>26)+a|0,c+=(a^(i|~n))+s[11]-1120210379|0,c=(c<<10|c>>>22)+i|0,n+=(i^(c|~a))+s[2]+718787259|0,n=(n<<15|n>>>17)+c|0,a+=(c^(n|~i))+s[9]-343485551|0,a=(a<<21|a>>>11)+n|0,o[0]=i+o[0]|0,o[1]=a+o[1]|0,o[2]=n+o[2]|0,o[3]=c+o[3]|0}start(){return this._dataLength=0,this._bufferLength=0,this._state.set(de.stateIdentity),this}appendStr(o){let s=this._buffer8,i=this._buffer32,a=this._bufferLength,n,c;for(c=0;c<o.length;c+=1){if(n=o.charCodeAt(c),n<128)s[a++]=n;else if(n<2048)s[a++]=(n>>>6)+192,s[a++]=n&63|128;else if(n<55296||n>56319)s[a++]=(n>>>12)+224,s[a++]=n>>>6&63|128,s[a++]=n&63|128;else{if(n=(n-55296)*1024+(o.charCodeAt(++c)-56320)+65536,n>1114111)throw new Error("Unicode standard supports code points up to U+10FFFF");s[a++]=(n>>>18)+240,s[a++]=n>>>12&63|128,s[a++]=n>>>6&63|128,s[a++]=n&63|128}a>=64&&(this._dataLength+=64,de._md5cycle(this._state,i),a-=64,i[0]=i[16])}return this._bufferLength=a,this}appendAsciiStr(o){let s=this._buffer8,i=this._buffer32,a=this._bufferLength,n,c=0;for(;;){for(n=Math.min(o.length-c,64-a);n--;)s[a++]=o.charCodeAt(c++);if(a<64)break;this._dataLength+=64,de._md5cycle(this._state,i),a=0}return this._bufferLength=a,this}appendByteArray(o){let s=this._buffer8,i=this._buffer32,a=this._bufferLength,n,c=0;for(;;){for(n=Math.min(o.length-c,64-a);n--;)s[a++]=o[c++];if(a<64)break;this._dataLength+=64,de._md5cycle(this._state,i),a=0}return this._bufferLength=a,this}getState(){let o=this._state;return{buffer:String.fromCharCode.apply(null,Array.from(this._buffer8)),buflen:this._bufferLength,length:this._dataLength,state:[o[0],o[1],o[2],o[3]]}}setState(o){let s=o.buffer,i=o.state,a=this._state,n;for(this._dataLength=o.length,this._bufferLength=o.buflen,a[0]=i[0],a[1]=i[1],a[2]=i[2],a[3]=i[3],n=0;n<s.length;n+=1)this._buffer8[n]=s.charCodeAt(n)}end(o=!1){let s=this._bufferLength,i=this._buffer8,a=this._buffer32,n=(s>>2)+1;this._dataLength+=s;let c=this._dataLength*8;if(i[s]=128,i[s+1]=i[s+2]=i[s+3]=0,a.set(de.buffer32Identity.subarray(n),n),s>55&&(de._md5cycle(this._state,a),a.set(de.buffer32Identity)),c<=4294967295)a[14]=c;else{let t=c.toString(16).match(/(.*?)(.{0,8})$/);if(t===null)return;let m=parseInt(t[2],16),y=parseInt(t[1],16)||0;a[14]=m,a[15]=y}return de._md5cycle(this._state,a),o?this._state:de._hex(this._state)}},l(me,"Md5"),U(me,"stateIdentity",new Int32Array([1732584193,-271733879,-1732584194,271733878])),U(me,"buffer32Identity",new Int32Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0])),U(me,"hexChars","0123456789abcdef"),U(me,"hexOut",[]),U(me,"onePassHasher",new me),mo=me}),wo={};ue(wo,{createHash:()=>aa,createHmac:()=>na,randomBytes:()=>oa});function oa(p){return crypto.getRandomValues($.alloc(p))}function aa(p){if(p==="sha256")return{update:l(function(o){return{digest:l(function(){return $.from(Ce(o))},"digest")}},"update")};if(p==="md5")return{update:l(function(o){return{digest:l(function(){return typeof o=="string"?mo.hashStr(o):mo.hashByteArray(o)},"digest")}},"update")};throw new Error(`Hash type '${p}' not supported`)}function na(p,o){if(p!=="sha256")throw new Error(`Only sha256 is supported (requested: '${p}')`);return{update:l(function(s){return{digest:l(function(){typeof o=="string"&&(o=new TextEncoder().encode(o)),typeof s=="string"&&(s=new TextEncoder().encode(s));let i=o.length;if(i>64)o=Ce(o);else if(i<64){let m=new Uint8Array(64);m.set(o),o=m}let a=new Uint8Array(64),n=new Uint8Array(64);for(let m=0;m<64;m++)a[m]=54^o[m],n[m]=92^o[m];let c=new Uint8Array(s.length+64);c.set(a,0),c.set(s,64);let t=new Uint8Array(96);return t.set(n,0),t.set(Ce(c),64),$.from(Ce(t))},"digest")}},"update")}}var sa=te(()=>{"use strict";F(),xn(),kn(),l(oa,"randomBytes"),l(aa,"createHash"),l(na,"createHmac")}),He=Y((p,o)=>{"use strict";F(),o.exports={host:"localhost",user:G.platform==="win32"?G.env.USERNAME:G.env.USER,database:void 0,password:null,connectionString:void 0,port:5432,rows:0,binary:!1,max:10,idleTimeoutMillis:3e4,client_encoding:"",ssl:!1,application_name:void 0,fallback_application_name:void 0,options:void 0,parseInputDatesAsUTC:!1,statement_timeout:!1,lock_timeout:!1,idle_in_transaction_session_timeout:!1,query_timeout:!1,connect_timeout:0,keepalives:1,keepalives_idle:0};var s=Ue(),i=s.getTypeParser(20,"text"),a=s.getTypeParser(1016,"text");o.exports.__defineSetter__("parseInt8",function(n){s.setTypeParser(20,"text",n?s.getTypeParser(23,"text"):i),s.setTypeParser(1016,"text",n?s.getTypeParser(1007,"text"):a)})}),$e=Y((p,o)=>{"use strict";F();var s=(sa(),ne(wo)),i=He();function a(h){var d=h.replace(/\\/g,"\\\\").replace(/"/g,'\\"');return'"'+d+'"'}l(a,"escapeElement");function n(h){for(var d="{",g=0;g<h.length;g++)g>0&&(d=d+","),h[g]===null||typeof h[g]>"u"?d=d+"NULL":Array.isArray(h[g])?d=d+n(h[g]):h[g]instanceof $?d+="\\\\x"+h[g].toString("hex"):d+=a(c(h[g]));return d=d+"}",d}l(n,"arrayString");var c=l(function(h,d){if(h==null)return null;if(h instanceof $)return h;if(ArrayBuffer.isView(h)){var g=$.from(h.buffer,h.byteOffset,h.byteLength);return g.length===h.byteLength?g:g.slice(h.byteOffset,h.byteOffset+h.byteLength)}return h instanceof Date?i.parseInputDatesAsUTC?v(h):y(h):Array.isArray(h)?n(h):typeof h=="object"?t(h,d):h.toString()},"prepareValue");function t(h,d){if(h&&typeof h.toPostgres=="function"){if(d=d||[],d.indexOf(h)!==-1)throw new Error('circular reference detected while preparing "'+h+'" for query');return d.push(h),c(h.toPostgres(c),d)}return JSON.stringify(h)}l(t,"prepareObject");function m(h,d){for(h=""+h;h.length<d;)h="0"+h;return h}l(m,"pad");function y(h){var d=-h.getTimezoneOffset(),g=h.getFullYear(),A=g<1;A&&(g=Math.abs(g)+1);var _=m(g,4)+"-"+m(h.getMonth()+1,2)+"-"+m(h.getDate(),2)+"T"+m(h.getHours(),2)+":"+m(h.getMinutes(),2)+":"+m(h.getSeconds(),2)+"."+m(h.getMilliseconds(),3);return d<0?(_+="-",d*=-1):_+="+",_+=m(Math.floor(d/60),2)+":"+m(d%60,2),A&&(_+=" BC"),_}l(y,"dateToString");function v(h){var d=h.getUTCFullYear(),g=d<1;g&&(d=Math.abs(d)+1);var A=m(d,4)+"-"+m(h.getUTCMonth()+1,2)+"-"+m(h.getUTCDate(),2)+"T"+m(h.getUTCHours(),2)+":"+m(h.getUTCMinutes(),2)+":"+m(h.getUTCSeconds(),2)+"."+m(h.getUTCMilliseconds(),3);return A+="+00:00",g&&(A+=" BC"),A}l(v,"dateToStringUTC");function w(h,d,g){return h=typeof h=="string"?{text:h}:h,d&&(typeof d=="function"?h.callback=d:h.values=d),g&&(h.callback=g),h}l(w,"normalizeQueryConfig");var f=l(function(h){return s.createHash("md5").update(h,"utf-8").digest("hex")},"md5"),S=l(function(h,d,g){var A=f(d+h),_=f($.concat([$.from(A),g]));return"md5"+_},"postgresMd5PasswordHash");o.exports={prepareValue:l(function(h){return c(h)},"prepareValueWrapper"),normalizeQueryConfig:w,postgresMd5PasswordHash:S,md5:f}}),Pe={};ue(Pe,{default:()=>ta});var ta,Ge=te(()=>{"use strict";F(),ta={}}),_n=Y((p,o)=>{"use strict";F();var s=(sa(),ne(wo));function i(d){if(d.indexOf("SCRAM-SHA-256")===-1)throw new Error("SASL: Only mechanism SCRAM-SHA-256 is currently supported");let g=s.randomBytes(18).toString("base64");return{mechanism:"SCRAM-SHA-256",clientNonce:g,response:"n,,n=*,r="+g,message:"SASLInitialResponse"}}l(i,"startSession");function a(d,g,A){if(d.message!=="SASLInitialResponse")throw new Error("SASL: Last message was not SASLInitialResponse");if(typeof g!="string")throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: client password must be a string");if(typeof A!="string")throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: serverData must be a string");let _=y(A);if(_.nonce.startsWith(d.clientNonce)){if(_.nonce.length===d.clientNonce.length)throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce is too short")}else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce does not start with client nonce");var E=$.from(_.salt,"base64"),M=h(g,E,_.iteration),L=S(M,"Client Key"),x=f(L),T="n=*,r="+d.clientNonce,O="r="+_.nonce+",s="+_.salt+",i="+_.iteration,b="c=biws,r="+_.nonce,P=T+","+O+","+b,C=S(x,P),q=w(L,C),N=q.toString("base64"),R=S(M,"Server Key"),V=S(R,P);d.message="SASLResponse",d.serverSignature=V.toString("base64"),d.response=b+",p="+N}l(a,"continueSession");function n(d,g){if(d.message!=="SASLResponse")throw new Error("SASL: Last message was not SASLResponse");if(typeof g!="string")throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: serverData must be a string");let{serverSignature:A}=v(g);if(A!==d.serverSignature)throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature does not match")}l(n,"finalizeSession");function c(d){if(typeof d!="string")throw new TypeError("SASL: text must be a string");return d.split("").map((g,A)=>d.charCodeAt(A)).every(g=>g>=33&&g<=43||g>=45&&g<=126)}l(c,"isPrintableChars");function t(d){return/^(?:[a-zA-Z0-9+/]{4})*(?:[a-zA-Z0-9+/]{2}==|[a-zA-Z0-9+/]{3}=)?$/.test(d)}l(t,"isBase64");function m(d){if(typeof d!="string")throw new TypeError("SASL: attribute pairs text must be a string");return new Map(d.split(",").map(g=>{if(!/^.=/.test(g))throw new Error("SASL: Invalid attribute pair entry");let A=g[0],_=g.substring(2);return[A,_]}))}l(m,"parseAttributePairs");function y(d){let g=m(d),A=g.get("r");if(A){if(!c(A))throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce must only contain printable characters")}else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce missing");let _=g.get("s");if(_){if(!t(_))throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt must be base64")}else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt missing");let E=g.get("i");if(E){if(!/^[1-9][0-9]*$/.test(E))throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: invalid iteration count")}else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: iteration missing");let M=parseInt(E,10);return{nonce:A,salt:_,iteration:M}}l(y,"parseServerFirstMessage");function v(d){let g=m(d).get("v");if(g){if(!t(g))throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature must be base64")}else throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature is missing");return{serverSignature:g}}l(v,"parseServerFinalMessage");function w(d,g){if(!$.isBuffer(d))throw new TypeError("first argument must be a Buffer");if(!$.isBuffer(g))throw new TypeError("second argument must be a Buffer");if(d.length!==g.length)throw new Error("Buffer lengths must match");if(d.length===0)throw new Error("Buffers cannot be empty");return $.from(d.map((A,_)=>d[_]^g[_]))}l(w,"xorBuffers");function f(d){return s.createHash("sha256").update(d).digest()}l(f,"sha256");function S(d,g){return s.createHmac("sha256",d).update(g).digest()}l(S,"hmacSha256");function h(d,g,A){for(var _=S(d,$.concat([g,$.from([0,0,0,1])])),E=_,M=0;M<A-1;M++)_=S(d,_),E=w(E,_);return E}l(h,"Hi"),o.exports={startSession:i,continueSession:a,finalizeSession:n}}),So={};ue(So,{join:()=>ia});function ia(...p){return p.join("/")}var ra=te(()=>{"use strict";F(),l(ia,"join")}),xo={};ue(xo,{stat:()=>da});function da(p,o){o(new Error("No filesystem"))}var ca=te(()=>{"use strict";F(),l(da,"stat")}),ko={};ue(ko,{default:()=>la});var la,ua=te(()=>{"use strict";F(),la={}}),pa={};ue(pa,{StringDecoder:()=>ma});var po,ma,An=te(()=>{"use strict";F(),po=class{constructor(o){U(this,"td"),this.td=new TextDecoder(o)}write(o){return this.td.decode(o,{stream:!0})}end(o){return this.td.decode(o)}},l(po,"StringDecoder"),ma=po}),En=Y((p,o)=>{"use strict";F();var{Transform:s}=(ua(),ne(ko)),{StringDecoder:i}=(An(),ne(pa)),a=Symbol("last"),n=Symbol("decoder");function c(w,f,S){let h;if(this.overflow){if(h=this[n].write(w).split(this.matcher),h.length===1)return S();h.shift(),this.overflow=!1}else this[a]+=this[n].write(w),h=this[a].split(this.matcher);this[a]=h.pop();for(let d=0;d<h.length;d++)try{m(this,this.mapper(h[d]))}catch(g){return S(g)}if(this.overflow=this[a].length>this.maxLength,this.overflow&&!this.skipOverflow){S(new Error("maximum buffer reached"));return}S()}l(c,"transform");function t(w){if(this[a]+=this[n].end(),this[a])try{m(this,this.mapper(this[a]))}catch(f){return w(f)}w()}l(t,"flush");function m(w,f){f!==void 0&&w.push(f)}l(m,"push");function y(w){return w}l(y,"noop");function v(w,f,S){switch(w=w||/\r?\n/,f=f||y,S=S||{},arguments.length){case 1:typeof w=="function"?(f=w,w=/\r?\n/):typeof w=="object"&&!(w instanceof RegExp)&&!w[Symbol.split]&&(S=w,w=/\r?\n/);break;case 2:typeof w=="function"?(S=f,f=w,w=/\r?\n/):typeof f=="object"&&(S=f,f=y)}S=Object.assign({},S),S.autoDestroy=!0,S.transform=c,S.flush=t,S.readableObjectMode=!0;let h=new s(S);return h[a]="",h[n]=new i("utf8"),h.matcher=w,h.mapper=f,h.maxLength=S.maxLength,h.skipOverflow=S.skipOverflow||!1,h.overflow=!1,h._destroy=function(d,g){this._writableState.errorEmitted=!1,g(d)},h}l(v,"split"),o.exports=v}),Cn=Y((p,o)=>{"use strict";F();var s=(ra(),ne(So)),i=(ua(),ne(ko)).Stream,a=En(),n=(Ge(),ne(Pe)),c=5432,t=G.platform==="win32",m=G.stderr,y=56,v=7,w=61440,f=32768;function S(L){return(L&w)==f}l(S,"isRegFile");var h=["host","port","database","user","password"],d=h.length,g=h[d-1];function A(){var L=m instanceof i&&m.writable===!0;if(L){var x=Array.prototype.slice.call(arguments).concat(`
`);m.write(n.format.apply(n,x))}}l(A,"warn"),Object.defineProperty(o.exports,"isWin",{get:l(function(){return t},"get"),set:l(function(L){t=L},"set")}),o.exports.warnTo=function(L){var x=m;return m=L,x},o.exports.getFileName=function(L){var x=L||G.env,T=x.PGPASSFILE||(t?s.join(x.APPDATA||"./","postgresql","pgpass.conf"):s.join(x.HOME||"./",".pgpass"));return T},o.exports.usePgPass=function(L,x){return Object.prototype.hasOwnProperty.call(G.env,"PGPASSWORD")?!1:t?!0:(x=x||"<unkn>",S(L.mode)?L.mode&(y|v)?(A('WARNING: password file "%s" has group or world access; permissions should be u=rw (0600) or less',x),!1):!0:(A('WARNING: password file "%s" is not a plain file',x),!1))};var _=o.exports.match=function(L,x){return h.slice(0,-1).reduce(function(T,O,b){return b==1&&Number(L[O]||c)===Number(x[O])?T&&!0:T&&(x[O]==="*"||x[O]===L[O])},!0)};o.exports.getPassword=function(L,x,T){var O,b=x.pipe(a());function P(N){var R=E(N);R&&M(R)&&_(L,R)&&(O=R[g],b.end())}l(P,"onLine");var C=l(function(){x.destroy(),T(O)},"onEnd"),q=l(function(N){x.destroy(),A("WARNING: error on reading file: %s",N),T(void 0)},"onErr");x.on("error",q),b.on("data",P).on("end",C).on("error",q)};var E=o.exports.parseLine=function(L){if(L.length<11||L.match(/^\s+#/))return null;for(var x="",T="",O=0,b=0,P=0,C={},q=!1,N=l(function(V,j,H){var Q=L.substring(j,H);Object.hasOwnProperty.call(G.env,"PGPASS_NO_DEESCAPE")||(Q=Q.replace(/\\([:\\])/g,"$1")),C[h[V]]=Q},"addToObj"),R=0;R<L.length-1;R+=1){if(x=L.charAt(R+1),T=L.charAt(R),q=O==d-1,q){N(O,b);break}R>=0&&x==":"&&T!=="\\"&&(N(O,b,R+1),b=R+2,O+=1)}return C=Object.keys(C).length===d?C:null,C},M=o.exports.isValidEntry=function(L){for(var x={0:function(C){return C.length>0},1:function(C){return C==="*"?!0:(C=Number(C),isFinite(C)&&C>0&&C<9007199254740992&&Math.floor(C)===C)},2:function(C){return C.length>0},3:function(C){return C.length>0},4:function(C){return C.length>0}},T=0;T<h.length;T+=1){var O=x[T],b=L[h[T]]||"",P=O(b);if(!P)return!1}return!0}}),In=Y((p,o)=>{"use strict";F();var s=(ra(),ne(So)),i=(ca(),ne(xo)),a=Cn();o.exports=function(n,c){var t=a.getFileName();i.stat(t,function(m,y){if(m||!a.usePgPass(y,t))return c(void 0);var v=i.createReadStream(t);a.getPassword(n,v,c)})},o.exports.warnTo=a.warnTo}),ha={};ue(ha,{default:()=>ga});var ga,Pn=te(()=>{"use strict";F(),ga={}}),fa={};ue(fa,{parse:()=>va});function va(p,o=!1){let{protocol:s}=new URL(p),i="http:"+p.substring(s.length),{username:a,password:n,host:c,hostname:t,port:m,pathname:y,search:v,searchParams:w,hash:f}=new URL(i);n=decodeURIComponent(n),a=decodeURIComponent(a),y=decodeURIComponent(y);let S=a+":"+n,h=o?Object.fromEntries(w.entries()):v;return{href:p,protocol:s,auth:S,username:a,password:n,host:c,hostname:t,port:m,pathname:y,search:v,query:h,hash:f}}var Rn=te(()=>{"use strict";F(),l(va,"parse")}),ya=Y((p,o)=>{"use strict";F();var s=(Rn(),ne(fa)),i=(ca(),ne(xo));function a(n){if(n.charAt(0)==="/"){var t=n.split(" ");return{host:t[0],database:t[1]}}var c=s.parse(/ |%[^a-f0-9]|%[a-f0-9][^a-f0-9]/i.test(n)?encodeURI(n).replace(/\%25(\d\d)/g,"%$1"):n,!0),t=c.query;for(var m in t)Array.isArray(t[m])&&(t[m]=t[m][t[m].length-1]);var y=(c.auth||":").split(":");if(t.user=y[0],t.password=y.splice(1).join(":"),t.port=c.port,c.protocol=="socket:")return t.host=decodeURI(c.pathname),t.database=c.query.db,t.client_encoding=c.query.encoding,t;t.host||(t.host=c.hostname);var v=c.pathname;if(!t.host&&v&&/^%2f/i.test(v)){var w=v.split("/");t.host=decodeURIComponent(w[0]),v=w.splice(1).join("/")}switch(v&&v.charAt(0)==="/"&&(v=v.slice(1)||null),t.database=v&&decodeURI(v),(t.ssl==="true"||t.ssl==="1")&&(t.ssl=!0),t.ssl==="0"&&(t.ssl=!1),(t.sslcert||t.sslkey||t.sslrootcert||t.sslmode)&&(t.ssl={}),t.sslcert&&(t.ssl.cert=i.readFileSync(t.sslcert).toString()),t.sslkey&&(t.ssl.key=i.readFileSync(t.sslkey).toString()),t.sslrootcert&&(t.ssl.ca=i.readFileSync(t.sslrootcert).toString()),t.sslmode){case"disable":{t.ssl=!1;break}case"prefer":case"require":case"verify-ca":case"verify-full":break;case"no-verify":{t.ssl.rejectUnauthorized=!1;break}}return t}l(a,"parse"),o.exports=a,a.parse=a}),_o=Y((p,o)=>{"use strict";F();var s=(Pn(),ne(ha)),i=He(),a=ya().parse,n=l(function(w,f,S){return S===void 0?S=G.env["PG"+w.toUpperCase()]:S===!1||(S=G.env[S]),f[w]||S||i[w]},"val"),c=l(function(){switch(G.env.PGSSLMODE){case"disable":return!1;case"prefer":case"require":case"verify-ca":case"verify-full":return!0;case"no-verify":return{rejectUnauthorized:!1}}return i.ssl},"readSSLConfigFromEnvironment"),t=l(function(w){return"'"+(""+w).replace(/\\/g,"\\\\").replace(/'/g,"\\'")+"'"},"quoteParamValue"),m=l(function(w,f,S){var h=f[S];h!=null&&w.push(S+"="+t(h))},"add"),y=class{constructor(f){f=typeof f=="string"?a(f):f||{},f.connectionString&&(f=Object.assign({},f,a(f.connectionString))),this.user=n("user",f),this.database=n("database",f),this.database===void 0&&(this.database=this.user),this.port=parseInt(n("port",f),10),this.host=n("host",f),Object.defineProperty(this,"password",{configurable:!0,enumerable:!1,writable:!0,value:n("password",f)}),this.binary=n("binary",f),this.options=n("options",f),this.ssl=typeof f.ssl>"u"?c():f.ssl,typeof this.ssl=="string"&&this.ssl==="true"&&(this.ssl=!0),this.ssl==="no-verify"&&(this.ssl={rejectUnauthorized:!1}),this.ssl&&this.ssl.key&&Object.defineProperty(this.ssl,"key",{enumerable:!1}),this.client_encoding=n("client_encoding",f),this.replication=n("replication",f),this.isDomainSocket=!(this.host||"").indexOf("/"),this.application_name=n("application_name",f,"PGAPPNAME"),this.fallback_application_name=n("fallback_application_name",f,!1),this.statement_timeout=n("statement_timeout",f,!1),this.lock_timeout=n("lock_timeout",f,!1),this.idle_in_transaction_session_timeout=n("idle_in_transaction_session_timeout",f,!1),this.query_timeout=n("query_timeout",f,!1),f.connectionTimeoutMillis===void 0?this.connect_timeout=G.env.PGCONNECT_TIMEOUT||0:this.connect_timeout=Math.floor(f.connectionTimeoutMillis/1e3),f.keepAlive===!1?this.keepalives=0:f.keepAlive===!0&&(this.keepalives=1),typeof f.keepAliveInitialDelayMillis=="number"&&(this.keepalives_idle=Math.floor(f.keepAliveInitialDelayMillis/1e3))}getLibpqConnectionString(f){var S=[];m(S,this,"user"),m(S,this,"password"),m(S,this,"port"),m(S,this,"application_name"),m(S,this,"fallback_application_name"),m(S,this,"connect_timeout"),m(S,this,"options");var h=typeof this.ssl=="object"?this.ssl:this.ssl?{sslmode:this.ssl}:{};if(m(S,h,"sslmode"),m(S,h,"sslca"),m(S,h,"sslkey"),m(S,h,"sslcert"),m(S,h,"sslrootcert"),this.database&&S.push("dbname="+t(this.database)),this.replication&&S.push("replication="+t(this.replication)),this.host&&S.push("host="+t(this.host)),this.isDomainSocket)return f(null,S.join(" "));this.client_encoding&&S.push("client_encoding="+t(this.client_encoding)),s.lookup(this.host,function(d,g){return d?f(d,null):(S.push("hostaddr="+t(g)),f(null,S.join(" ")))})}};l(y,"ConnectionParameters");var v=y;o.exports=v}),On=Y((p,o)=>{"use strict";F();var s=Ue(),i=/^([A-Za-z]+)(?: (\d+))?(?: (\d+))?/,a=class{constructor(t,m){this.command=null,this.rowCount=null,this.oid=null,this.rows=[],this.fields=[],this._parsers=void 0,this._types=m,this.RowCtor=null,this.rowAsArray=t==="array",this.rowAsArray&&(this.parseRow=this._parseRowAsArray)}addCommandComplete(t){var m;t.text?m=i.exec(t.text):m=i.exec(t.command),m&&(this.command=m[1],m[3]?(this.oid=parseInt(m[2],10),this.rowCount=parseInt(m[3],10)):m[2]&&(this.rowCount=parseInt(m[2],10)))}_parseRowAsArray(t){for(var m=new Array(t.length),y=0,v=t.length;y<v;y++){var w=t[y];w!==null?m[y]=this._parsers[y](w):m[y]=null}return m}parseRow(t){for(var m={},y=0,v=t.length;y<v;y++){var w=t[y],f=this.fields[y].name;w!==null?m[f]=this._parsers[y](w):m[f]=null}return m}addRow(t){this.rows.push(t)}addFields(t){this.fields=t,this.fields.length&&(this._parsers=new Array(t.length));for(var m=0;m<t.length;m++){var y=t[m];this._types?this._parsers[m]=this._types.getTypeParser(y.dataTypeID,y.format||"text"):this._parsers[m]=s.getTypeParser(y.dataTypeID,y.format||"text")}}};l(a,"Result");var n=a;o.exports=n}),Tn=Y((p,o)=>{"use strict";F();var{EventEmitter:s}=ve(),i=On(),a=$e(),n=class extends s{constructor(m,y,v){super(),m=a.normalizeQueryConfig(m,y,v),this.text=m.text,this.values=m.values,this.rows=m.rows,this.types=m.types,this.name=m.name,this.binary=m.binary,this.portal=m.portal||"",this.callback=m.callback,this._rowMode=m.rowMode,G.domain&&m.callback&&(this.callback=G.domain.bind(m.callback)),this._result=new i(this._rowMode,this.types),this._results=this._result,this.isPreparedStatement=!1,this._canceledDueToError=!1,this._promise=null}requiresPreparation(){return this.name||this.rows?!0:!this.text||!this.values?!1:this.values.length>0}_checkForMultirow(){this._result.command&&(Array.isArray(this._results)||(this._results=[this._result]),this._result=new i(this._rowMode,this.types),this._results.push(this._result))}handleRowDescription(m){this._checkForMultirow(),this._result.addFields(m.fields),this._accumulateRows=this.callback||!this.listeners("row").length}handleDataRow(m){let y;if(!this._canceledDueToError){try{y=this._result.parseRow(m.fields)}catch(v){this._canceledDueToError=v;return}this.emit("row",y,this._result),this._accumulateRows&&this._result.addRow(y)}}handleCommandComplete(m,y){this._checkForMultirow(),this._result.addCommandComplete(m),this.rows&&y.sync()}handleEmptyQuery(m){this.rows&&m.sync()}handleError(m,y){if(this._canceledDueToError&&(m=this._canceledDueToError,this._canceledDueToError=!1),this.callback)return this.callback(m);this.emit("error",m)}handleReadyForQuery(m){if(this._canceledDueToError)return this.handleError(this._canceledDueToError,m);if(this.callback)try{this.callback(null,this._results)}catch(y){G.nextTick(()=>{throw y})}this.emit("end",this._results)}submit(m){if(typeof this.text!="string"&&typeof this.name!="string")return new Error("A query must have either text or a name. Supplying neither is unsupported.");let y=m.parsedStatements[this.name];return this.text&&y&&this.text!==y?new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`):this.values&&!Array.isArray(this.values)?new Error("Query values must be an array"):(this.requiresPreparation()?this.prepare(m):m.query(this.text),null)}hasBeenParsed(m){return this.name&&m.parsedStatements[this.name]}handlePortalSuspended(m){this._getRows(m,this.rows)}_getRows(m,y){m.execute({portal:this.portal,rows:y}),y?m.flush():m.sync()}prepare(m){this.isPreparedStatement=!0,this.hasBeenParsed(m)||m.parse({text:this.text,name:this.name,types:this.types});try{m.bind({portal:this.portal,statement:this.name,values:this.values,binary:this.binary,valueMapper:a.prepareValue})}catch(y){this.handleError(y,m);return}m.describe({type:"P",name:this.portal||""}),this._getRows(m,this.rows)}handleCopyInResponse(m){m.sendCopyFail("No source stream defined")}handleCopyData(m,y){}};l(n,"Query");var c=n;o.exports=c}),ba=Y(p=>{"use strict";F(),Object.defineProperty(p,"__esModule",{value:!0}),p.NoticeMessage=p.DataRowMessage=p.CommandCompleteMessage=p.ReadyForQueryMessage=p.NotificationResponseMessage=p.BackendKeyDataMessage=p.AuthenticationMD5Password=p.ParameterStatusMessage=p.ParameterDescriptionMessage=p.RowDescriptionMessage=p.Field=p.CopyResponse=p.CopyDataMessage=p.DatabaseError=p.copyDone=p.emptyQuery=p.replicationStart=p.portalSuspended=p.noData=p.closeComplete=p.bindComplete=p.parseComplete=void 0,p.parseComplete={name:"parseComplete",length:5},p.bindComplete={name:"bindComplete",length:5},p.closeComplete={name:"closeComplete",length:5},p.noData={name:"noData",length:5},p.portalSuspended={name:"portalSuspended",length:5},p.replicationStart={name:"replicationStart",length:4},p.emptyQuery={name:"emptyQuery",length:4},p.copyDone={name:"copyDone",length:4};var o=class extends Error{constructor(R,V,j){super(R),this.length=V,this.name=j}};l(o,"DatabaseError");var s=o;p.DatabaseError=s;var i=class{constructor(R,V){this.length=R,this.chunk=V,this.name="copyData"}};l(i,"CopyDataMessage");var a=i;p.CopyDataMessage=a;var n=class{constructor(R,V,j,H){this.length=R,this.name=V,this.binary=j,this.columnTypes=new Array(H)}};l(n,"CopyResponse");var c=n;p.CopyResponse=c;var t=class{constructor(R,V,j,H,Q,W,re){this.name=R,this.tableID=V,this.columnID=j,this.dataTypeID=H,this.dataTypeSize=Q,this.dataTypeModifier=W,this.format=re}};l(t,"Field");var m=t;p.Field=m;var y=class{constructor(R,V){this.length=R,this.fieldCount=V,this.name="rowDescription",this.fields=new Array(this.fieldCount)}};l(y,"RowDescriptionMessage");var v=y;p.RowDescriptionMessage=v;var w=class{constructor(R,V){this.length=R,this.parameterCount=V,this.name="parameterDescription",this.dataTypeIDs=new Array(this.parameterCount)}};l(w,"ParameterDescriptionMessage");var f=w;p.ParameterDescriptionMessage=f;var S=class{constructor(R,V,j){this.length=R,this.parameterName=V,this.parameterValue=j,this.name="parameterStatus"}};l(S,"ParameterStatusMessage");var h=S;p.ParameterStatusMessage=h;var d=class{constructor(R,V){this.length=R,this.salt=V,this.name="authenticationMD5Password"}};l(d,"AuthenticationMD5Password");var g=d;p.AuthenticationMD5Password=g;var A=class{constructor(R,V,j){this.length=R,this.processID=V,this.secretKey=j,this.name="backendKeyData"}};l(A,"BackendKeyDataMessage");var _=A;p.BackendKeyDataMessage=_;var E=class{constructor(R,V,j,H){this.length=R,this.processId=V,this.channel=j,this.payload=H,this.name="notification"}};l(E,"NotificationResponseMessage");var M=E;p.NotificationResponseMessage=M;var L=class{constructor(R,V){this.length=R,this.status=V,this.name="readyForQuery"}};l(L,"ReadyForQueryMessage");var x=L;p.ReadyForQueryMessage=x;var T=class{constructor(R,V){this.length=R,this.text=V,this.name="commandComplete"}};l(T,"CommandCompleteMessage");var O=T;p.CommandCompleteMessage=O;var b=class{constructor(R,V){this.length=R,this.fields=V,this.name="dataRow",this.fieldCount=V.length}};l(b,"DataRowMessage");var P=b;p.DataRowMessage=P;var C=class{constructor(R,V){this.length=R,this.message=V,this.name="notice"}};l(C,"NoticeMessage");var q=C;p.NoticeMessage=q}),Dn=Y(p=>{"use strict";F(),Object.defineProperty(p,"__esModule",{value:!0}),p.Writer=void 0;var o=class{constructor(a=256){this.size=a,this.offset=5,this.headerPosition=0,this.buffer=$.allocUnsafe(a)}ensure(a){if(this.buffer.length-this.offset<a){let n=this.buffer,c=n.length+(n.length>>1)+a;this.buffer=$.allocUnsafe(c),n.copy(this.buffer)}}addInt32(a){return this.ensure(4),this.buffer[this.offset++]=a>>>24&255,this.buffer[this.offset++]=a>>>16&255,this.buffer[this.offset++]=a>>>8&255,this.buffer[this.offset++]=a>>>0&255,this}addInt16(a){return this.ensure(2),this.buffer[this.offset++]=a>>>8&255,this.buffer[this.offset++]=a>>>0&255,this}addCString(a){if(!a)this.ensure(1);else{let n=$.byteLength(a);this.ensure(n+1),this.buffer.write(a,this.offset,"utf-8"),this.offset+=n}return this.buffer[this.offset++]=0,this}addString(a=""){let n=$.byteLength(a);return this.ensure(n),this.buffer.write(a,this.offset),this.offset+=n,this}addInt32PrefixedString(a){let n=$.byteLength(a);this.ensure(4+n);let c=this.buffer,t=this.offset;return c[t++]=n>>>24&255,c[t++]=n>>>16&255,c[t++]=n>>>8&255,c[t++]=n>>>0&255,c.write(a,t,"utf-8"),this.offset=t+n,this}add(a){return this.ensure(a.length),a.copy(this.buffer,this.offset),this.offset+=a.length,this}join(a){if(a){this.buffer[this.headerPosition]=a;let n=this.offset-(this.headerPosition+1);this.buffer.writeInt32BE(n,this.headerPosition+1)}return this.buffer.slice(a?0:5,this.offset)}flush(a){let n=this.join(a);return this.offset=5,this.headerPosition=0,this.buffer=$.allocUnsafe(this.size),n}clear(){this.offset=5,this.headerPosition=0}};l(o,"Writer");var s=o;p.Writer=s}),Mn=Y(p=>{"use strict";F(),Object.defineProperty(p,"__esModule",{value:!0}),p.serialize=void 0;var o=Dn(),s=new o.Writer,i=l(R=>{s.addInt16(3).addInt16(0);for(let H of Object.keys(R))s.addCString(H).addCString(R[H]);s.addCString("client_encoding").addCString("UTF8");let V=s.addCString("").flush(),j=V.length+4;return new o.Writer().addInt32(j).add(V).flush()},"startup"),a=l(()=>{let R=$.allocUnsafe(8);return R.writeInt32BE(8,0),R.writeInt32BE(80877103,4),R},"requestSsl"),n=l(R=>s.addCString(R).flush(112),"password"),c=l(function(R,V){return s.addCString(R).addInt32PrefixedString(V),s.flush(112)},"sendSASLInitialResponseMessage"),t=l(function(R){return s.addString(R).flush(112)},"sendSCRAMClientFinalMessage"),m=l(R=>s.addCString(R).flush(81),"query"),y=[],v=l(R=>{let V=R.name||"";V.length>63&&(console.error("Warning! Postgres only supports 63 characters for query names."),console.error("You supplied %s (%s)",V,V.length),console.error("This can cause conflicts and silent errors executing queries"));let j=R.types||y,H=j.length,Q=s.addCString(V).addCString(R.text).addInt16(H);for(let W=0;W<H;W++)Q.addInt32(j[W]);return s.flush(80)},"parse"),w=new o.Writer,f=l(function(R,V){for(let j=0;j<R.length;j++){let H=V?V(R[j],j):R[j];H==null?(s.addInt16(0),w.addInt32(-1)):H instanceof $?(s.addInt16(1),w.addInt32(H.length),w.add(H)):(s.addInt16(0),w.addInt32PrefixedString(H))}},"writeValues"),S=l((R={})=>{let V=R.portal||"",j=R.statement||"",H=R.binary||!1,Q=R.values||y,W=Q.length;s.addCString(V).addCString(j),s.addInt16(W);try{f(Q,R.valueMapper)}catch(re){throw s.clear(),w.clear(),re}return s.addInt16(W),s.add(w.flush()),s.addInt16(1),s.addInt16(H?1:0),s.flush(66)},"bind"),h=$.from([69,0,0,0,9,0,0,0,0,0]),d=l(R=>{if(!R||!R.portal&&!R.rows)return h;let V=R.portal||"",j=R.rows||0,H=$.byteLength(V),Q=4+H+1+4,W=$.allocUnsafe(1+Q);return W[0]=69,W.writeInt32BE(Q,1),W.write(V,5,"utf-8"),W[H+5]=0,W.writeUInt32BE(j,W.length-4),W},"execute"),g=l((R,V)=>{let j=$.allocUnsafe(16);return j.writeInt32BE(16,0),j.writeInt16BE(1234,4),j.writeInt16BE(5678,6),j.writeInt32BE(R,8),j.writeInt32BE(V,12),j},"cancel"),A=l((R,V)=>{let j=4+$.byteLength(V)+1,H=$.allocUnsafe(1+j);return H[0]=R,H.writeInt32BE(j,1),H.write(V,5,"utf-8"),H[j]=0,H},"cstringMessage"),_=s.addCString("P").flush(68),E=s.addCString("S").flush(68),M=l(R=>R.name?A(68,`${R.type}${R.name||""}`):R.type==="P"?_:E,"describe"),L=l(R=>{let V=`${R.type}${R.name||""}`;return A(67,V)},"close"),x=l(R=>s.add(R).flush(100),"copyData"),T=l(R=>A(102,R),"copyFail"),O=l(R=>$.from([R,0,0,0,4]),"codeOnlyBuffer"),b=O(72),P=O(83),C=O(88),q=O(99),N={startup:i,password:n,requestSsl:a,sendSASLInitialResponseMessage:c,sendSCRAMClientFinalMessage:t,query:m,parse:v,bind:S,execute:d,describe:M,close:L,flush:l(()=>b,"flush"),sync:l(()=>P,"sync"),end:l(()=>C,"end"),copyData:x,copyDone:l(()=>q,"copyDone"),copyFail:T,cancel:g};p.serialize=N}),Ln=Y(p=>{"use strict";F(),Object.defineProperty(p,"__esModule",{value:!0}),p.BufferReader=void 0;var o=class{constructor(a=0){this.offset=a,this.buffer=$.allocUnsafe(0),this.encoding="utf-8"}setBuffer(a,n){this.offset=a,this.buffer=n}int16(){let a=this.buffer.readInt16BE(this.offset);return this.offset+=2,a}byte(){let a=this.buffer[this.offset];return this.offset++,a}int32(){let a=this.buffer.readInt32BE(this.offset);return this.offset+=4,a}uint32(){let a=this.buffer.readUInt32BE(this.offset);return this.offset+=4,a}string(a){let n=this.buffer.toString(this.encoding,this.offset,this.offset+a);return this.offset+=a,n}cstring(){let a=this.offset,n=a;for(;this.buffer[n++];);return this.offset=n,this.buffer.toString(this.encoding,a,n-1)}bytes(a){let n=this.buffer.slice(this.offset,this.offset+a);return this.offset+=a,n}};l(o,"BufferReader");var s=o;p.BufferReader=s}),qn=Y(p=>{"use strict";F(),Object.defineProperty(p,"__esModule",{value:!0}),p.Parser=void 0;var o=ba(),s=Ln(),i=1,a=4,n=i+a,c=-1,t=$.allocUnsafe(0),m=class{constructor(P){if(this.buffer=t,this.bufferLength=0,this.bufferOffset=0,this.reader=new s.BufferReader,P?.mode==="binary")throw new Error("Binary mode not supported yet");this.mode=P?.mode||"text"}parse(P,C){this.mergeBuffer(P);let q=this.bufferOffset+this.bufferLength,N=this.bufferOffset;for(;N+n<=q;){let R=this.buffer[N],V=this.buffer.readUInt32BE(N+i),j=i+V;if(j+N<=q){let H=this.handlePacket(N+n,R,V,this.buffer);C(H),N+=j}else break}N===q?(this.buffer=t,this.bufferLength=0,this.bufferOffset=0):(this.bufferLength=q-N,this.bufferOffset=N)}mergeBuffer(P){if(this.bufferLength>0){let C=this.bufferLength+P.byteLength;if(C+this.bufferOffset>this.buffer.byteLength){let q;if(C<=this.buffer.byteLength&&this.bufferOffset>=this.bufferLength)q=this.buffer;else{let N=this.buffer.byteLength*2;for(;C>=N;)N*=2;q=$.allocUnsafe(N)}this.buffer.copy(q,0,this.bufferOffset,this.bufferOffset+this.bufferLength),this.buffer=q,this.bufferOffset=0}P.copy(this.buffer,this.bufferOffset+this.bufferLength),this.bufferLength=C}else this.buffer=P,this.bufferOffset=0,this.bufferLength=P.byteLength}handlePacket(P,C,q,N){let{reader:R}=this;R.setBuffer(P,N);let V;switch(C){case 50:V=o.bindComplete;break;case 49:V=o.parseComplete;break;case 51:V=o.closeComplete;break;case 110:V=o.noData;break;case 115:V=o.portalSuspended;break;case 99:V=o.copyDone;break;case 87:V=o.replicationStart;break;case 73:V=o.emptyQuery;break;case 68:V=M(R);break;case 67:V=w(R);break;case 90:V=v(R);break;case 65:V=g(R);break;case 82:V=T(R,q);break;case 83:V=L(R);break;case 75:V=x(R);break;case 69:V=O(R,"error");break;case 78:V=O(R,"notice");break;case 84:V=A(R);break;case 116:V=E(R);break;case 71:V=S(R);break;case 72:V=h(R);break;case 100:V=f(R,q);break;default:return new o.DatabaseError("received invalid response: "+C.toString(16),q,"error")}return R.setBuffer(0,t),V.length=q,V}};l(m,"Parser");var y=m;p.Parser=y;var v=l(b=>{let P=b.string(1);return new o.ReadyForQueryMessage(c,P)},"parseReadyForQueryMessage"),w=l(b=>{let P=b.cstring();return new o.CommandCompleteMessage(c,P)},"parseCommandCompleteMessage"),f=l((b,P)=>{let C=b.bytes(P-4);return new o.CopyDataMessage(c,C)},"parseCopyData"),S=l(b=>d(b,"copyInResponse"),"parseCopyInMessage"),h=l(b=>d(b,"copyOutResponse"),"parseCopyOutMessage"),d=l((b,P)=>{let C=b.byte()!==0,q=b.int16(),N=new o.CopyResponse(c,P,C,q);for(let R=0;R<q;R++)N.columnTypes[R]=b.int16();return N},"parseCopyMessage"),g=l(b=>{let P=b.int32(),C=b.cstring(),q=b.cstring();return new o.NotificationResponseMessage(c,P,C,q)},"parseNotificationMessage"),A=l(b=>{let P=b.int16(),C=new o.RowDescriptionMessage(c,P);for(let q=0;q<P;q++)C.fields[q]=_(b);return C},"parseRowDescriptionMessage"),_=l(b=>{let P=b.cstring(),C=b.uint32(),q=b.int16(),N=b.uint32(),R=b.int16(),V=b.int32(),j=b.int16()===0?"text":"binary";return new o.Field(P,C,q,N,R,V,j)},"parseField"),E=l(b=>{let P=b.int16(),C=new o.ParameterDescriptionMessage(c,P);for(let q=0;q<P;q++)C.dataTypeIDs[q]=b.uint32();return C},"parseParameterDescriptionMessage"),M=l(b=>{let P=b.int16(),C=new Array(P);for(let q=0;q<P;q++){let N=b.int32();C[q]=N===-1?null:b.string(N)}return new o.DataRowMessage(c,C)},"parseDataRowMessage"),L=l(b=>{let P=b.cstring(),C=b.cstring();return new o.ParameterStatusMessage(c,P,C)},"parseParameterStatusMessage"),x=l(b=>{let P=b.int32(),C=b.int32();return new o.BackendKeyDataMessage(c,P,C)},"parseBackendKeyData"),T=l((b,P)=>{let C=b.int32(),q={name:"authenticationOk",length:P};switch(C){case 0:break;case 3:q.length===8&&(q.name="authenticationCleartextPassword");break;case 5:if(q.length===12){q.name="authenticationMD5Password";let N=b.bytes(4);return new o.AuthenticationMD5Password(c,N)}break;case 10:{q.name="authenticationSASL",q.mechanisms=[];let N;do N=b.cstring(),N&&q.mechanisms.push(N);while(N)}break;case 11:q.name="authenticationSASLContinue",q.data=b.string(P-8);break;case 12:q.name="authenticationSASLFinal",q.data=b.string(P-8);break;default:throw new Error("Unknown authenticationOk message type "+C)}return q},"parseAuthenticationResponse"),O=l((b,P)=>{let C={},q=b.string(1);for(;q!=="\0";)C[q]=b.cstring(),q=b.string(1);let N=C.M,R=P==="notice"?new o.NoticeMessage(c,N):new o.DatabaseError(N,c,P);return R.severity=C.S,R.code=C.C,R.detail=C.D,R.hint=C.H,R.position=C.P,R.internalPosition=C.p,R.internalQuery=C.q,R.where=C.W,R.schema=C.s,R.table=C.t,R.column=C.c,R.dataType=C.d,R.constraint=C.n,R.file=C.F,R.line=C.L,R.routine=C.R,R},"parseErrorMessage")}),wa=Y(p=>{"use strict";F(),Object.defineProperty(p,"__esModule",{value:!0}),p.DatabaseError=p.serialize=void 0,p.parse=a;var o=ba();Object.defineProperty(p,"DatabaseError",{enumerable:!0,get:l(function(){return o.DatabaseError},"get")});var s=Mn();Object.defineProperty(p,"serialize",{enumerable:!0,get:l(function(){return s.serialize},"get")});var i=qn();function a(n,c){let t=new i.Parser;return n.on("data",m=>t.parse(m,c)),new Promise(m=>n.on("end",()=>m()))}l(a,"parse")}),Sa={};ue(Sa,{connect:()=>xa});function xa({socket:p,servername:o}){return p.startTls(o),p}var Vn=te(()=>{"use strict";F(),l(xa,"connect")}),ka=Y((p,o)=>{"use strict";F();var s=(ze(),ne(Ko)),i=ve().EventEmitter,{parse:a,serialize:n}=wa(),c=n.flush(),t=n.sync(),m=n.end(),y=class extends i{constructor(f){super(),f=f||{},this.stream=f.stream||new s.Socket,this._keepAlive=f.keepAlive,this._keepAliveInitialDelayMillis=f.keepAliveInitialDelayMillis,this.lastBuffer=!1,this.parsedStatements={},this.ssl=f.ssl||!1,this._ending=!1,this._emitMessage=!1;var S=this;this.on("newListener",function(h){h==="message"&&(S._emitMessage=!0)})}connect(f,S){var h=this;this._connecting=!0,this.stream.setNoDelay(!0),this.stream.connect(f,S),this.stream.once("connect",function(){h._keepAlive&&h.stream.setKeepAlive(!0,h._keepAliveInitialDelayMillis),h.emit("connect")});let d=l(function(g){h._ending&&(g.code==="ECONNRESET"||g.code==="EPIPE")||h.emit("error",g)},"reportStreamError");if(this.stream.on("error",d),this.stream.on("close",function(){h.emit("end")}),!this.ssl)return this.attachListeners(this.stream);this.stream.once("data",function(g){var A=g.toString("utf8");switch(A){case"S":break;case"N":return h.stream.end(),h.emit("error",new Error("The server does not support SSL connections"));default:return h.stream.end(),h.emit("error",new Error("There was an error establishing an SSL connection"))}var _=(Vn(),ne(Sa));let E={socket:h.stream};h.ssl!==!0&&(Object.assign(E,h.ssl),"key"in h.ssl&&(E.key=h.ssl.key)),s.isIP(S)===0&&(E.servername=S);try{h.stream=_.connect(E)}catch(M){return h.emit("error",M)}h.attachListeners(h.stream),h.stream.on("error",d),h.emit("sslconnect")})}attachListeners(f){f.on("end",()=>{this.emit("end")}),a(f,S=>{var h=S.name==="error"?"errorMessage":S.name;this._emitMessage&&this.emit("message",S),this.emit(h,S)})}requestSsl(){this.stream.write(n.requestSsl())}startup(f){this.stream.write(n.startup(f))}cancel(f,S){this._send(n.cancel(f,S))}password(f){this._send(n.password(f))}sendSASLInitialResponseMessage(f,S){this._send(n.sendSASLInitialResponseMessage(f,S))}sendSCRAMClientFinalMessage(f){this._send(n.sendSCRAMClientFinalMessage(f))}_send(f){return this.stream.writable?this.stream.write(f):!1}query(f){this._send(n.query(f))}parse(f){this._send(n.parse(f))}bind(f){this._send(n.bind(f))}execute(f){this._send(n.execute(f))}flush(){this.stream.writable&&this.stream.write(c)}sync(){this._ending=!0,this._send(c),this._send(t)}ref(){this.stream.ref()}unref(){this.stream.unref()}end(){if(this._ending=!0,!this._connecting||!this.stream.writable){this.stream.end();return}return this.stream.write(m,()=>{this.stream.end()})}close(f){this._send(n.close(f))}describe(f){this._send(n.describe(f))}sendCopyFromChunk(f){this._send(n.copyData(f))}endCopyFrom(){this._send(n.copyDone())}sendCopyFail(f){this._send(n.copyFail(f))}};l(y,"Connection");var v=y;o.exports=v}),Nn=Y((p,o)=>{"use strict";F();var s=ve().EventEmitter,i=(Ge(),ne(Pe)),a=$e(),n=_n(),c=In(),t=bo(),m=_o(),y=Tn(),v=He(),w=ka(),f=class extends s{constructor(d){super(),this.connectionParameters=new m(d),this.user=this.connectionParameters.user,this.database=this.connectionParameters.database,this.port=this.connectionParameters.port,this.host=this.connectionParameters.host,Object.defineProperty(this,"password",{configurable:!0,enumerable:!1,writable:!0,value:this.connectionParameters.password}),this.replication=this.connectionParameters.replication;var g=d||{};this._Promise=g.Promise||je.Promise,this._types=new t(g.types),this._ending=!1,this._connecting=!1,this._connected=!1,this._connectionError=!1,this._queryable=!0,this.connection=g.connection||new w({stream:g.stream,ssl:this.connectionParameters.ssl,keepAlive:g.keepAlive||!1,keepAliveInitialDelayMillis:g.keepAliveInitialDelayMillis||0,encoding:this.connectionParameters.client_encoding||"utf8"}),this.queryQueue=[],this.binary=g.binary||v.binary,this.processID=null,this.secretKey=null,this.ssl=this.connectionParameters.ssl||!1,this.ssl&&this.ssl.key&&Object.defineProperty(this.ssl,"key",{enumerable:!1}),this._connectionTimeoutMillis=g.connectionTimeoutMillis||0}_errorAllQueries(d){let g=l(A=>{G.nextTick(()=>{A.handleError(d,this.connection)})},"enqueueError");this.activeQuery&&(g(this.activeQuery),this.activeQuery=null),this.queryQueue.forEach(g),this.queryQueue.length=0}_connect(d){var g=this,A=this.connection;if(this._connectionCallback=d,this._connecting||this._connected){let _=new Error("Client has already been connected. You cannot reuse a client.");G.nextTick(()=>{d(_)});return}this._connecting=!0,this.connectionTimeoutHandle,this._connectionTimeoutMillis>0&&(this.connectionTimeoutHandle=setTimeout(()=>{A._ending=!0,A.stream.destroy(new Error("timeout expired"))},this._connectionTimeoutMillis)),this.host&&this.host.indexOf("/")===0?A.connect(this.host+"/.s.PGSQL."+this.port):A.connect(this.port,this.host),A.on("connect",function(){g.ssl?A.requestSsl():A.startup(g.getStartupConf())}),A.on("sslconnect",function(){A.startup(g.getStartupConf())}),this._attachListeners(A),A.once("end",()=>{let _=this._ending?new Error("Connection terminated"):new Error("Connection terminated unexpectedly");clearTimeout(this.connectionTimeoutHandle),this._errorAllQueries(_),this._ending||(this._connecting&&!this._connectionError?this._connectionCallback?this._connectionCallback(_):this._handleErrorEvent(_):this._connectionError||this._handleErrorEvent(_)),G.nextTick(()=>{this.emit("end")})})}connect(d){if(d){this._connect(d);return}return new this._Promise((g,A)=>{this._connect(_=>{_?A(_):g()})})}_attachListeners(d){d.on("authenticationCleartextPassword",this._handleAuthCleartextPassword.bind(this)),d.on("authenticationMD5Password",this._handleAuthMD5Password.bind(this)),d.on("authenticationSASL",this._handleAuthSASL.bind(this)),d.on("authenticationSASLContinue",this._handleAuthSASLContinue.bind(this)),d.on("authenticationSASLFinal",this._handleAuthSASLFinal.bind(this)),d.on("backendKeyData",this._handleBackendKeyData.bind(this)),d.on("error",this._handleErrorEvent.bind(this)),d.on("errorMessage",this._handleErrorMessage.bind(this)),d.on("readyForQuery",this._handleReadyForQuery.bind(this)),d.on("notice",this._handleNotice.bind(this)),d.on("rowDescription",this._handleRowDescription.bind(this)),d.on("dataRow",this._handleDataRow.bind(this)),d.on("portalSuspended",this._handlePortalSuspended.bind(this)),d.on("emptyQuery",this._handleEmptyQuery.bind(this)),d.on("commandComplete",this._handleCommandComplete.bind(this)),d.on("parseComplete",this._handleParseComplete.bind(this)),d.on("copyInResponse",this._handleCopyInResponse.bind(this)),d.on("copyData",this._handleCopyData.bind(this)),d.on("notification",this._handleNotification.bind(this))}_checkPgPass(d){let g=this.connection;typeof this.password=="function"?this._Promise.resolve().then(()=>this.password()).then(A=>{if(A!==void 0){if(typeof A!="string"){g.emit("error",new TypeError("Password must be a string"));return}this.connectionParameters.password=this.password=A}else this.connectionParameters.password=this.password=null;d()}).catch(A=>{g.emit("error",A)}):this.password!==null?d():c(this.connectionParameters,A=>{A!==void 0&&(this.connectionParameters.password=this.password=A),d()})}_handleAuthCleartextPassword(d){this._checkPgPass(()=>{this.connection.password(this.password)})}_handleAuthMD5Password(d){this._checkPgPass(()=>{let g=a.postgresMd5PasswordHash(this.user,this.password,d.salt);this.connection.password(g)})}_handleAuthSASL(d){this._checkPgPass(()=>{this.saslSession=n.startSession(d.mechanisms),this.connection.sendSASLInitialResponseMessage(this.saslSession.mechanism,this.saslSession.response)})}_handleAuthSASLContinue(d){n.continueSession(this.saslSession,this.password,d.data),this.connection.sendSCRAMClientFinalMessage(this.saslSession.response)}_handleAuthSASLFinal(d){n.finalizeSession(this.saslSession,d.data),this.saslSession=null}_handleBackendKeyData(d){this.processID=d.processID,this.secretKey=d.secretKey}_handleReadyForQuery(d){this._connecting&&(this._connecting=!1,this._connected=!0,clearTimeout(this.connectionTimeoutHandle),this._connectionCallback&&(this._connectionCallback(null,this),this._connectionCallback=null),this.emit("connect"));let{activeQuery:g}=this;this.activeQuery=null,this.readyForQuery=!0,g&&g.handleReadyForQuery(this.connection),this._pulseQueryQueue()}_handleErrorWhileConnecting(d){if(!this._connectionError){if(this._connectionError=!0,clearTimeout(this.connectionTimeoutHandle),this._connectionCallback)return this._connectionCallback(d);this.emit("error",d)}}_handleErrorEvent(d){if(this._connecting)return this._handleErrorWhileConnecting(d);this._queryable=!1,this._errorAllQueries(d),this.emit("error",d)}_handleErrorMessage(d){if(this._connecting)return this._handleErrorWhileConnecting(d);let g=this.activeQuery;if(!g){this._handleErrorEvent(d);return}this.activeQuery=null,g.handleError(d,this.connection)}_handleRowDescription(d){this.activeQuery.handleRowDescription(d)}_handleDataRow(d){this.activeQuery.handleDataRow(d)}_handlePortalSuspended(d){this.activeQuery.handlePortalSuspended(this.connection)}_handleEmptyQuery(d){this.activeQuery.handleEmptyQuery(this.connection)}_handleCommandComplete(d){this.activeQuery.handleCommandComplete(d,this.connection)}_handleParseComplete(d){this.activeQuery.name&&(this.connection.parsedStatements[this.activeQuery.name]=this.activeQuery.text)}_handleCopyInResponse(d){this.activeQuery.handleCopyInResponse(this.connection)}_handleCopyData(d){this.activeQuery.handleCopyData(d,this.connection)}_handleNotification(d){this.emit("notification",d)}_handleNotice(d){this.emit("notice",d)}getStartupConf(){var d=this.connectionParameters,g={user:d.user,database:d.database},A=d.application_name||d.fallback_application_name;return A&&(g.application_name=A),d.replication&&(g.replication=""+d.replication),d.statement_timeout&&(g.statement_timeout=String(parseInt(d.statement_timeout,10))),d.lock_timeout&&(g.lock_timeout=String(parseInt(d.lock_timeout,10))),d.idle_in_transaction_session_timeout&&(g.idle_in_transaction_session_timeout=String(parseInt(d.idle_in_transaction_session_timeout,10))),d.options&&(g.options=d.options),g}cancel(d,g){if(d.activeQuery===g){var A=this.connection;this.host&&this.host.indexOf("/")===0?A.connect(this.host+"/.s.PGSQL."+this.port):A.connect(this.port,this.host),A.on("connect",function(){A.cancel(d.processID,d.secretKey)})}else d.queryQueue.indexOf(g)!==-1&&d.queryQueue.splice(d.queryQueue.indexOf(g),1)}setTypeParser(d,g,A){return this._types.setTypeParser(d,g,A)}getTypeParser(d,g){return this._types.getTypeParser(d,g)}escapeIdentifier(d){return'"'+d.replace(/"/g,'""')+'"'}escapeLiteral(d){for(var g=!1,A="'",_=0;_<d.length;_++){var E=d[_];E==="'"?A+=E+E:E==="\\"?(A+=E+E,g=!0):A+=E}return A+="'",g===!0&&(A=" E"+A),A}_pulseQueryQueue(){if(this.readyForQuery===!0)if(this.activeQuery=this.queryQueue.shift(),this.activeQuery){this.readyForQuery=!1,this.hasExecuted=!0;let d=this.activeQuery.submit(this.connection);d&&G.nextTick(()=>{this.activeQuery.handleError(d,this.connection),this.readyForQuery=!0,this._pulseQueryQueue()})}else this.hasExecuted&&(this.activeQuery=null,this.emit("drain"))}query(d,g,A){var _,E,M,L,x;if(d==null)throw new TypeError("Client was passed a null or undefined query");return typeof d.submit=="function"?(M=d.query_timeout||this.connectionParameters.query_timeout,E=_=d,typeof g=="function"&&(_.callback=_.callback||g)):(M=this.connectionParameters.query_timeout,_=new y(d,g,A),_.callback||(E=new this._Promise((T,O)=>{_.callback=(b,P)=>b?O(b):T(P)}))),M&&(x=_.callback,L=setTimeout(()=>{var T=new Error("Query read timeout");G.nextTick(()=>{_.handleError(T,this.connection)}),x(T),_.callback=()=>{};var O=this.queryQueue.indexOf(_);O>-1&&this.queryQueue.splice(O,1),this._pulseQueryQueue()},M),_.callback=(T,O)=>{clearTimeout(L),x(T,O)}),this.binary&&!_.binary&&(_.binary=!0),_._result&&!_._result._types&&(_._result._types=this._types),this._queryable?this._ending?(G.nextTick(()=>{_.handleError(new Error("Client was closed and is not queryable"),this.connection)}),E):(this.queryQueue.push(_),this._pulseQueryQueue(),E):(G.nextTick(()=>{_.handleError(new Error("Client has encountered a connection error and is not queryable"),this.connection)}),E)}ref(){this.connection.ref()}unref(){this.connection.unref()}end(d){if(this._ending=!0,!this.connection._connecting)if(d)d();else return this._Promise.resolve();if(this.activeQuery||!this._queryable?this.connection.stream.destroy():this.connection.end(),d)this.connection.once("end",d);else return new this._Promise(g=>{this.connection.once("end",g)})}};l(f,"Client");var S=f;S.Query=y,o.exports=S}),Bn=Y((p,o)=>{"use strict";F();var s=ve().EventEmitter,i=l(function(){},"NOOP"),a=l((h,d)=>{let g=h.findIndex(d);return g===-1?void 0:h.splice(g,1)[0]},"removeWhere"),n=class{constructor(d,g,A){this.client=d,this.idleListener=g,this.timeoutId=A}};l(n,"IdleItem");var c=n,t=class{constructor(d){this.callback=d}};l(t,"PendingItem");var m=t;function y(){throw new Error("Release called on client which has already been released to the pool.")}l(y,"throwOnDoubleRelease");function v(h,d){if(d)return{callback:d,result:void 0};let g,A,_=l(function(M,L){M?g(M):A(L)},"cb"),E=new h(function(M,L){A=M,g=L}).catch(M=>{throw Error.captureStackTrace(M),M});return{callback:_,result:E}}l(v,"promisify");function w(h,d){return l(function g(A){A.client=d,d.removeListener("error",g),d.on("error",()=>{h.log("additional client error after disconnection due to error",A)}),h._remove(d),h.emit("error",A,d)},"idleListener")}l(w,"makeIdleListener");var f=class extends s{constructor(d,g){super(),this.options=Object.assign({},d),d!=null&&"password"in d&&Object.defineProperty(this.options,"password",{configurable:!0,enumerable:!1,writable:!0,value:d.password}),d!=null&&d.ssl&&d.ssl.key&&Object.defineProperty(this.options.ssl,"key",{enumerable:!1}),this.options.max=this.options.max||this.options.poolSize||10,this.options.min=this.options.min||0,this.options.maxUses=this.options.maxUses||1/0,this.options.allowExitOnIdle=this.options.allowExitOnIdle||!1,this.options.maxLifetimeSeconds=this.options.maxLifetimeSeconds||0,this.log=this.options.log||function(){},this.Client=this.options.Client||g||Ye().Client,this.Promise=this.options.Promise||je.Promise,typeof this.options.idleTimeoutMillis>"u"&&(this.options.idleTimeoutMillis=1e4),this._clients=[],this._idle=[],this._expired=new WeakSet,this._pendingQueue=[],this._endCallback=void 0,this.ending=!1,this.ended=!1}_isFull(){return this._clients.length>=this.options.max}_isAboveMin(){return this._clients.length>this.options.min}_pulseQueue(){if(this.log("pulse queue"),this.ended){this.log("pulse queue ended");return}if(this.ending){this.log("pulse queue on ending"),this._idle.length&&this._idle.slice().map(g=>{this._remove(g.client)}),this._clients.length||(this.ended=!0,this._endCallback());return}if(!this._pendingQueue.length){this.log("no queued requests");return}if(!this._idle.length&&this._isFull())return;let d=this._pendingQueue.shift();if(this._idle.length){let g=this._idle.pop();clearTimeout(g.timeoutId);let A=g.client;A.ref&&A.ref();let _=g.idleListener;return this._acquireClient(A,d,_,!1)}if(!this._isFull())return this.newClient(d);throw new Error("unexpected condition")}_remove(d){let g=a(this._idle,A=>A.client===d);g!==void 0&&clearTimeout(g.timeoutId),this._clients=this._clients.filter(A=>A!==d),d.end(),this.emit("remove",d)}connect(d){if(this.ending){let _=new Error("Cannot use a pool after calling end on the pool");return d?d(_):this.Promise.reject(_)}let g=v(this.Promise,d),A=g.result;if(this._isFull()||this._idle.length){if(this._idle.length&&G.nextTick(()=>this._pulseQueue()),!this.options.connectionTimeoutMillis)return this._pendingQueue.push(new m(g.callback)),A;let _=l((L,x,T)=>{clearTimeout(M),g.callback(L,x,T)},"queueCallback"),E=new m(_),M=setTimeout(()=>{a(this._pendingQueue,L=>L.callback===_),E.timedOut=!0,g.callback(new Error("timeout exceeded when trying to connect"))},this.options.connectionTimeoutMillis);return M.unref&&M.unref(),this._pendingQueue.push(E),A}return this.newClient(new m(g.callback)),A}newClient(d){let g=new this.Client(this.options);this._clients.push(g);let A=w(this,g);this.log("checking client timeout");let _,E=!1;this.options.connectionTimeoutMillis&&(_=setTimeout(()=>{this.log("ending client due to timeout"),E=!0,g.connection?g.connection.stream.destroy():g.end()},this.options.connectionTimeoutMillis)),this.log("connecting new client"),g.connect(M=>{if(_&&clearTimeout(_),g.on("error",A),M)this.log("client failed to connect",M),this._clients=this._clients.filter(L=>L!==g),E&&(M=new Error("Connection terminated due to connection timeout",{cause:M})),this._pulseQueue(),d.timedOut||d.callback(M,void 0,i);else{if(this.log("new client connected"),this.options.maxLifetimeSeconds!==0){let L=setTimeout(()=>{this.log("ending client due to expired lifetime"),this._expired.add(g),this._idle.findIndex(x=>x.client===g)!==-1&&this._acquireClient(g,new m((x,T,O)=>O()),A,!1)},this.options.maxLifetimeSeconds*1e3);L.unref(),g.once("end",()=>clearTimeout(L))}return this._acquireClient(g,d,A,!0)}})}_acquireClient(d,g,A,_){_&&this.emit("connect",d),this.emit("acquire",d),d.release=this._releaseOnce(d,A),d.removeListener("error",A),g.timedOut?_&&this.options.verify?this.options.verify(d,d.release):d.release():_&&this.options.verify?this.options.verify(d,E=>{if(E)return d.release(E),g.callback(E,void 0,i);g.callback(void 0,d,d.release)}):g.callback(void 0,d,d.release)}_releaseOnce(d,g){let A=!1;return _=>{A&&y(),A=!0,this._release(d,g,_)}}_release(d,g,A){if(d.on("error",g),d._poolUseCount=(d._poolUseCount||0)+1,this.emit("release",A,d),A||this.ending||!d._queryable||d._ending||d._poolUseCount>=this.options.maxUses){d._poolUseCount>=this.options.maxUses&&this.log("remove expended client"),this._remove(d),this._pulseQueue();return}if(this._expired.has(d)){this.log("remove expired client"),this._expired.delete(d),this._remove(d),this._pulseQueue();return}let _;this.options.idleTimeoutMillis&&this._isAboveMin()&&(_=setTimeout(()=>{this.log("remove idle client"),this._remove(d)},this.options.idleTimeoutMillis),this.options.allowExitOnIdle&&_.unref()),this.options.allowExitOnIdle&&d.unref(),this._idle.push(new c(d,g,_)),this._pulseQueue()}query(d,g,A){if(typeof d=="function"){let E=v(this.Promise,d);return yo(function(){return E.callback(new Error("Passing a function as the first parameter to pool.query is not supported"))}),E.result}typeof g=="function"&&(A=g,g=void 0);let _=v(this.Promise,A);return A=_.callback,this.connect((E,M)=>{if(E)return A(E);let L=!1,x=l(T=>{L||(L=!0,M.release(T),A(T))},"onError");M.once("error",x),this.log("dispatching query");try{M.query(d,g,(T,O)=>{if(this.log("query dispatched"),M.removeListener("error",x),!L)return L=!0,M.release(T),T?A(T):A(void 0,O)})}catch(T){return M.release(T),A(T)}}),_.result}end(d){if(this.log("ending"),this.ending){let A=new Error("Called end on pool more than once");return d?d(A):this.Promise.reject(A)}this.ending=!0;let g=v(this.Promise,d);return this._endCallback=g.callback,this._pulseQueue(),g.result}get waitingCount(){return this._pendingQueue.length}get idleCount(){return this._idle.length}get expiredCount(){return this._clients.reduce((d,g)=>d+(this._expired.has(g)?1:0),0)}get totalCount(){return this._clients.length}};l(f,"Pool");var S=f;o.exports=S}),_a={};ue(_a,{default:()=>Aa});var Aa,Fn=te(()=>{"use strict";F(),Aa={}}),jn=Y((p,o)=>{o.exports={name:"pg",version:"8.8.0",description:"PostgreSQL client - pure javascript & libpq with the same API",keywords:["database","libpq","pg","postgre","postgres","postgresql","rdbms"],homepage:"https://github.com/brianc/node-postgres",repository:{type:"git",url:"git://github.com/brianc/node-postgres.git",directory:"packages/pg"},author:"Brian Carlson <brian.m.carlson@gmail.com>",main:"./lib",dependencies:{"buffer-writer":"2.0.0","packet-reader":"1.0.0","pg-connection-string":"^2.5.0","pg-pool":"^3.5.2","pg-protocol":"^1.5.0","pg-types":"^2.1.0",pgpass:"1.x"},devDependencies:{async:"2.6.4",bluebird:"3.5.2",co:"4.6.0","pg-copy-streams":"0.3.0"},peerDependencies:{"pg-native":">=3.0.1"},peerDependenciesMeta:{"pg-native":{optional:!0}},scripts:{test:"make test-all"},files:["lib","SPONSORS.md"],license:"MIT",engines:{node:">= 8.0.0"},gitHead:"c99fb2c127ddf8d712500db2c7b9a5491a178655"}}),zn=Y((p,o)=>{"use strict";F();var s=ve().EventEmitter,i=(Ge(),ne(Pe)),a=$e(),n=o.exports=function(t,m,y){s.call(this),t=a.normalizeQueryConfig(t,m,y),this.text=t.text,this.values=t.values,this.name=t.name,this.callback=t.callback,this.state="new",this._arrayMode=t.rowMode==="array",this._emitRowEvents=!1,this.on("newListener",function(v){v==="row"&&(this._emitRowEvents=!0)}.bind(this))};i.inherits(n,s);var c={sqlState:"code",statementPosition:"position",messagePrimary:"message",context:"where",schemaName:"schema",tableName:"table",columnName:"column",dataTypeName:"dataType",constraintName:"constraint",sourceFile:"file",sourceLine:"line",sourceFunction:"routine"};n.prototype.handleError=function(t){var m=this.native.pq.resultErrorFields();if(m)for(var y in m){var v=c[y]||y;t[v]=m[y]}this.callback?this.callback(t):this.emit("error",t),this.state="error"},n.prototype.then=function(t,m){return this._getPromise().then(t,m)},n.prototype.catch=function(t){return this._getPromise().catch(t)},n.prototype._getPromise=function(){return this._promise?this._promise:(this._promise=new Promise(function(t,m){this._once("end",t),this._once("error",m)}.bind(this)),this._promise)},n.prototype.submit=function(t){this.state="running";var m=this;this.native=t.native,t.native.arrayMode=this._arrayMode;var y=l(function(f,S,h){if(t.native.arrayMode=!1,yo(function(){m.emit("_done")}),f)return m.handleError(f);m._emitRowEvents&&(h.length>1?S.forEach((d,g)=>{d.forEach(A=>{m.emit("row",A,h[g])})}):S.forEach(function(d){m.emit("row",d,h)})),m.state="end",m.emit("end",h),m.callback&&m.callback(null,h)},"after");if(G.domain&&(y=G.domain.bind(y)),this.name){this.name.length>63&&(console.error("Warning! Postgres only supports 63 characters for query names."),console.error("You supplied %s (%s)",this.name,this.name.length),console.error("This can cause conflicts and silent errors executing queries"));var v=(this.values||[]).map(a.prepareValue);if(t.namedQueries[this.name]){if(this.text&&t.namedQueries[this.name]!==this.text){let f=new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`);return y(f)}return t.native.execute(this.name,v,y)}return t.native.prepare(this.name,this.text,v.length,function(f){return f?y(f):(t.namedQueries[m.name]=m.text,m.native.execute(m.name,v,y))})}else if(this.values){if(!Array.isArray(this.values)){let f=new Error("Query values must be an array");return y(f)}var w=this.values.map(a.prepareValue);t.native.query(this.text,w,y)}else t.native.query(this.text,y)}}),Un=Y((p,o)=>{"use strict";F();var s=(Fn(),ne(_a)),i=bo(),a=jn(),n=ve().EventEmitter,c=(Ge(),ne(Pe)),t=_o(),m=zn(),y=o.exports=function(v){n.call(this),v=v||{},this._Promise=v.Promise||je.Promise,this._types=new i(v.types),this.native=new s({types:this._types}),this._queryQueue=[],this._ending=!1,this._connecting=!1,this._connected=!1,this._queryable=!0;var w=this.connectionParameters=new t(v);this.user=w.user,Object.defineProperty(this,"password",{configurable:!0,enumerable:!1,writable:!0,value:w.password}),this.database=w.database,this.host=w.host,this.port=w.port,this.namedQueries={}};y.Query=m,c.inherits(y,n),y.prototype._errorAllQueries=function(v){let w=l(f=>{G.nextTick(()=>{f.native=this.native,f.handleError(v)})},"enqueueError");this._hasActiveQuery()&&(w(this._activeQuery),this._activeQuery=null),this._queryQueue.forEach(w),this._queryQueue.length=0},y.prototype._connect=function(v){var w=this;if(this._connecting){G.nextTick(()=>v(new Error("Client has already been connected. You cannot reuse a client.")));return}this._connecting=!0,this.connectionParameters.getLibpqConnectionString(function(f,S){if(f)return v(f);w.native.connect(S,function(h){if(h)return w.native.end(),v(h);w._connected=!0,w.native.on("error",function(d){w._queryable=!1,w._errorAllQueries(d),w.emit("error",d)}),w.native.on("notification",function(d){w.emit("notification",{channel:d.relname,payload:d.extra})}),w.emit("connect"),w._pulseQueryQueue(!0),v()})})},y.prototype.connect=function(v){if(v){this._connect(v);return}return new this._Promise((w,f)=>{this._connect(S=>{S?f(S):w()})})},y.prototype.query=function(v,w,f){var S,h,d,g,A;if(v==null)throw new TypeError("Client was passed a null or undefined query");if(typeof v.submit=="function")d=v.query_timeout||this.connectionParameters.query_timeout,h=S=v,typeof w=="function"&&(v.callback=w);else if(d=this.connectionParameters.query_timeout,S=new m(v,w,f),!S.callback){let _,E;h=new this._Promise((M,L)=>{_=M,E=L}),S.callback=(M,L)=>M?E(M):_(L)}return d&&(A=S.callback,g=setTimeout(()=>{var _=new Error("Query read timeout");G.nextTick(()=>{S.handleError(_,this.connection)}),A(_),S.callback=()=>{};var E=this._queryQueue.indexOf(S);E>-1&&this._queryQueue.splice(E,1),this._pulseQueryQueue()},d),S.callback=(_,E)=>{clearTimeout(g),A(_,E)}),this._queryable?this._ending?(S.native=this.native,G.nextTick(()=>{S.handleError(new Error("Client was closed and is not queryable"))}),h):(this._queryQueue.push(S),this._pulseQueryQueue(),h):(S.native=this.native,G.nextTick(()=>{S.handleError(new Error("Client has encountered a connection error and is not queryable"))}),h)},y.prototype.end=function(v){var w=this;this._ending=!0,this._connected||this.once("connect",this.end.bind(this,v));var f;return v||(f=new this._Promise(function(S,h){v=l(d=>d?h(d):S(),"cb")})),this.native.end(function(){w._errorAllQueries(new Error("Connection terminated")),G.nextTick(()=>{w.emit("end"),v&&v()})}),f},y.prototype._hasActiveQuery=function(){return this._activeQuery&&this._activeQuery.state!=="error"&&this._activeQuery.state!=="end"},y.prototype._pulseQueryQueue=function(v){if(this._connected&&!this._hasActiveQuery()){var w=this._queryQueue.shift();if(!w){v||this.emit("drain");return}this._activeQuery=w,w.submit(this);var f=this;w.once("_done",function(){f._pulseQueryQueue()})}},y.prototype.cancel=function(v){this._activeQuery===v?this.native.cancel(function(){}):this._queryQueue.indexOf(v)!==-1&&this._queryQueue.splice(this._queryQueue.indexOf(v),1)},y.prototype.ref=function(){},y.prototype.unref=function(){},y.prototype.setTypeParser=function(v,w,f){return this._types.setTypeParser(v,w,f)},y.prototype.getTypeParser=function(v,w){return this._types.getTypeParser(v,w)}}),Ho=Y((p,o)=>{"use strict";F(),o.exports=Un()}),Ye=Y((p,o)=>{"use strict";F();var s=Nn(),i=He(),a=ka(),n=Bn(),{DatabaseError:c}=wa(),t=l(y=>{var v;return v=class extends n{constructor(w){super(w,y)}},l(v,"BoundPool"),v},"poolFactory"),m=l(function(y){this.defaults=i,this.Client=y,this.Query=this.Client.Query,this.Pool=t(this.Client),this._pools=[],this.Connection=a,this.types=Ue(),this.DatabaseError=c},"PG");typeof G.env.NODE_PG_FORCE_NATIVE<"u"?o.exports=new m(Ho()):(o.exports=new m(s),Object.defineProperty(o.exports,"native",{configurable:!0,enumerable:!1,get(){var y=null;try{y=new m(Ho())}catch(v){if(v.code!=="MODULE_NOT_FOUND")throw v}return Object.defineProperty(o.exports,"native",{value:y}),y}}))});F();F();F();var Hn=Object.defineProperty,$n=Object.defineProperties,Gn=Object.getOwnPropertyDescriptors,$o=Object.getOwnPropertySymbols,Yn=Object.prototype.hasOwnProperty,Wn=Object.prototype.propertyIsEnumerable,Go=l((p,o,s)=>o in p?Hn(p,o,{enumerable:!0,configurable:!0,writable:!0,value:s}):p[o]=s,"__defNormalProp"),Qn=l((p,o)=>{for(var s in o||(o={}))Yn.call(o,s)&&Go(p,s,o[s]);if($o)for(var s of $o(o))Wn.call(o,s)&&Go(p,s,o[s]);return p},"__spreadValues"),Kn=l((p,o)=>$n(p,Gn(o)),"__spreadProps"),Jn=1008e3,Yo=new Uint8Array(new Uint16Array([258]).buffer)[0]===2,Xn=new TextDecoder,Ao=new TextEncoder,Ve=Ao.encode("0123456789abcdef"),Ne=Ao.encode("0123456789ABCDEF"),Zn=Ao.encode("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"),Ea=Zn.slice();Ea[62]=45;Ea[63]=95;var Ee,Be;function Ca(p,{alphabet:o,scratchArr:s}={}){if(!Ee)if(Ee=new Uint16Array(256),Be=new Uint16Array(256),Yo)for(let S=0;S<256;S++)Ee[S]=Ve[S&15]<<8|Ve[S>>>4],Be[S]=Ne[S&15]<<8|Ne[S>>>4];else for(let S=0;S<256;S++)Ee[S]=Ve[S&15]|Ve[S>>>4]<<8,Be[S]=Ne[S&15]|Ne[S>>>4]<<8;p.byteOffset%4!==0&&(p=new Uint8Array(p));let i=p.length,a=i>>>1,n=i>>>2,c=s||new Uint16Array(i),t=new Uint32Array(p.buffer,p.byteOffset,n),m=new Uint32Array(c.buffer,c.byteOffset,a),y=o==="upper"?Be:Ee,v=0,w=0,f;if(Yo)for(;v<n;)f=t[v++],m[w++]=y[f>>>8&255]<<16|y[f&255],m[w++]=y[f>>>24]<<16|y[f>>>16&255];else for(;v<n;)f=t[v++],m[w++]=y[f>>>24]<<16|y[f>>>16&255],m[w++]=y[f>>>8&255]<<16|y[f&255];for(v<<=2;v<i;)c[v]=y[p[v++]];return Xn.decode(c.subarray(0,i))}l(Ca,"_toHex");function Ia(p,o={}){let s="",i=p.length,a=Jn>>>1,n=Math.ceil(i/a),c=new Uint16Array(n>1?a:i),t=Kn(Qn({},o),{scratchArr:c});for(let m=0;m<n;m++){let y=m*a,v=y+a;s+=Ca(p.subarray(y,v),t)}return s}l(Ia,"_toHexChunked");function Pa(p,o={}){return o.alphabet!=="upper"&&typeof p.toHex=="function"?p.toHex():Ia(p,o)}l(Pa,"toHex");F();F();var Ra=class{constructor(o,s,i){U(this,"execute",o),U(this,"queryData",s),U(this,"opts",i)}then(o,s){return this.execute(this.queryData,this.opts).then(o,s)}catch(o){return this.execute(this.queryData,this.opts).catch(o)}finally(o){return this.execute(this.queryData,this.opts).finally(o)}};l(Ra,"NeonQueryPromise");var Fe=Ra,Oa=class Ta{constructor(o,s){U(this,"strings",o),U(this,"values",s)}toParameterizedQuery(o={query:"",params:[]}){let{strings:s,values:i}=this;for(let a=0,n=s.length;a<n;a++)if(o.query+=s[a],a<i.length){let c=i[a];if(c instanceof La)o.query+=c.sql;else if(c instanceof Fe)if(c.queryData instanceof Ta)c.queryData.toParameterizedQuery(o);else{if(c.queryData.params?.length)throw new Error("This query is not composable");o.query+=c.queryData.query}else{let{params:t}=o;t.push(c),o.query+="$"+t.length,(c instanceof $||ArrayBuffer.isView(c))&&(o.query+="::bytea")}}return o}};l(Oa,"SqlTemplate");var Da=Oa,Ma=class{constructor(o){U(this,"sql",o)}};l(Ma,"UnsafeRawSql");var La=Ma;F();function Eo(){typeof window<"u"&&typeof document<"u"&&typeof console<"u"&&typeof console.warn=="function"&&console.warn(`          
        ************************************************************
        *                                                          *
        *  WARNING: Running SQL directly from the browser can have *
        *  security implications. Even if your database is         *
        *  protected by Row-Level Security (RLS), use it at your   *
        *  own risk. This approach is great for fast prototyping,  *
        *  but ensure proper safeguards are in place to prevent    *
        *  misuse or execution of expensive SQL queries by your    *
        *  end users.                                              *
        *                                                          *
        *  If you've assessed the risks, suppress this message     *
        *  using the disableWarningInBrowsers configuration        *
        *  parameter.                                              *
        *                                                          *
        ************************************************************`)}l(Eo,"warnIfBrowser");F();F();var qa=class Va extends Error{constructor(o){super(o),U(this,"name","NeonDbError"),U(this,"severity"),U(this,"code"),U(this,"detail"),U(this,"hint"),U(this,"position"),U(this,"internalPosition"),U(this,"internalQuery"),U(this,"where"),U(this,"schema"),U(this,"table"),U(this,"column"),U(this,"dataType"),U(this,"constraint"),U(this,"file"),U(this,"line"),U(this,"routine"),U(this,"sourceError"),"captureStackTrace"in Error&&typeof Error.captureStackTrace=="function"&&Error.captureStackTrace(this,Va)}};l(qa,"NeonDbError");var ce=qa,es=["severity","code","detail","hint","position","internalPosition","internalQuery","where","schema","table","column","dataType","constraint","file","line","routine"];function ho(p,o){let s,i;try{s=new URL(p).protocol,i=new URL("http:"+p.slice(s.length))}catch{throw new ce(`Database connection string provided to neon() is not a valid URL (connection string: ${p})`)}let{username:a,hostname:n,pathname:c}=i;if(s!=="postgres:"&&s!=="postgresql:"||o&&(!a||!n||n==="-"||!c||c==="/"))throw new ce("Wrong URL scheme or missing user, host or database in connection parameters");return i}l(ho,"URLFromPgConnectionString");function Na(p){return"postgresql:"+p.href.slice(p.protocol.length)}l(Na,"pgConnectionStringFromURL");var os=["connectionString","user","username","password","host","hostname","port","database"],as={database:"pathname",user:"username",host:"hostname"};function Ba(...p){let o={};for(let s of p)o=s.connectionString!==void 0?s:{...o,...s};return o}l(Ba,"mergeConnectionParams");async function Fa(p="postgresql://-",o={},s={}){if(o.connectionString!==void 0&&(p=o.connectionString),typeof p=="function"&&(p=await p()),typeof p!="string")throw new ce("Connection string must be a string or a function resolving to one");if(o.user!==void 0&&o.username!==void 0)throw new ce("Please specify one only of user and username");if(o.host!==void 0&&o.hostname!==void 0)throw new ce("Please specify one only of host and hostname");let i=ho(p,!1);await Promise.all(os.map(async t=>{if(t==="connectionString")return;let m=o[t];if(typeof m=="function"&&(m=await m()),m===void 0)return;if(typeof m!="string"&&!(t==="port"&&typeof m=="number")){let v=t==="port"?" or a number":"";throw new ce(`Connection parameter "${t}" must be a string${v} or a function resolving to one`)}let y=as[t]??t;i[y]=m}));let{searchParams:a}=i;for(let t in s)a.has(t)||a.append(t,s[t]);let n=Na(i),c=ho(n,!0);return{resolvedConnectionString:n,resolvedURL:c}}l(Fa,"resolveConnectionParams");ze();F();var ja="pkg:npm/%40neondatabase/serverless@1.2.2",ns=ge(bo()),ss=ge($e()),Wo="transaction() expects an array of queries, or a function returning an array of queries";function za(p){return p instanceof $?"\\x"+Pa(p):p}l(za,"encodeBuffersAsBytea");function go(p){return typeof p!="string"?p:String.prototype.toWellFormed?p.toWellFormed():p.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF]|[\uDC00-\uDFFF]/g,o=>o.length===2?o:"\uFFFD")}l(go,"stringToWellFormed");function fo(p){let{query:o,params:s}=p instanceof Da?p.toParameterizedQuery():p;return{query:go(o),params:s.map(i=>za(go((0,ss.prepareValue)(i))))}}l(fo,"prepareQuery");function xe(p,o={}){typeof p!="string"&&(o=p??{},p=void 0);let{arrayMode:s,fullResults:i,fetchOptions:a,isolationLevel:n,readOnly:c,deferrable:t,authToken:m,disableWarningInBrowsers:y}=o;function v(f,...S){if(!(Array.isArray(f)&&Array.isArray(f.raw)&&Array.isArray(S)))throw new Error('This function can now be called only as a tagged-template function: sql`SELECT ${value}`, not sql("SELECT $1", [value], options). For a conventional function call with value placeholders ($1, $2, etc.), use sql.query("SELECT $1", [value], options).');return new Fe(w,new Da(f,S))}l(v,"templateFn"),v.query=(f,S,h)=>new Fe(w,{query:f,params:S??[]},h),v.unsafe=f=>new La(f),v.transaction=async(f,S)=>{if(typeof f=="function"&&(f=f(v)),!Array.isArray(f))throw new Error(Wo);f.forEach(g=>{if(!(g instanceof Fe))throw new Error(Wo)});let h=f.map(g=>g.queryData),d=f.map(g=>g.opts??{});return w(h,d,S)};async function w(f,S,h){let{fetchEndpoint:d,fetchFunction:g}=Ie,A=Array.isArray(f)?{queries:f.map(j=>fo(j))}:fo(f),_=a??{},E=s??!1,M=i??!1,L=n,x=c,T=t;h!==void 0&&(h.fetchOptions!==void 0&&(_={..._,...h.fetchOptions}),h.arrayMode!==void 0&&(E=h.arrayMode),h.fullResults!==void 0&&(M=h.fullResults),h.isolationLevel!==void 0&&(L=h.isolationLevel),h.readOnly!==void 0&&(x=h.readOnly),h.deferrable!==void 0&&(T=h.deferrable)),S!==void 0&&!Array.isArray(S)&&S.fetchOptions!==void 0&&(_={..._,...S.fetchOptions});let O=m;!Array.isArray(S)&&S?.authToken!==void 0&&(O=S.authToken);let b=Ba(o,h??{},Array.isArray(S)||!S?{}:S),{resolvedConnectionString:P,resolvedURL:C}=await Fa(p,b,{application_name:ja}),q=typeof d=="function"?d(C.hostname,C.port,{jwtAuth:O!==void 0}):d,N={"Neon-Connection-String":P,"Neon-Raw-Text-Output":"true","Neon-Array-Mode":"true"},R=await Ua(O);R&&(N.Authorization=`Bearer ${R}`),Array.isArray(f)&&(L!==void 0&&(N["Neon-Batch-Isolation-Level"]=L),x!==void 0&&(N["Neon-Batch-Read-Only"]=String(x)),T!==void 0&&(N["Neon-Batch-Deferrable"]=String(T))),y||Ie.disableWarningInBrowsers||Eo();let V;try{V=await(g??fetch)(q,{method:"POST",body:JSON.stringify(A),headers:N,..._})}catch(j){let H=new ce(`Error connecting to database: ${j}`);throw H.sourceError=j,H}if(V.ok){let j=await V.json();if(Array.isArray(f)){let H=j.results;if(!Array.isArray(H))throw new ce("Neon internal error: unexpected result format");return H.map((Q,W)=>{let re=S[W]??{},Z=re.arrayMode??E,se=re.fullResults??M;return vo(Q,{arrayMode:Z,fullResults:se,types:re.types})})}else{let H=S??{},Q=H.arrayMode??E,W=H.fullResults??M;return vo(j,{arrayMode:Q,fullResults:W,types:H.types})}}else{let{status:j}=V;if(j===400){let H=await V.json(),Q=new ce(H.message);for(let W of es)Q[W]=H[W]??void 0;throw Q}else{let H=await V.text();throw new ce(`Server error (HTTP status ${j}): ${H}`)}}}return l(w,"execute"),v}l(xe,"neon");function vo(p,{arrayMode:o,fullResults:s,types:i}){let a=new ns.default(i),n=p.fields.map(m=>m.name),c=p.fields.map(m=>a.getTypeParser(m.dataTypeID)),t=o===!0?p.rows.map(m=>m.map((y,v)=>y===null?null:c[v](y))):p.rows.map(m=>Object.fromEntries(m.map((y,v)=>[n[v],y===null?null:c[v](y)])));return s?(p.viaNeonFetch=!0,p.rowAsArray=o,p.rows=t,p._parsers=c,p._types=a,p):t}l(vo,"processQueryResult");async function Ua(p){if(typeof p=="string")return p;if(typeof p=="function")try{return await Promise.resolve(p())}catch(o){let s=new ce("Error getting auth token.");throw o instanceof Error&&(s=new ce(`Error getting auth token: ${o.message}`)),s}}l(Ua,"getAuthToken");F();F();var ts=ge(Ye());F();var is=ge(Ye()),Ha=class extends is.Client{constructor(o){let s=typeof o=="string"?{connectionString:o}:{...o,...o&&"password"in o?{password:o.password}:{}};super({fallback_application_name:ja,...s}),U(this,"config",o)}get neonConfig(){return this.connection.stream}connect(o){let{neonConfig:s}=this;s.forceDisablePgSSL&&(this.ssl=this.connection.ssl=!1),this.ssl&&s.useSecureWebSocket&&console.warn("SSL is enabled for both Postgres (e.g. ?sslmode=require in the connection string + forceDisablePgSSL = false) and the WebSocket tunnel (useSecureWebSocket = true). Double encryption will increase latency and CPU usage. It may be appropriate to disable SSL in the Postgres connection parameters or set forceDisablePgSSL = true.");let i=typeof this.config!="string"&&this.config?.host!==void 0||typeof this.config!="string"&&this.config?.connectionString!==void 0||G.env.PGHOST!==void 0,a=G.env.USER??G.env.USERNAME;if(!i&&this.host==="localhost"&&this.user===a&&this.database===a&&this.password===null)throw new Error(`No database host or connection string was set, and key parameters have default values (host: localhost, user: ${a}, db: ${a}, password: null). Is an environment variable missing? Alternatively, if you intended to connect with these parameters, please set the host to 'localhost' explicitly.`);let n=super.connect(o),c=s.pipelineTLS&&this.ssl,t=s.pipelineConnect==="password";if(!c&&!s.pipelineConnect)return n;let m=this.connection;if(c&&m.on("connect",()=>m.stream.emit("data","S")),t){m.removeAllListeners("authenticationCleartextPassword"),m.removeAllListeners("readyForQuery"),m.once("readyForQuery",()=>m.on("readyForQuery",this._handleReadyForQuery.bind(this)));let y=this.password,v=Promise.resolve(typeof y=="function"?y():y),w=this.ssl?"sslconnect":"connect";m.on(w,()=>{this.neonConfig.disableWarningInBrowsers||Eo(),v.then(f=>{this.password=f,this._handleAuthCleartextPassword(),this._handleReadyForQuery()}).catch(f=>m.emit("error",f))})}return n}async _handleAuthSASLContinue(o){if(typeof crypto>"u"||crypto.subtle===void 0||crypto.subtle.importKey===void 0)throw new Error("Cannot use SASL auth when `crypto.subtle` is not defined");let s=crypto.subtle,i=this.saslSession,a=this.password,n=o.data;if(i.message!=="SASLInitialResponse"||typeof a!="string"||typeof n!="string")throw new Error("SASL: protocol error");let c=Object.fromEntries(n.split(",").map(Q=>{if(!/^.=/.test(Q))throw new Error("SASL: Invalid attribute pair entry");let W=Q[0],re=Q.substring(2);return[W,re]})),t=c.r,m=c.s,y=c.i;if(!t||!/^[!-+--~]+$/.test(t))throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce missing/unprintable");if(!m||!/^(?:[a-zA-Z0-9+/]{4})*(?:[a-zA-Z0-9+/]{2}==|[a-zA-Z0-9+/]{3}=)?$/.test(m))throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt missing/not base64");if(!y||!/^[1-9][0-9]*$/.test(y))throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: missing/invalid iteration count");if(!t.startsWith(i.clientNonce))throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce does not start with client nonce");if(t.length===i.clientNonce.length)throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce is too short");let v=parseInt(y,10),w=$.from(m,"base64"),f=new TextEncoder,S=f.encode(a),h=await s.importKey("raw",S,{name:"HMAC",hash:{name:"SHA-256"}},!1,["sign"]),d=new Uint8Array(await s.sign("HMAC",h,$.concat([w,$.from([0,0,0,1])]))),g=d;for(var A=0;A<v-1;A++)d=new Uint8Array(await s.sign("HMAC",h,d)),g=$.from(g.map((Q,W)=>g[W]^d[W]));let _=g,E=await s.importKey("raw",_,{name:"HMAC",hash:{name:"SHA-256"}},!1,["sign"]),M=new Uint8Array(await s.sign("HMAC",E,f.encode("Client Key"))),L=await s.digest("SHA-256",M),x="n=*,r="+i.clientNonce,T="r="+t+",s="+m+",i="+v,O="c=biws,r="+t,b=x+","+T+","+O,P=await s.importKey("raw",L,{name:"HMAC",hash:{name:"SHA-256"}},!1,["sign"]);var C=new Uint8Array(await s.sign("HMAC",P,f.encode(b))),q=$.from(M.map((Q,W)=>M[W]^C[W])),N=q.toString("base64");let R=await s.importKey("raw",_,{name:"HMAC",hash:{name:"SHA-256"}},!1,["sign"]),V=await s.sign("HMAC",R,f.encode("Server Key")),j=await s.importKey("raw",V,{name:"HMAC",hash:{name:"SHA-256"}},!1,["sign"]);var H=$.from(await s.sign("HMAC",j,f.encode(b)));i.message="SASLResponse",i.serverSignature=H.toString("base64"),i.response=O+",p="+N,this.connection.sendSCRAMClientFinalMessage(this.saslSession.response)}};l(Ha,"NeonClient");var rs=Ha;ze();var ds=ge(_o()),cs=["options","application_name","fallback_application_name","replication","statement_timeout","lock_timeout","idle_in_transaction_session_timeout","query_timeout"],ls=class extends ts.Pool{constructor(){super(...arguments),U(this,"Client",rs),U(this,"hasFetchUnsupportedListeners",!1),U(this,"addListener",this.on)}on(o,s){return o!=="error"&&(this.hasFetchUnsupportedListeners=!0),super.on(o,s)}query(o,s,i){if(!Ie.poolQueryViaFetch||this.hasFetchUnsupportedListeners||typeof o=="function")return super.query(o,s,i);let a;try{a=new ds.default(this.options)}catch{return super.query(o,s,i)}if(cs.some(t=>a[t]))return super.query(o,s,i);typeof s=="function"&&(i=s,s=void 0);let n=l(async()=>{let t=encodeURIComponent,m=encodeURI,y=`postgresql://${t(a.user)}@${t(a.host)}/${m(a.database)}`;return xe(y,{password:a.password??void 0,fullResults:!0,arrayMode:o.rowMode==="array"}).query(typeof o=="string"?o:o.text,s??o.values??[],{types:o.types??this.options?.types})},"queryViaFetch"),c=new this.Promise(t=>t(n()));if(i){c.then(t=>i(void 0,t),t=>i(t));return}return c}};l(ls,"NeonPool");ze();var Re=ge(Ye());F();var us=ge(ya());function $a(p){return Object.entries(p).reduce((o,[s,i])=>(i!=null&&(o[s]=i),o),Object.create(null))}l($a,"toConnectionOptions");function Ga(p){return Object.entries(p).reduce((o,[s,i])=>{if(s==="ssl"){let a=i;typeof a=="boolean"&&(o[s]=a),typeof a=="object"&&(o[s]=$a(a))}else if(i!=null)if(s==="port"){if(i!==""){let a=parseInt(i,10);if(isNaN(a))throw new Error(`Invalid ${s}: ${i}`);o[s]=a}}else o[s]=i;return o},Object.create(null))}l(Ga,"toClientConfig");function ps(p){return Ga((0,us.parse)(p))}l(ps,"parseIntoClientConfig");var gt=Re.DatabaseError,ft=Re.defaults,vt=Re.escapeIdentifier,yt=Re.escapeLiteral,bt=Re.types;var We=class{sql;constructor(o){this.sql=xe(o)}async getDocumentOverrides(){let o=await this.sql`
      SELECT slug, visibility, updated_by_sub, updated_by_email, reason, updated_at
      FROM docs_portal.document_visibility
    `,s=new Map;for(let i of o){let a=String(i.slug);s.set(a,{key:a,visibility:_e(i.visibility,"admin_only"),updatedBySub:String(i.updated_by_sub),updatedByEmail:String(i.updated_by_email),reason:i.reason?String(i.reason):null,updatedAtUtc:new Date(String(i.updated_at)).toISOString()})}return s}async getSectionOverrides(){let o=await this.sql`
      SELECT section_id, visibility, updated_by_sub, updated_by_email, reason, updated_at
      FROM docs_portal.section_visibility
    `,s=new Map;for(let i of o){let a=String(i.section_id);s.set(a,{key:a,visibility:_e(i.visibility,"admin_only"),updatedBySub:String(i.updated_by_sub),updatedByEmail:String(i.updated_by_email),reason:i.reason?String(i.reason):null,updatedAtUtc:new Date(String(i.updated_at)).toISOString()})}return s}async upsertOverrideWithAudit(o){let s=ms.randomUUID();return o.targetType==="document"?await this.sql.transaction([this.sql`
          INSERT INTO docs_portal.document_visibility (slug, visibility, updated_by_sub, updated_by_email, reason, updated_at)
          VALUES (${o.targetKey}, ${o.toVisibility}, ${o.actorSub}, ${o.actorEmail}, ${o.reason}, ${o.nowUtc}::timestamptz)
          ON CONFLICT (slug) DO UPDATE SET
            visibility = EXCLUDED.visibility,
            updated_by_sub = EXCLUDED.updated_by_sub,
            updated_by_email = EXCLUDED.updated_by_email,
            reason = EXCLUDED.reason,
            updated_at = EXCLUDED.updated_at
        `,this.sql`
          INSERT INTO docs_portal.visibility_audit_logs (
            id, target_type, target_key, from_visibility, to_visibility,
            sensitive_ops_ack, reason, actor_issuer, actor_sub, actor_email, ip_hash, occurred_at_utc
          ) VALUES (
            ${s}::uuid, ${o.targetType}, ${o.targetKey}, ${o.fromVisibility}, ${o.toVisibility},
            ${o.sensitiveOpsAck}, ${o.reason}, ${o.actorIssuer}, ${o.actorSub}, ${o.actorEmail}, ${o.ipHash}, ${o.nowUtc}::timestamptz
          )
        `]):await this.sql.transaction([this.sql`
          INSERT INTO docs_portal.section_visibility (section_id, visibility, updated_by_sub, updated_by_email, reason, updated_at)
          VALUES (${o.targetKey}, ${o.toVisibility}, ${o.actorSub}, ${o.actorEmail}, ${o.reason}, ${o.nowUtc}::timestamptz)
          ON CONFLICT (section_id) DO UPDATE SET
            visibility = EXCLUDED.visibility,
            updated_by_sub = EXCLUDED.updated_by_sub,
            updated_by_email = EXCLUDED.updated_by_email,
            reason = EXCLUDED.reason,
            updated_at = EXCLUDED.updated_at
        `,this.sql`
          INSERT INTO docs_portal.visibility_audit_logs (
            id, target_type, target_key, from_visibility, to_visibility,
            sensitive_ops_ack, reason, actor_issuer, actor_sub, actor_email, ip_hash, occurred_at_utc
          ) VALUES (
            ${s}::uuid, ${o.targetType}, ${o.targetKey}, ${o.fromVisibility}, ${o.toVisibility},
            ${o.sensitiveOpsAck}, ${o.reason}, ${o.actorIssuer}, ${o.actorSub}, ${o.actorEmail}, ${o.ipHash}, ${o.nowUtc}::timestamptz
          )
        `]),{id:s,targetType:o.targetType,targetKey:o.targetKey,fromVisibility:o.fromVisibility,toVisibility:o.toVisibility,sensitiveOpsAck:o.sensitiveOpsAck,reason:o.reason,actorIssuer:o.actorIssuer,actorSub:o.actorSub,actorEmail:o.actorEmail,ipHash:o.ipHash,occurredAtUtc:o.nowUtc}}async listAuditLogs(o=100){let s=Math.min(Math.max(Math.floor(o),1),500);return(await this.sql`
      SELECT id, target_type, target_key, from_visibility, to_visibility,
             sensitive_ops_ack, reason, actor_issuer, actor_sub, actor_email, ip_hash, occurred_at_utc
      FROM docs_portal.visibility_audit_logs
      ORDER BY occurred_at_utc DESC
      LIMIT ${s}
    `).map(a=>({id:String(a.id),targetType:a.target_type==="section"?"section":"document",targetKey:String(a.target_key),fromVisibility:_e(a.from_visibility,"admin_only"),toVisibility:_e(a.to_visibility,"admin_only"),sensitiveOpsAck:!!a.sensitive_ops_ack,reason:a.reason?String(a.reason):null,actorIssuer:String(a.actor_issuer),actorSub:String(a.actor_sub),actorEmail:String(a.actor_email),ipHash:a.ip_hash?String(a.ip_hash):null,occurredAtUtc:new Date(String(a.occurred_at_utc)).toISOString()}))}};import hs from"node:crypto";var Qe=class{documentOverrides=new Map;sectionOverrides=new Map;auditLogs=[];async getDocumentOverrides(){return new Map(this.documentOverrides)}async getSectionOverrides(){return new Map(this.sectionOverrides)}async upsertOverrideWithAudit(o){let s={key:o.targetKey,visibility:o.toVisibility,updatedBySub:o.actorSub,updatedByEmail:o.actorEmail,reason:o.reason,updatedAtUtc:o.nowUtc};o.targetType==="document"?this.documentOverrides.set(o.targetKey,s):this.sectionOverrides.set(o.targetKey,s);let i={id:hs.randomUUID(),targetType:o.targetType,targetKey:o.targetKey,fromVisibility:o.fromVisibility,toVisibility:o.toVisibility,sensitiveOpsAck:o.sensitiveOpsAck,reason:o.reason,actorIssuer:o.actorIssuer,actorSub:o.actorSub,actorEmail:o.actorEmail,ipHash:o.ipHash,occurredAtUtc:o.nowUtc};return this.auditLogs.unshift(i),i}async listAuditLogs(o=100){return this.auditLogs.slice(0,Math.min(Math.max(Math.floor(o),1),500))}};function Ya(p,o,s=process.env.DOCS_ADMIN_BINDINGS_JSON){let i=(p||"").trim().replace(/\/+$/,""),a=(o||"").trim();if(!i||!a||!s)return null;let n;try{n=JSON.parse(s)}catch{return null}if(!Array.isArray(n)||n.length===0)return null;let c=new Set,t=null;for(let m of n){if(!m||typeof m!="object")return null;let y=m,v=typeof y.issuer=="string"?y.issuer.trim().replace(/\/+$/,""):"",w=typeof y.subject=="string"?y.subject.trim():"";if(!v||!w)return null;let f=`${v}
${w}`;if(c.has(f))return null;c.add(f),v===i&&w===a&&(t={issuer:v,subject:w,email:typeof y.email=="string"?y.email.trim():void 0})}return t}function Ke(p){let o=p.trim().toLowerCase();return o.includes(":")?o.split(":")[0]:o}function Wa(){let p=new Set(["docs.yesode.com"]),o=(process.env.DOCS_ALLOWED_HOSTS||"").trim();if(o)for(let s of o.split(",")){let i=Ke(s);i&&p.add(i)}return process.env.VERCEL_ENV!=="production"&&(p.add("localhost"),p.add("127.0.0.1")),p}function Co(p){let o=String(p.headers["x-forwarded-host"]||p.headers.host||"").split(",")[0],s=Ke(o);return s?Wa().has(s):!1}function Io(p){let o=String(p.headers["sec-fetch-site"]||"").toLowerCase();if(o==="cross-site")return!1;let s=String(p.headers.origin||"").trim();if(!s)return!o||o==="same-origin";try{let i=Ke(new URL(s).host),a=Ke(String(p.headers["x-forwarded-host"]||p.headers.host||"").split(",")[0]);return i===a&&Wa().has(i)}catch{return!1}}import gs from"node:crypto";function Qa(p){return gs.createHash("sha256").update(p,"utf8").digest("hex")}var Je=class{sql;constructor(o){this.sql=xe(o)}async saveTransaction(o){await this.sql`
      INSERT INTO docs_auth.oidc_transactions (tx_id_hash, mode, state, nonce, code_verifier, return_to, expires_at)
      VALUES (${o.txIdHash}, ${o.mode}, ${o.state}, ${o.nonce}, ${o.codeVerifier}, ${o.returnTo}, ${o.expiresAtIso}::timestamptz)
    `}async consumeTransaction(o){let s=await this.sql`
      DELETE FROM docs_auth.oidc_transactions
      WHERE tx_id_hash = ${o} AND expires_at > NOW()
      RETURNING tx_id_hash, mode, state, nonce, code_verifier, return_to, expires_at
    `;if(s.length!==1)return null;let i=s[0];return{txIdHash:String(i.tx_id_hash),mode:i.mode==="admin"?"admin":"member",state:String(i.state),nonce:String(i.nonce),codeVerifier:String(i.code_verifier),returnTo:String(i.return_to),expiresAtIso:new Date(String(i.expires_at)).toISOString()}}async createSession(o){await this.sql`
      INSERT INTO docs_auth.oidc_sessions (
        session_id_hash, mode, issuer, subject, identity_sid, client_id, email,
        scopes, encrypted_tokens, version, expires_at, idle_expires_at, revoked_at
      ) VALUES (
        ${o.sessionIdHash}, ${o.mode}, ${o.issuer}, ${o.subject},
        ${o.identitySid}, ${o.clientId}, ${o.email}, ${o.scopes},
        ${JSON.stringify(o.encryptedTokens)}::jsonb, ${o.version},
        ${o.expiresAtIso}::timestamptz, ${o.idleExpiresAtIso}::timestamptz, NULL
      )
    `}async getActiveSession(o,s){let i=await this.sql`
      SELECT session_id_hash, mode, issuer, subject, identity_sid, client_id, email,
             scopes, encrypted_tokens, version, expires_at, idle_expires_at, revoked_at
      FROM docs_auth.oidc_sessions
      WHERE session_id_hash = ${o}
        AND revoked_at IS NULL
        AND expires_at > ${s}::timestamptz
        AND idle_expires_at > ${s}::timestamptz
      LIMIT 1
    `;if(i.length!==1)return null;let a=i[0];return{sessionIdHash:String(a.session_id_hash),mode:a.mode==="admin"?"admin":"member",issuer:String(a.issuer),subject:String(a.subject),identitySid:String(a.identity_sid),clientId:String(a.client_id),email:String(a.email),scopes:Array.isArray(a.scopes)?a.scopes.map(String):[],encryptedTokens:a.encrypted_tokens,version:Number(a.version),expiresAtIso:new Date(String(a.expires_at)).toISOString(),idleExpiresAtIso:new Date(String(a.idle_expires_at)).toISOString(),revokedAtIso:a.revoked_at?new Date(String(a.revoked_at)).toISOString():null}}async touchIdle(o,s){await this.sql`
      UPDATE docs_auth.oidc_sessions
      SET idle_expires_at = ${s}::timestamptz
      WHERE session_id_hash = ${o} AND revoked_at IS NULL
    `}async rotateSessionTokens(o,s,i,a,n){return(await this.sql`
      UPDATE docs_auth.oidc_sessions
      SET encrypted_tokens = ${JSON.stringify(i)}::jsonb,
          version = version + 1,
          expires_at = ${a}::timestamptz,
          idle_expires_at = ${n}::timestamptz
      WHERE session_id_hash = ${o}
        AND version = ${s}
        AND revoked_at IS NULL
      RETURNING session_id_hash
    `).length===1}async revokeSession(o,s){await this.sql`
      UPDATE docs_auth.oidc_sessions
      SET revoked_at = ${s}::timestamptz
      WHERE session_id_hash = ${o}
    `}};import Po from"node:crypto";var Xe=class p{activeKeyId;keys;constructor(o,s,i={}){let a=Buffer.from(s,"base64");if(a.length!==32)throw new Error("DOCS_SESSION_KEY_B64 must decode to exactly 32 bytes for AES-256-GCM.");this.activeKeyId=o,this.keys=new Map([[o,a]]);for(let[n,c]of Object.entries(i)){let t=Buffer.from(c,"base64");t.length===32&&this.keys.set(n,t)}}static fromEnv(){let o=(process.env.DOCS_SESSION_KEY_B64||"").trim(),s=(process.env.DOCS_SESSION_KEY_ID||"v1").trim(),i={},a=(process.env.DOCS_SESSION_LEGACY_KEYS_JSON||"").trim();return a&&(i=JSON.parse(a)),new p(s,o,i)}encrypt(o,s){let i=this.keys.get(this.activeKeyId);if(!i)throw new Error("Active encryption key not loaded.");let a=Po.randomBytes(12),n=Po.createCipheriv("aes-256-gcm",i,a);n.setAAD(Buffer.from(o,"utf8"));let c=Buffer.concat([n.update(s,"utf8"),n.final()]),t=n.getAuthTag();return{keyId:this.activeKeyId,ivB64:a.toString("base64"),tagB64:t.toString("base64"),ciphertextB64:c.toString("base64")}}decrypt(o,s){let i=this.keys.get(s.keyId);if(!i)throw new Error(`Unknown encryption keyId '${s.keyId}'.`);let a=Po.createDecipheriv("aes-256-gcm",i,Buffer.from(s.ivB64,"base64"));return a.setAAD(Buffer.from(o,"utf8")),a.setAuthTag(Buffer.from(s.tagB64,"base64")),Buffer.concat([a.update(Buffer.from(s.ciphertextB64,"base64")),a.final()]).toString("utf8")}};var fs="__Host-yesode_docs_session";var vs=1800*1e3,Wt=480*60*1e3;function ys(p){let s=`${(process.env.DOCS_PUBLIC_ORIGIN||"https://docs.yesode.com").replace(/\/+$/,"")}/api/auth/callback`;return p==="admin"?{mode:p,issuer:(process.env.IDENTITY_ADMIN_ISSUER||"https://admin-id.yesode.com").replace(/\/+$/,""),clientId:(process.env.IDENTITY_DOCS_ADMIN_CLIENT_ID||"yesode-docs-admin-bff").trim(),clientSecret:(process.env.IDENTITY_DOCS_ADMIN_CLIENT_SECRET||"").trim(),redirectUri:s,scopes:"openid profile email offline_access docs.read.internal docs.visibility.manage docs.audit.read",expectedRealm:"admin",requirePasskeyHwk:!0}:{mode:p,issuer:(process.env.IDENTITY_MEMBER_ISSUER||"https://identity.yesode.com").replace(/\/+$/,""),clientId:(process.env.IDENTITY_DOCS_MEMBER_CLIENT_ID||"yesode-docs-member-bff").trim(),clientSecret:(process.env.IDENTITY_DOCS_MEMBER_CLIENT_SECRET||"").trim(),redirectUri:s,scopes:"openid profile email offline_access docs.read.internal",expectedRealm:"customer",requirePasskeyHwk:!1}}function bs(p){let o=String(p.headers.cookie||""),s={};for(let i of o.split(";")){let a=i.indexOf("=");if(a<=0)continue;let n=i.slice(0,a).trim(),c=i.slice(a+1).trim();n&&(s[n]=decodeURIComponent(c))}return s}function oe(p,o,s,i){if(p.statusCode=o,p.setHeader("Content-Type","application/json; charset=utf-8"),p.setHeader("Cache-Control","private, no-store"),p.setHeader("X-Content-Type-Options","nosniff"),p.setHeader("Referrer-Policy","no-referrer"),i)for(let[a,n]of Object.entries(i))p.setHeader(a,n);p.end(JSON.stringify(s))}function ws(){let p=(process.env.DATABASE_URL||"").trim(),o=(process.env.DOCS_SESSION_KEY_B64||"").trim();return!p||!o?null:{store:new Je(p),cipher:Xe.fromEnv(),fetchImpl:fetch,enforceBinding:!0}}async function Ka(p,o){if(!o&&process.env.VERCEL_ENV!=="production"){let y=(process.env.DOCS_DEV_ROLE||"").trim();if(y==="admin")return{viewer:{role:"admin",authenticated:!0,issuer:"https://admin-id.yesode.com",subject:"dev-admin",email:"dev-admin@yesode.com",scopes:["docs.read.internal","docs.visibility.manage","docs.audit.read"]}};if(y==="member")return{viewer:{role:"member",authenticated:!0,issuer:"https://identity.yesode.com",subject:"dev-member",email:"dev-member@yesode.com",scopes:["docs.read.internal"]}}}let i=bs(p)[fs]||"";if(!i)return{viewer:he};let a=o??ws();if(!a)return{viewer:he};let n=Qa(i),c=await a.store.getActiveSession(n,new Date().toISOString());if(!c)return{viewer:he};let t=ys(c.mode);if(c.issuer!==t.issuer||c.clientId!==t.clientId)return{viewer:he};if(c.mode==="admin"){if(a.enforceBinding!==!1&&!Ya(c.issuer,c.subject))return{viewer:he}}else if(!c.scopes.includes("docs.read.internal"))return{viewer:he};await a.store.touchIdle(n,new Date(Date.now()+vs).toISOString());let m;try{m=JSON.parse(a.cipher.decrypt(n,c.encryptedTokens)).refreshToken}catch{return{viewer:he}}return{viewer:{role:c.mode==="admin"?"admin":"member",authenticated:!0,issuer:c.issuer,subject:c.subject,email:c.email,scopes:c.scopes},sessionIdHash:n,mode:c.mode,version:c.version,refreshToken:m,expiresAtIso:c.expiresAtIso}}var ks=new Qe;function Xa(){let p=(process.env.DATABASE_URL||"").trim();if(p)return new We(p);if(process.env.VERCEL_ENV==="production")throw new Error("DATABASE_URL is required in production for visibility persistence.");return ks}async function _s(p){let o=[],s=0;for await(let i of p){let a=Buffer.isBuffer(i)?i:Buffer.from(i);if(s+=a.length,s>64*1024)throw new ie("payload_too_large","Request body too large.",413);o.push(a)}return o.length===0?{}:JSON.parse(Buffer.concat(o).toString("utf8"))}function As(p){let o=String(p.headers["x-forwarded-for"]||p.socket?.remoteAddress||"").split(",")[0].trim();return o?Ss.createHash("sha256").update(o).digest("hex").slice(0,16):null}function Es(p){let o=p.get("previewAs");return qo(o)?o:null}async function Za(p,o,s){if(!Co(p)){oe(o,403,{error:"forbidden_host"});return}let i=new URL(p.url||"/","https://docs.yesode.com"),n=i.pathname.replace(/\/+$/,"").split("/").pop()||"";try{let{viewer:c}=await Ka(p,s.authDeps),t=Es(i.searchParams);if(n==="tree"&&p.method==="GET"){let m=await Bo(s.catalog,s.visibilityRepo,c,t);oe(o,200,m);return}if(n==="page"&&p.method==="GET"){let m=(i.searchParams.get("slug")||"").trim();if(!m){oe(o,400,{error:"missing_slug"});return}let y=await lo(s.catalog,s.visibilityRepo,c,m,t);if(!y){oe(o,404,{error:"document_not_found"});return}oe(o,200,y);return}if(n==="search"&&p.method==="GET"){let m=i.searchParams.get("q")||"",y=await Fo(s.catalog,s.visibilityRepo,c,m,t);oe(o,200,{results:y});return}if(n==="asset"&&p.method==="GET"){if((i.searchParams.get("id")||"").trim()!=="plano-geral-pdf"){oe(o,404,{error:"asset_not_found"});return}if(!await lo(s.catalog,s.visibilityRepo,c,"company/plano-geral-pdf",t)){oe(o,404,{error:"asset_not_found"});return}let v=s.pdfFilePath||xs.join(process.cwd(),"assets-private","YESODE-PLANO-GERAL-DA-EMPRESA.pdf");if(!Ja.existsSync(v)){oe(o,404,{error:"asset_unavailable"});return}let w=i.searchParams.get("download")==="1",f=Ja.readFileSync(v);o.statusCode=200,o.setHeader("Content-Type","application/pdf"),o.setHeader("Cache-Control","private, no-store"),o.setHeader("X-Content-Type-Options","nosniff"),o.setHeader("Content-Disposition",`${w?"attachment":"inline"}; filename="YESODE-PLANO-GERAL-DA-EMPRESA.pdf"`),o.end(f);return}if(n==="admin-matrix"&&p.method==="GET"){let m=await zo(s.catalog,s.visibilityRepo,c);oe(o,200,m);return}if(n==="audit"&&p.method==="GET"){if(!c.authenticated||c.role!=="admin"){oe(o,403,{error:"admin_passkey_required"});return}if(!c.scopes.includes("docs.audit.read")){oe(o,403,{error:"insufficient_scope"});return}let m=Number(i.searchParams.get("limit")||"100"),y=await s.visibilityRepo.listAuditLogs(Number.isFinite(m)?m:100);oe(o,200,{logs:y});return}if(n==="visibility"&&p.method==="PATCH"){if(!Io(p)){oe(o,403,{error:"csrf_check_failed"});return}let m=await _s(p),y=m.targetType==="section"?"section":m.targetType==="document"?"document":null,v=typeof m.targetKey=="string"?m.targetKey.trim():"",w=co(m.toVisibility)?m.toVisibility:null;if(!y||!v||!w){oe(o,400,{error:"invalid_visibility_request"});return}let f=await jo(s.catalog,s.visibilityRepo,c,{targetType:y,targetKey:v,toVisibility:w,confirmSensitivePublic:m.confirmSensitivePublic===!0,reason:typeof m.reason=="string"?m.reason:void 0,ipHash:As(p)});oe(o,200,{updated:!0,audit:f});return}oe(o,404,{error:"unknown_docs_route"})}catch(c){if(c instanceof ie){oe(o,c.statusCode,{error:c.code,message:c.message});return}console.error("[docs-api]",c),oe(o,500,{error:"internal_server_error"})}}var Cs={getAllDocuments:()=>ro,getBySlug:p=>ro.find(o=>o.slug===p)??null};async function Is(p,o){await Za(p,o,{catalog:Cs,visibilityRepo:Xa()})}export{Is as default};
/*! Bundled license information:

@neondatabase/serverless/index.mjs:
  (*! Bundled license information:
  
  ieee754/index.js:
    (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)
  
  buffer/index.js:
    (*!
     * The buffer module from node.js, for the browser.
     *
     * @author   Feross Aboukhadijeh <https://feross.org>
     * @license  MIT
     *)
  *)
*/
