---
id: engineering-pr-policy
title: "Engineering Policy, Rules, and Pull Requests"
section: engineering
order: 30
defaultVisibility: public
sensitiveOps: false
owner: "Filipe Nogueira"
status: Validated
lastValidatedUtc: "2026-12-27"
summary: "Identifiable rules (ARCH, DOM, TEST, SEC, API, DB, LANG, DOC) and PR approval criteria."
tags: [qualidade, pr, seguranca, yes]
---

# Engineering Policy, Rules, and Pull Requests

The **Manifesto** defines principles; the **Engineering Standard** turns those principles into rules verifiable by humans and automation.

## Core Rule Catalog

| ID | Rule | Expected Evidence |
| :--- | :--- | :--- |
| `ARCH-001` | Architectural boundaries respected | Dependency tests and review |
| `DOM-001` | Relevant invariants protected in Core | Domain tests without infrastructure |
| `TEST-001` | 100% of identified business rules covered by tests | Automated positive and negative scenarios |
| `SEC-001` | Secrets and private data kept out of code/public bundles | Secret scanner + `verify-bundle-isolation` |
| `SEC-002` | Access controls always enforced server-side (fail-closed) | Bypass, CSRF, and `404`/`403` tests |
| `API-001` | Contracts preserved or explicitly migrated | Contract / OpenAPI tests |
| `DB-001` | Schema changes versioned and recoverable | Idempotent SQL migrations |
| `LANG-001` | New technical identifiers and commits in English | Review and convention |
| `DOC-001` | Structural changes documented | Updated ADR / Docs |

## Approval Criteria
- **Block merge:** security, architectural boundaries, critical tests, contract integrity, and red/inconclusive CI.
- **Do not block merge:** personal style preferences already covered by lint/formatter.
- **Final responsibility:** AI assists with writing and review; the decision and approval are always human.
