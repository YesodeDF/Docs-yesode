# Release Agent OCI — VPS Dedicada (`yesode-release-agent-01`)

- **Title:** `Release Agent OCI — VPS Dedicada (yesode-release-agent-01)`
- **Owner:** `Filipe Nogueira (revisão: Davi Ribeiro)`
- **Last validated (UTC):** `Pending (evidência histórica: 2026-12-22)`
- **Status:** `Draft`
- **Environment:** `Release Agent OCI (yesode-release-agent-01)`
- **Prerequisites:** `Acesso ao console OCI (Bastion YesodeReleaseBastion), chave ~/.ssh/yesode-release-agent autorizada`
- **Expected output:** `Shell autenticado com hostname yesode-release-agent-01, usuário ubuntu, arquitetura x86_64 e doctor: OK`
- **Related ADRs and services:** `YesodeDF/release-agent · YesodeDF/identity`

---

## 1. Inventário Histórico

| Campo | Valor histórico |
| :--- | :--- |
| Instância | `yesode-release-agent-01` (`VM.Standard.E2.1.Micro`, 1 GB RAM — confirmar no console) |
| Sistema / Arquitetura | Ubuntu 22.04.5 LTS Minimal · `x86_64` |
| Bastion / Compartment | `YesodeReleaseBastion` (`yesode-identity-staging` — confirmar localização efetiva) |
| IP privado / Porta | `10.20.1.85` · TCP `22` (túnel local: `127.0.0.1:2222`) |
| Usuário Linux / Serviço | `ubuntu` · conta de execução `yesode-release-agent` |

---

## Steps

### 1. Abrir túnel pelo OCI Bastion (Windows)
> **Onde executar:** PowerShell no desktop/notebook autorizado. *(Somente conexão/túnel)*

1. Copiar **somente a chave pública** para criar a sessão:
   ```powershell
   Get-Content "$HOME\.ssh\yesode-release-agent.pub" | Set-Clipboard
   ```
2. No console **OCI → Identity & Security → Bastion → `YesodeReleaseBastion` → Sessions → Create session**:
   - Tipo: **SSH port forwarding session** (`YesodeReleaseAdmin`)
   - Target IP: `10.20.1.85`, Porta: `22`, TTL até 180 minutos, colar chave pública.
3. Aguardar estado **Active**, copiar o comando SSH da sessão e abrir o túnel no **Terminal 1** (manter aberto):
   ```powershell
   ssh -i "$HOME\.ssh\yesode-release-agent" -o IdentitiesOnly=yes -o ExitOnForwardFailure=yes -o ServerAliveInterval=30 -N -L 127.0.0.1:2222:10.20.1.85:22 -p 22 SESSION_USER@BASTION_HOST
   ```
4. No **Terminal 2**, abrir o shell (ou usar `ssh yesode-release` de [templates/ssh-config.example](../templates/ssh-config.example)):
   ```powershell
   ssh -i "$HOME\.ssh\yesode-release-agent" -o IdentitiesOnly=yes -o ServerAliveInterval=30 -p 2222 ubuntu@127.0.0.1
   ```

### 2. Verificação de ambiente e política (Somente leitura)
> **Onde executar:** Dentro da VPS `yesode-release-agent-01`. *(Somente leitura)*

```bash
test "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
sudo -u yesode-release-agent \
  /opt/yesode/release-agent/venv/bin/yesode-release-agent \
  --config /etc/yesode/release-agent/projects.toml doctor
systemctl is-active yesode-release-launcher.socket
systemctl is-enabled yesode-release-agent.timer
sudo grep -E '^[[:space:]]*(promotion_mode|enable_controlled_dispatch|use_systemd_run)[[:space:]]*=' /etc/yesode/release-agent/projects.toml
free -h
df -h /
```

**Expected output (histórico 22/12/2026):** `doctor: OK`, socket `active`, timer `disabled`, `use_systemd_run = true`, `enable_controlled_dispatch = false`, `promotion_mode = "dry_run"`.

---

## STOP conditions

- **PARE** se `hostname != yesode-release-agent-01` ou `uname -m != x86_64`.
- **Não** ligar `yesode-release-agent.timer` nem alterar `promotion_mode` / `enable_controlled_dispatch` antes da homologação planejada para janeiro/2027.
- **Não** executar comandos do Release Agent na VPS `yesode-identity-01` nem na VM Hyper-V.

---

## Troubleshooting

- **Sessão expirada:** Criar nova sessão no Bastion (não reutilizar OCIDs antigos).
- **Porta `2222` ocupada:** Usar outra porta livre nos dois comandos sem encerrar processos desconhecidos.
- **Timeout:** Conferir sessão `Active`, allowlist do Bastion, IP privado e NSG/rota.
- **`Permission denied`:** Validar separadamente a chave da sessão Bastion e a chave do usuário `ubuntu`.

---

## Recovery / rollback

- Ao finalizar, encerrar primeiro o shell (`exit`), depois o túnel (`Ctrl+C`) e revogar a sessão no console OCI se não for mais necessária.
