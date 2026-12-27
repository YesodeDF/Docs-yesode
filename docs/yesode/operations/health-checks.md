# Diagnóstico Somente Leitura (Health Checks)

- **Title:** `Diagnóstico Somente Leitura (Health Checks)`
- **Owner:** `Filipe Nogueira`
- **Last validated (UTC):** `Pending`
- **Status:** `Draft`
- **Environment:** `Produção OCI · Release Agent OCI · VM Local Hyper-V`
- **Prerequisites:** `Acesso SSH somente leitura ao host alvo`
- **Expected output:** `Visão de saúde de SO, rede, serviços, containers e disco sem alterar estado`
- **Related ADRs and services:** `Identity, Shield, Messaging, Release Agent`

---

## Regra Geral
Todos os comandos abaixo são **exclusivamente de leitura**. Execute sempre a verificação de `hostname` e `uname -m` antes de qualquer diagnóstico.

---

## Steps

### 1. Produção OCI (`yesode-identity-01` — `aarch64`)
> **Onde executar:** `ssh yesode-prod`

```bash
test "$(hostname)" = "yesode-identity-01" && test "$(uname -m)" = "aarch64" || { echo "WRONG HOST"; exit 1; }
uptime
free -h
df -h /
sudo systemctl is-active ssh cloudflared docker
sudo docker ps --format 'table {{.Names}}\t{{.Status}}\t{{.Ports}}'
sudo ss -lnt
curl -fsS http://127.0.0.1:8081/health/ready && echo ""
curl -fsS http://127.0.0.1:8082/health/ready && echo ""
curl -fsS http://127.0.0.1:8084/health/ready && echo ""
curl -fsS http://127.0.0.1:8085/health/ready && echo ""
curl -fsS http://127.0.0.1:8090/health/ready && echo ""
```

### 2. Release Agent OCI (`yesode-release-agent-01` — `x86_64`)
> **Onde executar:** `ssh yesode-release` *(via túnel Bastion)*

```bash
test "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
sudo -u yesode-release-agent \
  /opt/yesode/release-agent/venv/bin/yesode-release-agent \
  --config /etc/yesode/release-agent/projects.toml doctor
systemctl is-active yesode-release-launcher.socket
systemctl is-enabled yesode-release-agent.timer
free -h && df -h /
```

### 3. VM Local Hyper-V (`yesode-ci-local-01` — `x86_64`)
> **Onde executar:** `ssh yesode-ci` ou `vmconnect.exe`

```bash
test "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
systemctl list-units --all 'actions.runner.*'
df -h / && free -h
sudo docker system df
sudo docker buildx ls
```

---

## STOP conditions & Troubleshooting

- **PARE** se qualquer serviço crítico estiver `inactive` ou se o disco `/` estiver acima de 85%.
- Não execute `docker system prune` ou reinícios automáticos antes de coletar logs (`sudo docker logs --tail 100 <container>` ou `journalctl`).
