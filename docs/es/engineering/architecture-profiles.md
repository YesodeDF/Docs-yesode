---
id: engineering-architecture-profiles
title: "Perfiles Arquitectónicos: Core, Lean y Systems"
section: engineering
order: 20
defaultVisibility: public
sensitiveOps: false
owner: "Filipe Nogueira"
status: Validated
lastValidatedUtc: "2026-12-27"
summary: "Cómo elegir entre Yesode Core, Yesode Lean y Yesode Systems según el riesgo, las reglas y la eficiencia."
tags: [arquitetura, ddd, lean, rust, yes]
---

# Perfiles Arquitectónicos: Core, Lean y Systems

Yesode no impone una topología única ni DDD táctico para todo. Elegimos la **menor complejidad capaz de sostener la calidad, la seguridad y la evolución exigidas por el problema**.

## Matriz de decisión

| Perfil | Cuándo elegir | Pilares técnicos | Ejemplos en Yesode |
| :--- | :--- | :--- | :--- |
| **Yesode Core** | Dominios complejos o **cualquier factor de riesgo crítico** (identidad, acceso, privacidad, dinero) | DDD estratégico y táctico, Clean/Hexagonal, Aggregate Roots, Value Objects, Domain Events, pruebas de dominio y de arquitectura | `Yesode Identity`, `AccessControl` de Docs, futuro `Payments` |
| **Yesode Lean** | Productos de negocio pragmáticos, CRUDs, portales, MVPs y lectura/consulta | Vertical Slices autocontenidos, ORM/Query Builder directo, validaciones explícitas, Clean Code, SOLID, pruebas de integración/E2E | `Console`, `Portal`, `Labs`, `Site`, `Fluxo`, slices de lectura de Docs |
| **Yesode Systems** | Componentes técnicos especializados donde la latencia, la memoria y la previsibilidad son diferenciales | Rust (Tokio, Axum, Tower, SQLx, Rustls), cero `unsafe`, `unwrap/expect` prohibidos, decisión guiada por benchmarks (p50/p95/p99, RAM, CPU) | `Yesode Messaging`, agentes críticos |

## Regla práctica de clasificación

- **Dos criterios relevantes** favorecen `Yesode Core` (invariantes cruzadas, consecuencia de fallo, consistencia/concurrencia, integraciones críticas, evolución larga).
- **Un único factor de riesgo crítico** (ej.: control de acceso, autenticación, movimiento financiero) ya exige tratamiento `Core`, incluso en MVP.
- **Core y Lean coexisten en el mismo producto** (como en este mismo portal: `AccessControl` y `Auth` son *Core*; `Reader`, `Search` y `Onboarding` son *Lean*).
