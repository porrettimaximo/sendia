# AGENTS.md — Arnés de Ingeniería SENDIA (IAMED)

## Fuente de verdad y memoria
- **Arquitectura y plan:** `docs/00_BLOQUES_DESARROLLO_Y_BRECHAS.pdf`
- **Dudas abiertas:** `docs/01_DUDAS_ABIERTAS_IAMED.pdf`
- **Memoria persistente:** usar **Engram** (`project: "migem"`) al iniciar sesiones (`mem_context` / `mem_search`) y al cerrar decisiones técnicas (`mem_save` / `mem_update`).

## Reglas de desarrollo
1. **Avance incremental:** especificar y validar un bloque/paso a la vez antes de implementar el siguiente.
2. **Contratos primero:** todo intercambio entre `gateway/`, `backend/`, `clinical-engine/` y `simulator/` debe respetar los esquemas en `contracts/`.
3. **Seguridad clínica en código:**
   - Nunca asociar un dispositivo BLE a un paciente de forma automática.
   - Nunca calcular scores clínicos con datos vencidos o faltantes sin marcarlo explícitamente.
   - Toda alerta generada debe incluir la explicación de los parámetros que la dispararon.
   - Nunca exponer ni commitear secretos, credenciales o datos reales de pacientes.
4. **Calidad:** todo módulo de lógica clínica o normalización debe incluir tests unitarios automatizados antes de darse por terminado.
