---
id: onboarding-welcome
title: "Bienvenido a Yesode — Ruta de Onboarding"
section: onboarding
order: 10
defaultVisibility: internal
sensitiveOps: false
owner: "Filipe Nogueira"
status: Validated
lastValidatedUtc: "2026-12-27"
summary: "Guía inicial para nuevos integrantes: cultura de ingeniería, ecosistema, accesos y primeros pasos."
tags: [onboarding, cultura, inicio]
---

# Bienvenido a Yesode

Esta guía conduce a los nuevos integrantes por la visión de la empresa, los estándares de ingeniería (**YES — Yesode Engineering Standard**) y la preparación práctica hasta el primer Pull Request supervisado.

> **Filosofía central:** *Orientada al negocio. Gobernada por la arquitectura. Comprobada por pruebas. Mejorada por métricas. Comprometida con la seguridad, el rendimiento y la simplicidad.*

## Tu ruta recomendada

1. **Entiende cómo pensamos:** Lee el **Yesode Engineering Manifesto** (`Ingeniería y Manifiesto`) y los **Perfiles Arquitectónicos** (`Core`, `Lean` y `Systems`).
2. **Conoce la empresa y los productos:** Consulta el **Plan General de la Empresa** (con descarga del PDF ejecutivo) y los **Master Plans** (`Identity`, `Messaging` e `Integración`).
3. **Prepara tu entorno de trabajo:**
   - Node.js 24 LTS y `pnpm`/`npm` para proyectos web (`Yesode` monorepo, `Docs-yesode`).
   - .NET 10 SDK para `YesodeDF/identity`.
   - Rust (`cargo`) para `YesodeDF/messaging`.
   - Git configurado con tu nombre y correo corporativo `@yesode.com`.
4. **Convención de idioma (LANG-001):**
   - Código, identificadores, rutas, tablas SQL y commits (*Conventional Commits*): **inglés**.
   - Documentación interna, ADRs y comunicación de negocio: **portugués (PT-BR)**.
5. **Completa tu primer PR supervisado:** Sigue la guía [Primer PR Supervisado](first-pr.md).

## Checklist práctico (progreso guardado localmente en tu navegador)

- [ ] Leí los 10 principios del **Yesode Engineering Manifesto**.
- [ ] Entendí cuándo usar **Yesode Core**, **Yesode Lean** y **Yesode Systems**.
- [ ] Consulté el **Plan General de la Empresa** (PDF o resumen estructurado).
- [ ] Validé mi acceso al GitHub de la organización `YesodeDF`.
- [ ] Hice mi primer PR corto siguiendo *Conventional Commits* y revisión humana.

## Sobre accesos operacionales

Los runbooks sensibles de infraestructura (VPS OCI, Cloudflare Access, Bastion, secretos y backup/restore) tienen visibilidad predeterminada `admin_only` y quedan habilitados exclusivamente para administradores autenticados con **Passkey (`amr=hwk`)** mediante **Yesode Identity**.
