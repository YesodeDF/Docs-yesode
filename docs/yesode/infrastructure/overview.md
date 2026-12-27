# Visão Geral da Infraestrutura Yesode

- **Title:** `Visão Geral da Infraestrutura Yesode`
- **Owner:** `Filipe Nogueira (revisão: Davi Ribeiro)`
- **Last validated (UTC):** `Pending (evidências históricas até 2026-12-24)`
- **Status:** `Draft`
- **Environment:** `Todos (OCI Produção, OCI Release Agent, Hyper-V Local)`
- **Prerequisites:** `Leitura autorizada do repositório interno`
- **Expected output:** `Identificação inequívoca dos três hosts, suas funções, arquiteturas e topologia`
- **Related ADRs and services:** `ADR-003, ADR-006, ADR-011, ADR-017 · Identity, Shield, Messaging, Release Agent`

---

## 1. Inventário Operacional

> **Atenção:** São **três máquinas distintas**. A VM local (`yesode-ci-local-01`) não hospeda o Release Agent oficial nem constitui redundância de produção da VPS Identity (`yesode-identity-01`).

| Atributo | Produção OCI | Release Agent OCI | Build / CI Local |
| :--- | :--- | :--- | :--- |
| **Nome** | `yesode-identity-01` | `yesode-release-agent-01` | `yesode-ci-local-01` |
| **Plataforma** | Oracle Cloud (São Paulo) | Oracle Cloud | Hyper-V (Desktop Windows de Filipe) |
| **SO observado** | Ubuntu 24.04.5 LTS | Ubuntu 22.04.5 LTS Minimal | Ubuntu 24.04.5 LTS |
| **Arquitetura** | `aarch64` (`linux/arm64`) | `x86_64` (`linux/amd64`) | `x86_64` (`linux/amd64`) |
| **Administração** | Cloudflare Access + Tunnel + SSH | OCI Bastion (SSH port forwarding) | SSH LAN / `vmconnect.exe` |
| **Endereço** | `ssh-identity.yesode.com` | IP privado histórico: `10.20.1.85` | DHCP LAN (histórico: `192.168.15.19`) |
| **Alias SSH** | `yesode-prod` | `yesode-release` *(exige túnel ativo)* | `yesode-ci` *(proposto)* |
| **Operador** | `filipe` (`davi` a validar) | `ubuntu` | `filipe` |
| **Serviço principal** | Identity, Shield e Messaging Fase 1 | `yesode-release-agent` | `yesode-runner` / build local |
| **Função** | Runtime e deploy de produção | Orquestração, validação e promoção de releases | Build, testes, desenvolvimento e contingência |

---

## 2. Topologia Atual e Objetivo

```mermaid
flowchart LR
    A["Administrador"]
    CF["Cloudflare Access + Tunnel"]
    B["OCI Bastion"]
    P["OCI: yesode-identity-01"]
    R["OCI: yesode-release-agent-01"]
    W["Desktop / Hyper-V"]
    V["yesode-ci-local-01"]
    GH["GitHub"]
    O["OCI Object Storage / GHCR"]
    A -->|"ssh yesode-prod"| CF --> P
    A -->|"Sessão SSH temporária"| B --> R
    W -->|"VMConnect / SSH LAN"| V
    GH -->|"CI e manifests existentes"| O
    V -.->|"Build local / contingência"| O
    O -->|"Artefatos candidatos"| R
    GH -.->|"Meta: merge dispara fluxo diretamente"| R
    R -.->|"Promoção verificada e aprovada"| P
```

### Diretriz de Calendário e Custos
- **Custo adicional inicial:** R$ 0/mês na OCI atual (teto de evolução: R$ 250/mês).
- **Objetivos iniciais de continuidade (sujeitos a validação):** SLO `99,5%`, RPO `1 hora`, RTO `4 horas`.
- **Release Agent:** Preservar a VPS dedicada até janeiro/2027; manter desenvolvimento e validação local na VM Hyper-V até lá.

---

## 3. Diretórios Operacionais Históricos (`yesode-identity-01`)

| Caminho | Finalidade |
| :--- | :--- |
| `/opt/yesode/infrastructure` | Infraestrutura e `compose.yaml` |
| `/opt/yesode/releases/identity` | Artefatos e manifests de release (`release.env`) |
| `/opt/yesode/scripts` | Scripts operacionais |
| `/opt/yesode/services/identity` | Definições e arquivos do serviço |
| `/etc/yesode/identity` | Configuração de produção |
| `/etc/yesode/secrets` | Segredos de runtime (acesso restrito `0400`) |
| `/etc/yesode/backup` | Configuração de backup |
| `/var/lib/yesode/identity` | Dados persistentes |
| `/var/backups/yesode` | Backups locais e evidências |

---

## Steps / STOP conditions / Troubleshooting / Recovery

- **Steps:** Consultar o runbook específico do host antes de qualquer conexão (`production-oci.md`, `release-agent-oci.md` ou `local-ci-hyperv.md`).
- **STOP conditions:** Divergência de `hostname` ou `uname -m`; ausência de validação do release ativo antes de executar scripts.
- **Troubleshooting / Recovery:** Consultar [operations/incident-response.md](../operations/incident-response.md).
