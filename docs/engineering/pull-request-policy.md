---
id: engineering-pr-policy
title: "Política de Engenharia, Regras e Pull Requests"
section: engineering
order: 30
defaultVisibility: public
sensitiveOps: false
owner: "Filipe Nogueira"
status: Validated
lastValidatedUtc: "2026-12-27"
summary: "Regras identificáveis (ARCH, DOM, TEST, SEC, API, DB, LANG, DOC) e critérios de aprovação de PRs."
tags: [qualidade, pr, seguranca, yes]
---

# Política de Engenharia, Regras e Pull Requests

O **Manifesto** define princípios; o **Engineering Standard** transforma esses princípios em regras verificáveis por humanos e automação.

## Catálogo base de regras

| ID | Regra | Evidência esperada |
| :--- | :--- | :--- |
| `ARCH-001` | Fronteiras arquiteturais respeitadas | Testes de dependência e revisão |
| `DOM-001` | Invariantes relevantes protegidas no Core | Testes de domínio sem infraestrutura |
| `TEST-001` | 100% das regras de negócio identificadas cobertas por testes | Cenários automatizados positivos e negativos |
| `SEC-001` | Segredos e dados privados fora de código/bundles públicos | Secret scanner + `verify-bundle-isolation` |
| `SEC-002` | Controles de acesso aplicados sempre no servidor (fail-closed) | Testes de bypass, CSRF e `404`/`403` |
| `API-001` | Contratos preservados ou migração explícita | Testes de contrato / OpenAPI |
| `DB-001` | Mudanças de schema versionadas e recuperáveis | Migrations SQL idempotentes |
| `LANG-001` | Novos identificadores técnicos e commits em inglês | Revisão e convenção |
| `DOC-001` | Mudanças estruturais documentadas | ADR / Docs atualizados |

## Critério de aprovação
- **Bloqueiam merge:** segurança, fronteira arquitetural, testes críticos, integridade de contratos e CI vermelho/inconclusivo.
- **Não bloqueiam merge:** preferências pessoais de estilo já cobertas por lint/formatter.
- **Responsabilidade final:** IA auxilia na escrita e revisão; a decisão e aprovação são sempre humanas.
