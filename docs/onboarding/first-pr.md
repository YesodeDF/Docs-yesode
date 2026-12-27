---
id: onboarding-first-pr
title: "Primeiro Pull Request Supervisionado"
section: onboarding
order: 20
defaultVisibility: internal
sensitiveOps: false
owner: "Filipe Nogueira"
status: Validated
lastValidatedUtc: "2026-12-27"
summary: "Passo a passo para abrir seu primeiro PR na Yesode seguindo Quality Gates, testes e revisão independente."
tags: [onboarding, git, pr, ci]
---

# Primeiro Pull Request Supervisionado

Na Yesode, a branch `main` é protegida: toda mudança entra por **Pull Request curto**, rastreável, testado e revisado por outro integrante humano (humanos e agentes de IA seguem os mesmos critérios).

## Fluxo padrão

1. **Crie uma branch temporária** com prefixo claro:
   - `feat/<escopo-curto>` — nova funcionalidade
   - `fix/<escopo-curto>` — correção de bug
   - `docs/<escopo-curto>` — documentação
   - `refactor/<escopo-curto>` — refatoração sem mudança de comportamento
2. **Implemente de forma coesa e mínima:**
   - Respeite as fronteiras do perfil do módulo (`Core`, `Lean` ou `Systems`).
   - Adicione testes automatizados para toda regra de negócio criada ou alterada.
   - Nunca inclua credenciais, tokens, chaves privadas ou dumps sensíveis (`SEC-001`).
3. **Use Conventional Commits em inglês:**
   ```text
   feat(docs): add search keyboard shortcut support
   fix(access): fail closed on malformed admin binding config
   docs(onboarding): clarify local setup prerequisites
   ```
4. **Rode as verificações locais antes do push:**
   - `typecheck` / build / testes unitários e de integração.
   - Para este portal (`Docs-yesode`): `npm run verify` (inclui `verify-bundle-isolation`).
5. **Abra o Pull Request** descrevendo:
   - **Problema / objetivo**
   - **O que mudou**
   - **Como foi verificado** (comandos e resultados reais)
   - **Riscos e plano de rollback** (quando aplicável)
6. **Revisão e merge:** Aguarde revisão independente e checks verdes antes do merge.
