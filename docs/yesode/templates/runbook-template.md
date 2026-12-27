# <Título do Runbook>

- **Title:** `<Título do Runbook>`
- **Owner:** `<Responsável>`
- **Last validated (UTC):** `YYYY-MM-DD HH:MM UTC` *(ou `Pending`)*
- **Status:** `Draft` | `Validated` | `Needs review`
- **Environment:** `Desktop` | `VM Local (yesode-ci-local-01)` | `Produção OCI (yesode-identity-01)` | `Release Agent OCI (yesode-release-agent-01)`
- **Prerequisites:** `<Pré-requisitos de acesso, permissões, ferramentas>`
- **Expected output:** `<Saída esperada confirmando sucesso>`
- **Related ADRs and services:** `<ADRs, scripts e serviços relacionados>`

---

## Steps

### 1. Identificação do ambiente (Somente leitura)
```bash
hostname && whoami && uname -m
```

### 2. Passos operacionais
> Indicar claramente onde executar cada comando e se ele é **somente leitura** ou **modifica estado**.

---

## STOP conditions

- Hostname ou arquitetura (`uname -m`) divergentes do ambiente alvo.
- Ausência de validação independente de fingerprint quando solicitada.

---

## Troubleshooting

- `<Sintoma>` → `<Ação segura>`

---

## Recovery / rollback

- `<Procedimento seguro de reversão sem enfraquecer controles>`
