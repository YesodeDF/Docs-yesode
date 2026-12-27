---
id: engineering-architecture-profiles
title: "Perfis Arquiteturais: Core, Lean e Systems"
section: engineering
order: 20
defaultVisibility: public
sensitiveOps: false
owner: "Filipe Nogueira"
status: Validated
lastValidatedUtc: "2026-12-27"
summary: "Como escolher entre Yesode Core, Yesode Lean e Yesode Systems com base em risco, regras e eficiência."
tags: [arquitetura, ddd, lean, rust, yes]
---

# Perfis Arquiteturais: Core, Lean e Systems

A Yesode não impõe uma topologia única nem DDD tático para tudo. Escolhemos a **menor complexidade capaz de sustentar a qualidade, a segurança e a evolução exigidas pelo problema**.

## Matriz de decisão

| Perfil | Quando escolher | Pilares técnicos | Exemplos na Yesode |
| :--- | :--- | :--- | :--- |
| **Yesode Core** | Domínios complexos ou **qualquer fator de risco crítico** (identidade, acesso, privacidade, dinheiro) | DDD estratégico e tático, Clean/Hexagonal, Aggregate Roots, Value Objects, Domain Events, testes de domínio e de arquitetura | `Yesode Identity`, `AccessControl` do Docs, futuro `Payments` |
| **Yesode Lean** | Produtos de negócio pragmáticos, CRUDs, portais, MVPs e leitura/consulta | Vertical Slices autocontidas, ORM/Query Builder direto, validações explícitas, Clean Code, SOLID, testes de integração/E2E | `Console`, `Portal`, `Labs`, `Site`, `Fluxo`, slices de leitura do Docs |
| **Yesode Systems** | Componentes técnicos especializados onde latência, memória e previsibilidade são diferenciais | Rust (Tokio, Axum, Tower, SQLx, Rustls), zero `unsafe`, `unwrap/expect` proibidos, decisão guiada por benchmarks (p50/p95/p99, RAM, CPU) | `Yesode Messaging`, agentes críticos |

## Regra prática de classificação

- **Dois critérios relevantes** favorecem `Yesode Core` (invariantes cruzadas, consequência de falha, consistência/concorrência, integrações críticas, evolução longa).
- **Um único fator de risco crítico** (ex.: controle de acesso, autenticação, movimentação financeira) já exige tratamento `Core`, mesmo em MVP.
- **Core e Lean coexistem no mesmo produto** (como neste próprio portal: `AccessControl` e `Auth` são *Core*; `Reader`, `Search` e `Onboarding` são *Lean*).
