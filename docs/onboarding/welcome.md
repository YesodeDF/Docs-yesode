---
id: onboarding-welcome
title: "Bem-vindo à Yesode — Trilha de Onboarding"
section: onboarding
order: 10
defaultVisibility: internal
sensitiveOps: false
owner: "Filipe Nogueira"
status: Validated
lastValidatedUtc: "2026-12-27"
summary: "Guia inicial para novos integrantes: cultura de engenharia, ecossistema, acessos e primeiros passos."
tags: [onboarding, cultura, inicio]
---

# Bem-vindo à Yesode

Este guia conduz novos integrantes pela visão da empresa, pelos padrões de engenharia (**YES — Yesode Engineering Standard**) e pela preparação prática até o primeiro Pull Request supervisionado.

> **Filosofia central:** *Orientada ao negócio. Governada pela arquitetura. Comprovada por testes. Aprimorada por métricas. Comprometida com segurança, desempenho e simplicidade.*

## Sua trilha recomendada

1. **Entenda como pensamos:** Leia o **Yesode Engineering Manifesto** (`Engenharia & Manifesto`) e os **Perfis Arquiteturais** (`Core`, `Lean` e `Systems`).
2. **Conheça a empresa e os produtos:** Consulte o **Plano Geral da Empresa** (com download do PDF executivo) e os **Master Plans** (`Identity`, `Messaging` e `Integração`).
3. **Prepare seu ambiente de trabalho:**
   - Node.js 24 LTS e `pnpm`/`npm` para projetos web (`Yesode` monorepo, `Docs-yesode`).
   - .NET 10 SDK para `YesodeDF/identity`.
   - Rust (`cargo`) para `YesodeDF/messaging`.
   - Git configurado com seu nome e e-mail corporativo `@yesode.com`.
4. **Convenção de idioma (LANG-001):**
   - Código, identificadores, rotas, tabelas SQL e commits (*Conventional Commits*): **inglês**.
   - Documentação interna, ADRs e comunicação de negócio: **português (PT-BR)**.
5. **Conclua seu primeiro PR supervisionado:** Siga o guia [Primeiro PR Supervisionado](first-pr.md).

## Checklist prático (progresso salvo localmente no seu navegador)

- [ ] Li os 10 princípios do **Yesode Engineering Manifesto**.
- [ ] Entendi quando usar **Yesode Core**, **Yesode Lean** e **Yesode Systems**.
- [ ] Consultei o **Plano Geral da Empresa** (PDF ou resumo estruturado).
- [ ] Validei meu acesso ao GitHub da organização `YesodeDF`.
- [ ] Fiz meu primeiro PR curto seguindo *Conventional Commits* e revisão humana.

## Sobre acessos operacionais

Runbooks sensíveis de infraestrutura (VPS OCI, Cloudflare Access, Bastion, segredos e backup/restore) têm visibilidade padrão `admin_only` e ficam liberados exclusivamente para administradores autenticados com **Passkey (`amr=hwk`)** pelo **Yesode Identity**.
