---
id: onboarding-first-pr
title: "Primer Pull Request Supervisado"
section: onboarding
order: 20
defaultVisibility: internal
sensitiveOps: false
owner: "Filipe Nogueira"
status: Validated
lastValidatedUtc: "2026-12-27"
summary: "Paso a paso para abrir tu primer PR en Yesode siguiendo Quality Gates, pruebas y revisión independiente."
tags: [onboarding, git, pr, ci]
---

# Primer Pull Request Supervisado

En Yesode, la rama `main` está protegida: todo cambio entra mediante **Pull Request corto**, trazable, probado y revisado por otro integrante humano (humanos y agentes de IA siguen los mismos criterios).

## Flujo estándar

1. **Crea una rama temporal** con un prefijo claro:
   - `feat/<alcance-corto>` — nueva funcionalidad
   - `fix/<alcance-corto>` — corrección de bug
   - `docs/<alcance-corto>` — documentación
   - `refactor/<alcance-corto>` — refactorización sin cambio de comportamiento
2. **Implementa de forma cohesiva y mínima:**
   - Respeta las fronteras del perfil del módulo (`Core`, `Lean` o `Systems`).
   - Agrega pruebas automatizadas para toda regla de negocio creada o modificada.
   - Nunca incluyas credenciales, tokens, claves privadas ni dumps sensibles (`SEC-001`).
3. **Usa Conventional Commits en inglés:**
   ```text
   feat(docs): add search keyboard shortcut support
   fix(access): fail closed on malformed admin binding config
   docs(onboarding): clarify local setup prerequisites
   ```
4. **Ejecuta las verificaciones locales antes del push:**
   - `typecheck` / build / pruebas unitarias y de integración.
   - Para este portal (`Docs-yesode`): `npm run verify` (incluye `verify-bundle-isolation`).
5. **Abre el Pull Request** describiendo:
   - **Problema / objetivo**
   - **Qué cambió**
   - **Cómo se verificó** (comandos y resultados reales)
   - **Riesgos y plan de rollback** (cuando corresponda)
6. **Revisión y merge:** Espera revisión independiente y checks en verde antes del merge.
