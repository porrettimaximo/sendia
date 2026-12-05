# SENDIA

**SENDIA — Sistema de Evaluación y Navegación de Datos para Intervención Asistida**  
Copiloto clínico en tiempo real para detección temprana de deterioro, monitoreo multipaciente y guía de protocolos críticos.

## Estructura del monorepo

- `docs/` — Documentación de arquitectura, bloques de desarrollo ([00_BLOQUES_DESARROLLO_Y_BRECHAS.pdf](./docs/00_BLOQUES_DESARROLLO_Y_BRECHAS.pdf)) y dudas abiertas ([01_DUDAS_ABIERTAS_IAMED.pdf](./docs/01_DUDAS_ABIERTAS_IAMED.pdf)).
- `contracts/` — Esquemas compartidos de eventos clínicos normalizados (`LOINC + UCUM`) y tipos base.
- `gateway/` — Edge Gateway independiente en TypeScript / Node.js (adaptadores HL7/BLE/Wi-Fi, buffer local offline).
- `backend/` — Plataforma central en NestJS + PostgreSQL (particionamiento temporal).
- `clinical-engine/` — Motor determinista y explicable de scores y reglas clínicas (`NEWS2`, etc.).
- `simulator/` — Simulador de tramas HL7 y escenarios fisiológicos para desarrollo y entrenamiento.
- `mobile/` — Aplicación móvil en Flutter (Android / iOS).

## Límites de seguridad del proyecto

1. **Confirmación humana obligatoria:** el sistema no reemplaza al médico ni ejecuta acciones clínicas autónomas.
2. **Sin caja negra:** toda alerta o puntaje explica qué parámetros reales lo dispararon.
3. **Solo lectura sobre monitores:** nunca modifica configuraciones ni silencia alarmas físicas de forma remota.
