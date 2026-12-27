# Yesode — Documentação Interna de Infraestrutura e Operações

**Classificação:** Internal / Restricted — Engenharia e Operações  
**Responsáveis:** Filipe Nogueira (engenharia/infraestrutura) · Davi Ribeiro (revisão e continuidade)  
**Última atualização:** 2026-12-27

Fonte única e versionada para operar os ambientes da Yesode com segurança, rastreabilidade e autonomia operacional — sem depender de históricos de chat ou configurações isoladas em estações individuais.

---

## Acesso Rápido

| Ambiente | Hostname | Arquitetura | Alias SSH | Runbook |
| :--- | :--- | :--- | :--- | :--- |
| **Produção OCI** | `yesode-identity-01` | `aarch64` (`linux/arm64`) | `ssh yesode-prod` | [production-oci.md](infrastructure/production-oci.md) |
| **Release Agent OCI** | `yesode-release-agent-01` | `x86_64` (`linux/amd64`) | `ssh yesode-release` *(túnel Bastion)* | [release-agent-oci.md](infrastructure/release-agent-oci.md) |
| **VM Build / CI Local** | `yesode-ci-local-01` | `x86_64` (`linux/amd64`) | `ssh yesode-ci` / `vmconnect.exe` | [local-ci-hyperv.md](infrastructure/local-ci-hyperv.md) |

---

## Paradas Obrigatórias de Segurança (STOP)

1. **Identifique o ambiente antes de qualquer ação:**
   - Produção OCI: `hostname` = `yesode-identity-01`, `uname -m` = `aarch64`
   - Release Agent OCI: `hostname` = `yesode-release-agent-01`, `uname -m` = `x86_64`
   - CI Local Hyper-V: `hostname` = `yesode-ci-local-01`, `uname -m` = `x86_64`
   - **PARE** imediatamente se `hostname` ou `uname -m` divergirem do esperado.
2. **Nunca armazene segredos aqui:** Nenhuma chave privada, senha, token, cookie de Cloudflare Access ou dump de `/etc/yesode/secrets` deve ser commitado.
3. **Nunca enfraqueça controles para contornar falhas:** Não abrir porta 22 pública, não habilitar autenticação por senha em produção, não desativar MFA e não usar `StrictHostKeyChecking=no`.

---

## Índice da Documentação

### Infraestrutura (`infrastructure/`)
- [overview.md](infrastructure/overview.md) — Inventário de hosts, papéis, topologia e diretórios operacionais
- [production-oci.md](infrastructure/production-oci.md) — VPS principal OCI (`yesode-identity-01`), Cloudflare Access + SSH e diagnóstico
- [release-agent-oci.md](infrastructure/release-agent-oci.md) — VPS dedicada (`yesode-release-agent-01`), OCI Bastion e validação do agente
- [local-ci-hyperv.md](infrastructure/local-ci-hyperv.md) — VM local Hyper-V (`yesode-ci-local-01`), criação, rede, SSH e runners
- [network.md](infrastructure/network.md) — DNS, Cloudflare Tunnel/Access, firewalls, switches Hyper-V e redes Docker

### Operações (`operations/`)
- [access-management.md](operations/access-management.md) — Onboarding de estação, chaves SSH, fingerprints e revogação
- [health-checks.md](operations/health-checks.md) — Diagnóstico somente leitura por ambiente
- [release-process.md](operations/release-process.md) — Guardas de host, fluxo manual ARM64, Release Agent e rollback
- [backup-restore.md](operations/backup-restore.md) — Scripts oficiais (`Identity` e `Messaging`), Restic/OCI e testes de restauração
- [incident-response.md](operations/incident-response.md) — Diagnóstico de falhas, perda de acesso e escalonamento

### Templates e Governança
- [templates/ssh-config.example](templates/ssh-config.example) — Modelo de `~/.ssh/config` sem material criptográfico
- [templates/runbook-template.md](templates/runbook-template.md) — Padrão obrigatório para novos runbooks
- [templates/access-validation.md](templates/access-validation.md) — Checklist de validação de acesso por operador/dispositivo
- [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md) — Plano oficial de implementação desta documentação
- [CHANGELOG.md](CHANGELOG.md) — Histórico de alterações e validações
