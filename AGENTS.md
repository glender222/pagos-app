<!-- repo-hub:start -->
## Repo Hub

Este repo coordina su trabajo con Repo Hub (clave **PAY**). Antes de empezar una tarea:

1. Conecta el MCP de Repo Hub: `https://repo-hub.glendervargas.me/api/mcp`.
2. Llama a `get_onboarding` y luego a `get_item` del ítem en el que vas a trabajar.
3. Toma la tarea con `claim_task` antes de escribir código y márcala con `complete_task` al terminar.
4. Nombra tu rama con el ID del ítem (por ejemplo `feat/PAY-12-descripcion`).
5. Registra las decisiones de diseño con `record_decision`.

No edites a mano la rama `hub`: la escribe Repo Hub, un commit por acción.
<!-- repo-hub:end -->
