# Yesode Engineering Manifesto

**Version:** 0.2.0 — consolidated alignment by Filipe  
**Date:** December 18, 2026  
**Foundation:** ADR-001 — Yesode Architectural Standard and Engineering Manifesto, dated 12/16/2026, by Filipe Nogueira and Davi Ribeiro.  
**Scope:** all software, libraries, APIs, automations, infrastructure as code, and products developed or maintained by Yesode.  
**Status:** decisions aligned with Filipe Nogueira; joint ratification with Davi Ribeiro pending. Does not formally replace ADR-001 or activate any blocking policy.

> We build software that represents the business, protects people, delivers value, and remains understandable over time. We seek the lowest complexity capable of sustaining the quality, security, and evolution required by the problem.

## 1. Purpose

Yesode engineering must produce reliable outcomes for clients and users without depending on tacit knowledge, operational heroism, or the technical preference of a single engineer. Our decisions must be teachable, verifiable, justifiable, and evolvable.

Quality is the ability to meet a real need with proportionate security, correctness, simplicity, performance, maintainability, and cost. Architecture serves that outcome; it is not an end in itself.

## 2. Principles

### 2.1. Business comes first

The structure of the software must reveal its purpose. We organize code by capabilities, contexts, and use cases (Screaming Architecture). Technical vocabulary must reflect the business language, including when translating concepts into English.

### 2.2. The domain protects its invariants

We model relevant rules with DDD and rich domains. Entities have identity and behavior; Value Objects represent concepts and constraints; aggregates bound consistency. Invalid states must be hard to construct and impossible to persist through authorized flows. We do not introduce aggregates, events, or abstractions where there is no behavior to justify them.

### 2.3. Explicit boundaries, conscious dependencies

We prefer cohesive modules, explicit contracts, and dependencies pointing toward stable policies. In Core, domain and application do not depend directly on external mechanisms. Ports and adapters isolate integrations. Infrastructure is replaceable to the extent allowed by the contract and semantic differences; we do not promise cost-free replacements.

### 2.4. Simplicity is discipline

We apply SOLID, Clean Code, YAGNI, and separation of concerns pragmatically. Names reveal intent, functions have a clear purpose, and duplication is only abstracted when the semantics are genuinely shared. We prefer a direct, understandable implementation over a generic hierarchy with no concrete need.

### 2.5. Demonstrable correctness

Tests are part of the architecture. Behaviors, invariants, contracts, expected failures, relevant concurrency, and trust boundaries must be verifiable. A passing suite does not eliminate the need for review or operational validation. We do not alter tests to hide defects.

### 2.6. Security and privacy from the start

We apply least privilege, explicit authentication and authorization, isolation of environments and data, input validation, protection of credentials and dependencies, and safe failure handling. Criticality guides the depth of verification, not whether security exists. We consider threats both during design and during operation. We make no certification or compliance claims without evidence.

### 2.7. Small, recoverable deliveries

We prefer cohesive, reviewable, incremental changes with acceptance criteria and recovery strategies proportionate to risk. A release must be traceable to the code, verifications, and relevant approvals. Promotion, deployment, and operation are distinct stages.

### 2.8. Software is a running service

We design to diagnose failures, recover service, restore data, and evolve contracts. We define observable reliability objectives according to context. We collect only useful telemetry and protect sensitive information. We avoid demanding availability or operational complexity that the product cannot sustain.

### 2.9. Code communicates

Identifiers, technical names, new contracts, endpoints, schemas, and commits are written in English. Internal documentation, ADRs, business guides, and communication with Brazilian clients use Portuguese (PT-BR), with versions in other languages when needed. Interface copy follows the user's language. Proper nouns, untranslatable business terms, and legacy external contracts are handled explicitly; we do not change an existing contract solely to standardize language.

### 2.10. Quality is collective and sustainability matters

We evaluate processes and outcomes of teams and products, not lines of code or individual rankings. Delivery pace must be sustainable. Feedback is specific and respectful. Developers and AI agents obey the same criteria; responsibility and final approval remain human.

## 3. Reference Architecture

Yesode does not impose a single topology. We choose based on the problem, business boundaries, consistency, fault isolation, scale, delivery autonomy, operational capacity, and cost. Modular monoliths, microservices, event-driven architectures, serverless, and simpler solutions are all legitimate. In the absence of a demonstrable benefit from distribution, we prefer the smallest topology that meets requirements. Microservices are a respected option, not a mandate or a synonym for Bounded Context. A context may remain a module or become an independent service; physical separation requires an ADR and explicit operational responsibilities. Core/Lean is a decision about modeling and implementation, independent of deployment topology.

### Yesode Core — relevant rules and risk

Organized by Bounded Contexts and modules at the root of business code (for example, `src/Identity`, `src/Billing`); within each Core module, domain, application, infrastructure, and presentation boundaries according to the language. Technical directories for bootstrap, tests, deploy, and shared components may exist without dominating the structure or becoming indiscriminate dependencies. The domain is independent of persistence and transport frameworks. Rules and invariants live in the model; application coordinates use cases, authorization, and transactions according to responsibilities. Write repositories are oriented to Aggregate Roots, not tables. Read queries may use projections and specific ports without unnecessarily reconstructing aggregates. Events, outbox, CQRS, and other techniques are introduced when there is a demonstrable need.

### Yesode Lean — simplicity with responsibility

Organized by capabilities and self-contained Vertical Slices. Handlers coordinate operations and may use an ORM or Query Builder directly for simple cases. We do not create generic repositories to hide trivial queries. Relevant rules remain explicit; logic must not be scattered across controllers, UI, or database without justification. Integrations with external effects and trust boundaries are handled with appropriate contracts. Security, consistency, error handling, and tests remain mandatory.

### Hybrid evolution

We classify by context, not by team size or language. Architecture may combine Core and Lean, including Vertical Slices inside the Application layer of a Core module. When in doubt, we start with the simplest model that controls known risks. Modules evolve when complex invariants, concurrency, state rules, external effects, or isolation needs arise.

| Criterion | Favors Core | Favors Lean |
|---|---|---|
| Rules | Cross-cutting invariants, states, and calculations | Registration, queries, reports |
| Failure consequence | Financial, privacy, or integrity damage | Reduced, reversible impact |
| Consistency | State contention, critical transactions | Simple operations |
| Integrations | Complex contracts, critical side effects | Few simple dependencies |
| Evolution | Expanding rules and long maintenance | Light validation or bounded scope |

**Classification criterion:** two relevant criteria favor Core; one critical factor may require Core treatment or equivalent architecture, based on explicit risk analysis. A sensitive domain cannot be relaxed merely because it is an MVP. Long lifespan alone does not make tactical DDD mandatory.

### Implementation patterns

Aggregate Root, Value Object, and Domain Events serve business modeling; Repository, Adapter, and Unit of Work help preserve boundaries and consistency; Factory, Strategy, State, Specification, and Result serve specific problems; Outbox, Idempotency, and Circuit Breaker are options for integration reliability. Each project starts from a versioned Solution Base per stack and profile: initial structure, configuration, CI, tests, conventions, lint, security, and applicable contracts. The mandatory base is a minimal foundation, not a bag of abstractions. Core and Lean templates demonstrate executable reference implementations and may be used in the same product. The catalog distinguishes patterns that are mandatory when their trigger applies, recommended, and optional; it does not force patterns without a real problem. Each adoption must answer: what problem does it solve, what cost does it introduce, and how will it be validated?

## 4. Measurable Engineering

**Direction aligned with Filipe:** combine DORA, SPACE, risk-oriented quality metrics, and team/product indicators; never an individual ranking. Numeric thresholds are defined per product from baseline, risk, and objective, not by universal mandate.

### 4.1. Delivery — DORA

| Indicator | Proposed Operational Measure |
|---|---|
| Deployment frequency | Successful production deployments per service and period |
| Lead time for changes | Time from commit to the first successful deployment that includes it; median and p90 |
| Failed deployment recovery time | Time between detected deployment failure and verified recovery |
| Change failure rate | Deployments requiring rollback, urgent fix, or intervention, over observed deployments |
| Deployment rework rate | Unplanned deployments to remediate defects/incidents, over observed deployments |

Define events, denominators, and handling of hotfixes and rollbacks before comparing periods. Without sufficient data, report “insufficient sample,” not zero. DORA measures delivery, not individual productivity or overall product quality.

### 4.2. Experience — SPACE

We consider satisfaction and well-being, performance understood as outcomes, activity as context, communication and collaboration, and efficiency and flow. We use signals such as review wait time, tooling friction, and voluntary team sentiment. We do not use individual surveillance, commit counts, hours connected, or code volume as performance evaluation.

### 4.3. Quality, architecture, security, and operations

| Indicator | Usage |
|---|---|
| Changed code coverage and tested critical rules | Trace 100% of identified rules to tests; line/branch coverage is supporting evidence |
| New architectural violations and expired exceptions | Track degradation and technical debt |
| Complexity, duplication, and coupling in changed areas | Detect hotspots; targets by language and context, not by file size |
| CI failures, suite flakiness, and feedback time | Improve validation reliability and speed |
| Open vulnerabilities by risk and exposure time | Prioritize remediation and avoid accumulating risk |
| Incidents and escaped defects | Evaluate perceived quality and learn |
| Availability, p95 latency, errors, and error budget burn | Track objectives per service; do not impose a universal SLO |
| Validated restore, RPO, and RTO | Demonstrate recoverability when applicable |
| Time to value and success of key flows | Connect engineering to product and customer |

Measure the baseline per product first; review trends and causes monthly and strategy quarterly; only then ratify targets adjusted to risk and reality. Consolidate metrics in Console/Observatory in the future, without indiscriminately mixing services and platforms. Keep definitions, sources, windows, and owners versioned. Do not create an arbitrary global score or incentives to game metrics.

### 4.4. Correctness and performance in every increment

Excellence encompasses both correct behavior and perceived performance. For each feature: (1) make rules and acceptance criteria explicit; (2) implement and test; (3) define a performance budget proportionate to impact; (4) measure representatively; (5) optimize proven bottlenecks without breaking behavior; (6) repeat tests, measurements, and document relevant regressions. We do not wait until the entire product is complete to start this cycle. We do not require microbenchmarks of getters or every trivial function; performance is measured at the level appropriate to user or operational impact: critical function, use case, endpoint, screen, or flow. Critical flows and sensitive changes require performance tests. Optimization does not authorize weakening security, consistency, or integrity.

### 4.5. 100% of business rules, not artificial 100% line coverage

Every identified rule—including exceptions, thresholds, transitions, permissions, and relevant combinations—must be linked to automated tests. The business rule is the source of truth: when it changes, we update requirements, examples, tests, domain, and affected contracts. In Core, invariants are exercised by infrastructure-independent domain tests; in Lean, at the test level that best proves the behavior. Property-based and mutation testing apply to critical domains. 100% line coverage does not prove every rule is correct or that the inventory is complete.

Proposed indicator: identified rules with passing applicable automated scenarios / identified rules in scope. The target is 100%; rules without an inventory or ambiguous requirements cannot be reported as full coverage. Human review verifies scenario sufficiency, traceability, and requirement changes.

## 5. Implementation and Pull Request Policy

This manifesto establishes the foundations; the Engineering Standard turns them into identifiable rules with scope, severity, rationale, verification method, and exception process.

Classification: **MUST / MUST NOT** for requirements; **SHOULD** for recommendations requiring justification when deviated from; **MAY** for legitimate options.

Examples of candidate rules:

| ID | Rule | Evidence |
|---|---|---|
| ARCH-001 | Architectural boundaries respected | Dependency tests and review |
| DOM-001 | Relevant invariants protected in Core | Domain tests and review |
| TEST-001 | Changes to critical behaviors verified | Tests and associated scenarios |
| SEC-001 | Secrets do not enter code or public artifacts | Scanner and review |
| SEC-002 | Access controls enforced on the trusted side | Positive and negative tests |
| API-001 | Contracts preserved or explicitly migrated | Contract tests and compatibility analysis |
| DB-001 | Relevant schema changes versioned and recoverable | Validated migration and recovery strategy |
| LANG-001 | New technical identifiers in English | Review; exceptions for contracts and proper nouns |
| DOC-001 | Structural changes recorded | ADR and updated documentation |

Automation can verify structure, dependencies, static analysis, build, tests, contracts, and detectable risks. Modeling, readability, intent, and test sufficiency require judgment. A green result is not total proof of quality. A missing or inconclusive check must not be reported as passing. Security, applicable architecture, protection of rules and contracts, integrity, and CI are blocking. Automatable style follows the language standard; personal preferences do not block. `main` is protected: changes via PR and independent review, passing gates, and traceability; critical changes require additional approval according to risk. Emergency bypass is restricted, audited, and subject to post-hoc review; it does not authorize ignoring essential security controls. Control enforcement depends on GitHub plan capabilities and actual configuration; protection is not assumed merely because a workflow exists.

## 6. Enablement and Documentation

The onboarding track starts with the manifesto, walks through real Core and Lean examples, modeling, testing, and review exercises, and ends with a supervised first PR. The Handbook teaches decisions, good examples, and antipatterns; the Standard defines rules; ADRs justify choices; Quality Gates prove checks.

**Public direction aligned with Filipe:** the future portal `docs.yesode.com` publishes the manifesto, methodology, public guides, and Yesode API documentation; sensitive operational policies remain private. Public content must pass a data-exposure review. Do not publish secrets, private administrative topology, credentials, internal access details, or client information without authorization.

API documentation must have a versioned contract source (OpenAPI is recommended for HTTP), verifiable examples, authentication, errors, limits where applicable, compatibility, changelog, and integration guides. Document webhooks, signature validation, and idempotency when offered by the product. Do not announce endpoints, SDKs, or features that are not yet implemented.

## 7. Governance and Evolution

The manifesto is the reference for principles. The master `AGENTS.md` points to the authorized version of the standard and to public documentation at `docs.yesode.com`; private, project-specific instructions complement the base. Agents must consult the versioned source rather than relying on memory or copying outdated policies. Local context does not reduce central requirements without an approved exception. Access to documents and tools follows least privilege. The Engineering Standard, ADRs, pattern catalog, language standards, and validators evolve under version control. Each repository declares the applicable version and profiles per module, with progressive adoption in legacy repos. The policy source and its validators must have independent controls proportionate to platform capabilities. We must not rewrite all products just to match aesthetics or structure.

Structural changes require approval from Filipe and Davi, via versioned PR and ADR when applicable. Review security references and controls monthly and address relevant vulnerabilities immediately rather than waiting for the monthly review. Exceptions specify rule, scope, rationale, residual risk, owner, compensating controls, and expiration date. For security, only low residual risks are eligible, with evidence, human approval, and tracking; applicable critical and high risks are not accepted as deferred debt. Expiration blocks new approvals within scope until fixed or formally re-evaluated; renewal is not automatic. Essential controls cannot be silently bypassed.

## 8. Decision Log — 62 Items

The table below records alignment with Filipe. Recommended alternatives were accepted in bulk except for the explicit remarks consolidated in the identified items. It does not yet represent formal joint approval.

| ID | Decision |
|---|---|
| 01 | Topology chosen according to the problem; microservices, modular monolith, and alternatives evaluated via ADR. |
| 02 | Core and Lean coexist in the same product. |
| 03 | Profile chosen by risk, rules, consistency, and cost of change. |
| 04 | Rich domains for relevant rules and invariants. |
| 05 | Bounded Contexts/modules at the business root; Clean/Hexagonal inside each Core module. |
| 06 | Versioned Solution Base with templates per stack/profile and a contextual catalog of patterns and antipatterns. |
| 07 | Abstractions at boundaries and where a concrete need exists. |
| 08 | Code and commits in English; internal docs in PT-BR; public docs prepared for internationalization. |
| 09 | Preferred stacks; alternatives justified. |
| 10 | Automated formatting per language. |
| 11 | Contextualized complexity, cohesion, coupling, and responsibility. |
| 12 | Dependencies evaluated by need, maintenance, license, security, and cost. |
| 13 | TDD preferred, especially in critical domains; behavior tests mandatory. |
| 14 | 100% of identified business rules traced to automated scenarios; technical targets per profile. |
| 15 | Mutation testing applicable to critical domains. |
| 16 | Architecture tests in Core; applicable boundaries verified in Lean. |
| 17 | Integration and E2E tests on critical flows. |
| 18 | Incremental correctness, measurement, and optimization; performance tests on critical flows and relevant changes. |
| 19 | OWASP ASVS and NIST SSDF as references, reviewed monthly. |
| 20 | Threat Modeling for critical systems, new boundaries, and sensitive changes. |
| 21 | Block applicable critical and high risks; track remaining risks with deadlines. |
| 22 | Secure/Privacy by Design, least privilege, defense in depth, and Zero Trust approach by default, proportionate controls. |
| 23 | Security exceptions only for low residual risk; essential controls never waived; expiration and tracking required. |
| 24 | HTTP/REST when simple and sufficient; other protocols as needed; no artificial API layer when unnecessary. |
| 25 | OpenAPI for applicable HTTP APIs, versioned contracts and examples. |
| 26 | Backward compatibility, explicit contracts, and planned deprecation. |
| 27 | Repositories per Aggregate Root in Core; dedicated queries/projections; direct ORM in Lean. |
| 28 | Migrations, data ownership, integrity, retention, backup, and isolation proportionate to risk. |
| 29 | Trunk-based adapted to short PRs, temporary branches, and protected `main`. |
| 30 | Conventional Commits in English. |
| 31 | Security, applicable architecture, critical tests, contracts, integrity, and CI block approval. |
| 32 | Independent human review; additional approval on critical changes. |
| 33 | AI reviews and assists; humans evaluate intent, value, and business risk and approve. |
| 34 | Emergency bypass restricted, audited, and reviewed; no waiver of essential controls. |
| 35 | Automated releases proportionate to risk, with gates, evidence, and approval when required. |
| 36 | DORA, SPACE, quality, reliability, and product outcomes. |
| 37 | Process, team, and product metrics; no individual ranking. |
| 38 | Baseline and progressive risk-based targets. |
| 39 | Coupling, cycles, complexity, violations, hotspots, and debt. |
| 40 | GitHub and validators as sources; future consolidation in Console/Observatory. |
| 41 | Monthly engineering review and quarterly strategy review. |
| 42 | Structured logs, metrics, traces, and correlation as needed. |
| 43 | SLIs, SLOs, and error budgets per product and criticality. |
| 44 | Proportionate RPO/RTO and periodically validated restoration. |
| 45 | Classified incidents, communication, recovery, and blameless post-mortems. |
| 46 | Frontend organized by business and features, components, and design system. |
| 47 | Mobile-first for UI products, with tailored experiences per screen and device; mobile prioritizes actions and conciseness without losing essential information. |
| 48 | WCAG 2.2 AA as a verifiable target. |
| 49 | Shared foundations and components; distinct identity per product. |
| 50 | AI obeys the same policies, access limits, and human review. |
| 51 | Versioned master `AGENTS.md`, consultation of authorized docs, and local supplements. |
| 52 | Agents implement, test, and prepare PRs within scope; critical operations require authorization. |
| 53 | Data classification, access controls, minimal context, and protection of secrets/clients. |
| 54 | Handbook, practical track, examples, and supervised first PR. |
| 55 | ADR for structural decisions, relevant technologies, and architectural changes. |
| 56 | Filipe and Davi approve structural changes; evolution via PR/ADR. |
| 57 | Debt tracked by risk; block new relevant violations. |
| 58 | Audit and baseline on legacy repos; progressive alignment. |
| 59 | Manifesto, methodology, guides, and APIs public; sensitive operational policies private. |
| 60 | Portal in PT-BR by default, with English for internationalization. |
| 61 | Docs as Code, versioned Markdown/MDX, and automated publishing. |
| 62 | Engineering Standard in its own repository; independent portal consumes versioned and authorized content. |

## 9. Next Deliverables

1. Ratify this revision with Filipe and Davi and record the ADR that supplements or replaces the original.
2. Consolidate the Engineering Standard, Handbook, pattern catalog, review matrix, and Solution Base templates.
3. Establish a business-rule inventory and evidence per product, reproducible validators, and an exception process.
4. Validate Quality Gates in a pilot repository; ensure the evaluated candidate cannot disable its own gate.
5. Audit existing repositories in read-only mode before enforcing gates. Adopt controls progressively, without mass refactors.
6. Design `docs.yesode.com` with separation between public and private content and integrate metrics as reliable data becomes available.

No repositories, DNS, workflows, infrastructure, or GitHub rules were altered. Implementation, publishing, and specific numeric thresholds are still to be planned. Editing the manifesto does not equal policy enforcement.

## 10. Supporting References

The following references inform the proposal without replacing Yesode's own decisions. Adopting practices does not imply certification or formal compliance.

- DORA — evolution of delivery metrics: https://dora.dev/insights/dora-metrics-history/
- Forsgren et al. — The SPACE of Developer Productivity: https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity-theres-more-to-it-than-you-think/
- NIST — Secure Software Development Framework, SP 800-218: https://csrc.nist.gov/pubs/sp/800/218/final
- OWASP — Application Security Verification Standard: https://asvs.owasp.org/
- Google SRE — Embracing Risk: https://sre.google/sre-book/embracing-risk/
- OpenAPI Initiative — OpenAPI Specification: https://spec.openapis.org/oas/latest.html

---

**Architecture exists to serve the business. Quality exists to sustain trust. Engineering exists to deliver value responsibly.**
