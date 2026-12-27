# Read-Only Diagnostics (Health Checks)

- **Title:** `Read-Only Diagnostics (Health Checks)`
- **Owner:** `Filipe Nogueira`
- **Last validated (UTC):** `Pending`
- **Status:** `Draft`
- **Environment:** `OCI Production · OCI Release Agent · Local Hyper-V VM`
- **Prerequisites:** `Read-only SSH access to the target host`
- **Expected output:** `Health snapshot of OS, network, services, containers, and disk without modifying state`
- **Related ADRs and services:** `Identity, Shield, Messaging, Release Agent`

---

## General Rule
All commands below are **strictly read-only**. Always verify `hostname` and `uname -m` before running any diagnostics.

---

## Steps

### 1. OCI Production (`yesode-identity-01` — `aarch64`)
> **Where to run:** `ssh yesode-prod`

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

### 2. OCI Release Agent (`yesode-release-agent-01` — `x86_64`)
> **Where to run:** `ssh yesode-release` *(via Bastion tunnel)*

```bash
test "$(hostname)" = "yesode-release-agent-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
sudo -u yesode-release-agent \
  /opt/yesode/release-agent/venv/bin/yesode-release-agent \
  --config /etc/yesode/release-agent/projects.toml doctor
systemctl is-active yesode-release-launcher.socket
systemctl is-enabled yesode-release-agent.timer
free -h && df -h /
```

### 3. Local Hyper-V VM (`yesode-ci-local-01` — `x86_64`)
> **Where to run:** `ssh yesode-ci` or `vmconnect.exe`

```bash
test "$(hostname)" = "yesode-ci-local-01" && test "$(uname -m)" = "x86_64" || { echo "WRONG HOST"; exit 1; }
systemctl list-units --all 'actions.runner.*'
df -h / && free -h
sudo docker system df
sudo docker buildx ls
```

---

## STOP conditions & Troubleshooting

- **STOP** if any critical service is `inactive` or if `/` disk usage is above 85%.
- Do not run `docker system prune` or automatic restarts before collecting logs (`sudo docker logs --tail 100 <container>` or `journalctl`).
