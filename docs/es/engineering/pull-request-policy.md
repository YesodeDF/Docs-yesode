---
id: engineering-pr-policy
title: "Política de Ingeniería, Reglas y Pull Requests"
section: engineering
order: 30
defaultVisibility: public
sensitiveOps: false
owner: "Filipe Nogueira"
status: Validated
lastValidatedUtc: "2026-12-27"
summary: "Reglas identificables (ARCH, DOM, TEST, SEC, API, DB, LANG, DOC) y criterios de aprobación de PRs."
tags: [qualidade, pr, seguranca, yes]
---

# Política de Ingeniería, Reglas y Pull Requests

El **Manifiesto** define principios; el **Engineering Standard** transforma esos principios en reglas verificables por humanos y automatización.

## Catálogo base de reglas

| ID | Regla | Evidencia esperada |
| :--- | :--- | :--- |
| `ARCH-001` | Fronteras arquitectónicas respetadas | Pruebas de dependencia y revisión |
| `DOM-001` | Invariantes relevantes protegidas en el Core | Pruebas de dominio sin infraestructura |
| `TEST-001` | 100% de las reglas de negocio identificadas cubiertas por pruebas | Escenarios automatizados positivos y negativos |
| `SEC-001` | Secretos y datos privados fuera de código/bundles públicos | Secret scanner + `verify-bundle-isolation` |
| `SEC-002` | Controles de acceso aplicados siempre en el servidor (fail-closed) | Pruebas de bypass, CSRF y `404`/`403` |
| `API-001` | Contratos preservados o migración explícita | Pruebas de contrato / OpenAPI |
| `DB-001` | Cambios de esquema versionados y recuperables | Migraciones SQL idempotentes |
| `LANG-001` | Nuevos identificadores técnicos y commits en inglés | Revisión y convención |
| `DOC-001` | Cambios estructurales documentados | ADR / Docs actualizados |

## Criterio de aprobación
- **Bloquean el merge:** seguridad, frontera arquitectónica, pruebas críticas, integridad de contratos y CI rojo/inconcluso.
- **No bloquean el merge:** preferencias personales de estilo ya cubiertas por lint/formatter.
- **Responsabilidad final:** la IA asiste en la escritura y revisión; la decisión y aprobación son siempre humanas.
