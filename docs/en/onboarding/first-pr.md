---
id: onboarding-first-pr
title: "Supervised First Pull Request"
section: onboarding
order: 20
defaultVisibility: internal
sensitiveOps: false
owner: "Filipe Nogueira"
status: Validated
lastValidatedUtc: "2026-12-27"
summary: "Step-by-step guide to opening your first PR at Yesode following Quality Gates, tests, and independent review."
tags: [onboarding, git, pr, ci]
---

# Supervised First Pull Request

At Yesode, the `main` branch is protected: every change enters through a **short Pull Request** that is traceable, tested, and reviewed by another human team member (humans and AI agents follow the exact same criteria).

## Standard Workflow

1. **Create a temporary branch** with a clear prefix:
   - `feat/<short-scope>` — new feature
   - `fix/<short-scope>` — bug fix
   - `docs/<short-scope>` — documentation
   - `refactor/<short-scope>` — refactoring with no behavior change
2. **Implement cohesively and minimally:**
   - Respect the boundaries of the module's profile (`Core`, `Lean`, or `Systems`).
   - Add automated tests for every business rule created or modified.
   - Never include credentials, tokens, private keys, or sensitive dumps (`SEC-001`).
3. **Use Conventional Commits in English:**
   ```text
   feat(docs): add search keyboard shortcut support
   fix(access): fail closed on malformed admin binding config
   docs(onboarding): clarify local setup prerequisites
   ```
4. **Run local checks before pushing:**
   - `typecheck` / build / unit and integration tests.
   - For this portal (`Docs-yesode`): `npm run verify` (includes `verify-bundle-isolation`).
5. **Open the Pull Request** describing:
   - **Problem / goal**
   - **What changed**
   - **How it was verified** (actual commands and results)
   - **Risks and rollback plan** (when applicable)
6. **Review and merge:** Wait for independent review and green checks before merging.
