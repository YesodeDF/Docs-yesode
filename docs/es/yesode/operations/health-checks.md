# Diagnóstico de Solo Lectura (Health Checks)

- **Title:** `Diagnóstico de Solo Lectura (Health Checks)`
- **Owner:** `Filipe Nogueira`
- **Last validated (UTC):** `Pending`
- **Status:** `Draft`
- **Environment:** `Producción OCI · Release Agent OCI · VM Local Hyper-V`
- **Prerequisites:** `Acceso SSH de solo lectura al host objetivo`
- **Expected output:** `Visión de salud de SO, red, servicios, contenedores y disco sin alterar el estado`
- **Related ADRs and services:** `Identity, Shield, Messaging, Release Agent`

---

## Regla General
Todos los comandos siguientes son **exclusivamente de lectura**. Ejecuta siempre la verificación de `hostname` y `uname -m` antes de cualquier diagnóstico.

---

## Steps

### 1. Producción OCI (`yesode-identity-01` — `aarch64`)
> **Dónde ejecutar:** `ssh yesode-prod`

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
> **Dónde ejecutar:** `ssh yesode-release` *(mediante túnel Bastion)*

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
> **Dónde ejecutar:** `ssh yesode-ci` o `vmconnect.exe`

```bash
test "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
systemctl list-units --all 'actions.runner.*'
df -h / && free -h
sudo docker system df
sudo docker buildx ls
```

---

## STOP conditions & Troubleshooting

- **DETENTE** si algún servicio crítico está `inactive` o si el disco `/` supera el 85%.
- No ejecutar `docker system prune` ni reinicios automáticos antes de recopilar logs (`sudo docker logs --tail 100 <container>` o `journalctl`).
