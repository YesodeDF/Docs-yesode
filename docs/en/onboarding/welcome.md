---
id: onboarding-welcome
title: "Welcome to Yesode — Onboarding Track"
section: onboarding
order: 10
defaultVisibility: internal
sensitiveOps: false
owner: "Filipe Nogueira"
status: Validated
lastValidatedUtc: "2026-12-27"
summary: "Starter guide for new team members: engineering culture, ecosystem, access, and first steps."
tags: [onboarding, cultura, inicio]
---

# Welcome to Yesode

This guide walks new team members through the company vision, engineering standards (**YES — Yesode Engineering Standard**), and hands-on preparation up to the supervised first Pull Request.

> **Core philosophy:** *Business-driven. Governed by architecture. Proven by tests. Improved by metrics. Committed to security, performance, and simplicity.*

## Your Recommended Track

1. **Understand how we think:** Read the **Yesode Engineering Manifesto** (`Engineering & Manifesto`) and the **Architecture Profiles** (`Core`, `Lean`, and `Systems`).
2. **Get to know the company and products:** Review the **Company Master Plan** (with executive PDF download) and the **Master Plans** (`Identity`, `Messaging`, and `Integration`).
3. **Set up your workspace:**
   - Node.js 24 LTS and `pnpm`/`npm` for web projects (`Yesode` monorepo, `Docs-yesode`).
   - .NET 10 SDK for `YesodeDF/identity`.
   - Rust (`cargo`) for `YesodeDF/messaging`.
   - Git configured with your name and corporate `@yesode.com` email.
4. **Language convention (LANG-001):**
   - Code, identifiers, routes, SQL tables, and commits (*Conventional Commits*): **English**.
   - Internal documentation, ADRs, and business communication: **Portuguese (PT-BR)**.
5. **Complete your supervised first PR:** Follow the [Supervised First PR](first-pr.md) guide.

## Practical Checklist (progress saved locally in your browser)

- [ ] Read the 10 principles of the **Yesode Engineering Manifesto**.
- [ ] Understood when to use **Yesode Core**, **Yesode Lean**, and **Yesode Systems**.
- [ ] Reviewed the **Company Master Plan** (PDF or structured summary).
- [ ] Verified my access to the `YesodeDF` GitHub organization.
- [ ] Submitted my first short PR following *Conventional Commits* and human review.

## About Operational Access

Sensitive infrastructure runbooks (OCI VPS, Cloudflare Access, Bastion, secrets, and backup/restore) have `admin_only` default visibility and are unlocked exclusively for administrators authenticated with a **Passkey (`amr=hwk`)** via **Yesode Identity**.
