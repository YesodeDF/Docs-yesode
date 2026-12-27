# Resposta a Incidentes e Perda de Acesso

- **Title:** `Resposta a Incidentes e Perda de Acesso`
- **Owner:** `Filipe Nogueira · Davi Ribeiro`
- **Last validated (UTC):** `Pending`
- **Status:** `Draft`
- **Environment:** `Desktop, Cloudflare Access, OCI, Hyper-V`
- **Prerequisites:** `Acesso ao outro administrador ou ao console OCI autorizado`
- **Expected output:** `Diagnóstico seguro sem expor credenciais e restauração controlada do acesso/serviço`
- **Related ADRs and services:** `access-management.md · network.md · backup-restore.md`

---

## 1. Matriz de Sintomas e Ações Seguras

| Sintoma | Ação Segura |
| :--- | :--- |
| `ssh: Could not resolve hostname yesode-prod` | Verificar `~/.ssh/config` e rodar `ssh -G yesode-prod`. |
| `cloudflared` não encontrado | Instalar/verificar `PATH` e reabrir o PowerShell. |
| Falha de Cloudflare Access/MFA ou token expirado | Conferir relógio do sistema (`Get-Date` / `Get-Service W32Time`) — desvio de horário quebra tokens/certificados; reautenticar. |
| `Permission denied (publickey)` | Conferir `User`, `IdentityFile`, permissões `.ssh` (`0700`/`0600`) e cadastro do `.pub` no servidor. |
| Aviso `REMOTE HOST IDENTIFICATION HAS CHANGED` | **PARE.** Comparar `ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub` por canal confiável antes de atualizar `known_hosts`. |
| Timeout na VM local Hyper-V | Confirmar VM ligada, IP atual via `Get-VMNetworkAdapter` e switch ativo; usar `vmconnect.exe localhost yesode-ci-local-01`. |
| Falha de internet dentro da VM Hyper-V | Validar rota/DNS dentro da VM sem alterar a OCI. |
| Runner GitHub Actions offline | Verificar `systemctl status actions.runner.*` e se a pausa é intencional. |
| `permission denied` no Docker | Confirmar usuário/grupo `docker` e política `sudo`; **nunca** rodar `chmod 777` no socket. |
| Disco cheio | Inventariar consumo preservando volumes/backups antes de limpar. |

---

## 2. Diagnóstico Rápido no Windows (Sem Expor Segredos)

```powershell
Get-Date
Get-Service W32Time
Resolve-DnsName ssh-identity.yesode.com
ssh -v yesode-prod
```
*(Revisar qualquer saída de `-v` antes de compartilhar — nunca postar tokens, URLs de sessão ou chaves.)*

---

## 3. Escalonamento por Perda Total de Acesso

1. **Perda de acesso de um operador:** Acionar o segundo administrador (`Filipe` ↔ `Davi`) para validar/cadastrar nova chave pública seguindo [access-management.md](access-management.md).
2. **Indisponibilidade do Cloudflare Access / perda de ambos os acessos:** Utilizar recuperação formal via **console OCI autorizado** (console serial/bastion autorizado).
3. **Proibido:** Abrir porta 22 pública na Internet, habilitar autenticação por senha ou desabilitar MFA em produção.
