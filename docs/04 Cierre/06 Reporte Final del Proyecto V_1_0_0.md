[⬅️ Volver al README Principal](../../README.md)

# Reporte Final del Proyecto (Final Project Report)

- **Proyecto:** Huancayo GreenRoute Logistics (HGR) — sistema DistriRapido | **Fecha de Cierre:** 2026-12-04 (evaluación final prevista; datos al corte del 2026-12-02) | **Versión:** 1.0.0

## 1. Descripción General del Proyecto

Según el [Acta de Constitución](../01%20Inicio/02.%20Acta%20de%20Constituci%C3%B3n%20V_1_0_0.md), el proyecto busca una plataforma web con algoritmo genético para optimizar rutas sostenibles de última milla en Huancayo, para DistriRápido S.A.C. El resultado es un sistema web (React, NestJS, PostgreSQL y OSRM) que gestiona usuarios, pedidos, vehículos, conductores y disponibilidad; genera alternativas de recorrido; confirma y asigna rutas; y registra entregas, incidencias, sostenibilidad, indicadores e historial. Está desplegado en https://distrirapido.onrender.com. **No incluye el algoritmo genético.**

## 2. Resumen de Desempeño

### 2.1 Alcance (Predictivo y Adaptativo)

**Objetivos y criterios de éxito:** los del Acta (secciones 6 y 7).

| Criterio del Acta | Resultado | Evidencia de cumplimiento |
|---|---|---|
| MVP funcional y demostrable | Cumplido | Desplegado en Render; US-001 a US-011 y US-013 a US-024 en `main` |
| Pedidos, vehículos y conductores | Cumplido | PR #2, #5, #6 y #7 |
| Rutas mediante algoritmo genético | **No cumplido** | Sin optimizador en el código; `optimized: false` |
| Visualización en mapa | Cumplido | Leaflet con geometrías de OSRM |
| Indicadores logísticos y ambientales | Cumplido en parte | US-021 y US-022; no se compara el CO₂ con una ruta de referencia |
| 150 pedidos y 15 vehículos en ≤ 45 s | **No cumplido** | La planificación admite hasta 30 pedidos por recorrido |
| Re-optimización en menos de 30 s | **No cumplido** | US-024 reprograma pedidos, pero no re-optimiza rutas |
| Reducir la distancia ≥ 15 % y ≥ 90 % de entregas en ventana | No medido | Sin pruebas con esa métrica en el repositorio |
| Modo conductor PWA | Cumplido en parte | Panel web del conductor (US-016 a US-018); no es una PWA instalable |

- **Variaciones, causas y su impacto:**
  - *Trabajo adaptativo:* 105 de 118 SP integrados (89.0 %). US-012 (13 SP) no se entregó: no consta la aprobación de la función objetivo que exigía el diseño (causa por validar con el equipo). Se añadió US-024 (5 SP).
  - *Trabajo predictivo:* Acta, presupuesto, riesgos y documentos de inicio elaborados. No se emitieron un Plan de Gestión ni un cronograma como documentos propios; las fechas de las épicas en Jira hicieron de cronograma.
  - *Impacto:* el producto planifica con heurísticas, pero no acredita el objetivo de optimización que da título al proyecto.

### 2.2 Calidad

- **Requisitos y criterios de aceptación:** criterios BDD por historia, definición de terminado global y cobertura de ramas ≥ 80 %.
- **Resultados de verificación y validación:** 673 pruebas de backend, 170 de integración y 481 de frontend aprobadas al 2026-12-01; E2E en Chromium, Firefox y WebKit en GitHub Actions; SonarQube OK y axe sin violaciones en el Sprint 3 (2026-11-07). Evaluación SUS: 72,0 con n = 10 (intervalo de confianza del 95 %: 61,2 a 82,8); ⏳ PENDIENTE: el equipo verifica el entorno y la hora de la sesión.
- **Requisitos eximidos o variaciones:** RF-010 no cumplido; no consta una exención aprobada. No consta otra ejecución de SonarQube sobre el código final. El aviso alto de `ws` se corrigió el 2026-12-02 ([PR #40](https://github.com/RicardoF1/DistriRapido/pull/40)); quedan 31 avisos moderados de dependencias.

### 2.3 Cronograma

| Hito / Entrega | Enfoque | Fecha Planificada | Fecha Real | Variación / Impacto |
|---|---|---|---|---|
| EP-01 Usuarios y acceso | Adaptativo | 2026-09-25 | 2026-10-02 | +7 días |
| EP-02 Pedidos y recursos | Adaptativo | 2026-10-10 | 2026-10-09 | −1 día |
| EP-03 Generación y optimización | Adaptativo | 2026-10-27 | Incompleta (23 de 36 SP el 2026-10-30) | US-012 sin entregar |
| EP-04 Operación de entregas | Adaptativo | 2026-11-03 | 2026-11-18 | +15 días |
| EP-05 Sostenibilidad e indicadores | Adaptativo | 2026-11-17 | 2026-11-19 | +2 días |
| EP-06 Historial y trazabilidad | Adaptativo | 2026-11-24 | 2026-11-19 | −5 días |
| Cierre del Sprint 1 en Jira | Adaptativo | 2026-09-25 | 2026-10-02 | +7 días |
| Cierre del Sprint 2 en Jira | Adaptativo | 2026-10-14 | 2026-10-09 | −5 días |
| Cierre del Sprint 3 en Jira | Adaptativo | 2026-11-07 | 2026-11-07 | Fechas registradas al cierre, no al inicio |
| Cierre del Sprint 4 en Jira | Adaptativo | 2026-11-20 | 2026-11-30 | +10 días; el trabajo estaba integrado el 19/11 |
| Inspección 5, entorno en Render | Predictivo | 2026-11-20 | 2026-11-19 | −1 día, sin margen para estabilizar |

Las fechas reales de las épicas son las de la última integración en `main` de su línea base.

### 2.4 Costo

- **Presupuesto aprobado (y rango de tolerancia):** BAC de S/ 17,379.09 más S/ 2,085.49 de contingencia (12 %), total S/ 19,464.58. No se definió otro rango de tolerancia. El presupuesto empresarial del Acta (S/ 500,000) es una referencia de la consigna, no la línea base.
- **Costo final real del proyecto:** ⏳ PENDIENTE (horas reales, hosting y dominio).
- **Análisis de variaciones e impacto:** ⏳ PENDIENTE (ver el [reporte EVM](03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md)).

## 3. Resumen de Riesgos, Incidentes e Impedimentos

| ID / Descripción | Tipo (Riesgo/Incidente/Impedimento) | Impacto Real | Respuesta Aplicada |
|---|---|---|---|
| RSK-01 Dificultades con el algoritmo genético | Riesgo materializado | US-012 sin entregar (13 SP) | La contingencia prevista era una heurística temporal; US-011 ofrece órdenes heurísticos, pero el algoritmo no llegó después |
| RSK-09 Conflictos de integración | Riesgo materializado | Bloques y pruebas duplicados al integrar HGR-33 | Reconciliación manual y pruebas (Sprint 3) |
| RSK-14 Arranque en frío de Render (añadido al cierre) | Riesgo en seguimiento | El plan gratuito duerme cada servicio tras 15 minutos sin tráfico | Abrir la URL 5 minutos antes de cada demostración |
| RSK-13 Dependencias vulnerables (añadido al cierre) | Riesgo en seguimiento | Avisos altos en dependencias; el último, `ws`, el 02/12. Quedan 31 moderados | `npm audit` en la CI, PR #39 y PR #40 (`ws` 8.23.1) |
| S2-I02 Filtro que rechazaba «En preparación» | Impedimento | Consulta limitada de pedidos | El filtro acepta cualquier estado desde US-024 |
| S2-I06 Permiso de redistribución de datos del INEI | Impedimento | La cobertura privada no puede publicarse | Datos fuera de Git; permiso sin confirmar |
| Fallos del primer despliegue | Incidente | Dos ejecuciones de deploy en rojo | PR #33 y #34 |
| Jira actualizado tarde y en bloque | Incidente de gestión | Burndown sin valor diario | Hallazgos V-01 a V-06 del [Reporte de Variación](02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_0.md) |

## 4. Evaluación del Éxito y Cierre

- **Satisfacción de los interesados (Stakeholders):** la única medición disponible es la SUS (72,0; n = 10), aplicada a personas cercanas al equipo y no a usuarios operativos. Aceptación formal del cierre: ⏳ PENDIENTE (no hay acta ni encuesta).
- **Satisfacción y reconocimiento del equipo:** ⏳ PENDIENTE (depende del mood chart y de la reunión de cierre).
- **Transición operativa y cierre administrativo:** el despliegue es automático desde `main`, con [guía de despliegue](../otros/despliegue/Despliegue%20en%20Render%20V_1_1_0.md). Quedan por cerrar HGR-43 y las épicas EP-03 a EP-06, que siguen abiertas en Jira, y publicar la versión `v1.0.0-MVP`; el repositorio no tiene tags ni releases.

---

| Versión | Fecha | Cambio |
|---|---|---|
| V_1_0_0 | 2026-12-02 | Versión inicial. |
