---
id: engineering-architecture-profiles
title: "Architecture Profiles: Core, Lean, and Systems"
section: engineering
order: 20
defaultVisibility: public
sensitiveOps: false
owner: "Filipe Nogueira"
status: Validated
lastValidatedUtc: "2026-12-27"
summary: "How to choose between Yesode Core, Yesode Lean, and Yesode Systems based on risk, rules, and efficiency."
tags: [arquitetura, ddd, lean, rust, yes]
---

# Architecture Profiles: Core, Lean, and Systems

Yesode does not enforce a single topology or tactical DDD for everything. We choose the **lowest complexity capable of sustaining the quality, security, and evolution required by the problem**.

## Decision Matrix

| Profile | When to Choose | Technical Pillars | Examples at Yesode |
| :--- | :--- | :--- | :--- |
| **Yesode Core** | Complex domains or **any critical risk factor** (identity, access, privacy, money) | Strategic and tactical DDD, Clean/Hexagonal, Aggregate Roots, Value Objects, Domain Events, domain and architecture tests | `Yesode Identity`, `AccessControl` in Docs, future `Payments` |
| **Yesode Lean** | Pragmatic business products, CRUDs, portals, MVPs, and read/query flows | Self-contained Vertical Slices, direct ORM/Query Builder, explicit validation, Clean Code, SOLID, integration/E2E tests | `Console`, `Portal`, `Labs`, `Site`, `Fluxo`, read slices in Docs |
| **Yesode Systems** | Specialized technical components where latency, memory, and predictability are differentiators | Rust (Tokio, Axum, Tower, SQLx, Rustls), zero `unsafe`, `unwrap/expect` forbidden, benchmark-driven decisions (p50/p95/p99, RAM, CPU) | `Yesode Messaging`, critical agents |

## Practical Classification Rule

- **Two relevant criteria** favor `Yesode Core` (cross-cutting invariants, failure consequence, consistency/concurrency, critical integrations, long evolution).
- **A single critical risk factor** (e.g., access control, authentication, financial transactions) already requires `Core` treatment, even in an MVP.
- **Core and Lean coexist in the same product** (as in this very portal: `AccessControl` and `Auth` are *Core*; `Reader`, `Search`, and `Onboarding` are *Lean*).
