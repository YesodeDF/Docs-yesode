# <Título del Runbook>

- **Title:** `<Título del Runbook>`
- **Owner:** `<Responsable>`
- **Last validated (UTC):** `YYYY-MM-DD HH:MM UTC` *(o `Pending`)*
- **Status:** `Draft` | `Validated` | `Needs review`
- **Environment:** `Desktop` | `VM Local (yesode-ci-local-01)` | `Producción OCI (yesode-identity-01)` | `Release Agent OCI (yesode-release-agent-01)`
- **Prerequisites:** `<Prerrequisitos de acceso, permisos, herramientas>`
- **Expected output:** `<Salida esperada confirmando el éxito>`
- **Related ADRs and services:** `<ADRs, scripts y servicios relacionados>`

---

## Steps

### 1. Identificación del entorno (Solo lectura)
```bash
hostname && whoami && uname -m
```

### 2. Pasos operativos
> Indicar claramente dónde ejecutar cada comando y si es **solo lectura** o **modifica estado**.

---

## STOP conditions

- Hostname o arquitectura (`uname -m`) diferentes del entorno objetivo.
- Falta de validación independiente de fingerprint cuando se solicite.

---

## Troubleshooting

- `<Síntoma>` → `<Acción segura>`

---

## Recovery / rollback

- `<Procedimiento seguro de reversión sin debilitar controles>`
