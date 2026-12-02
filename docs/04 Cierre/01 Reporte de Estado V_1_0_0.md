[⬅️ Volver al README Principal](../../README.md)

# Reporte de Estado del Proyecto (Status Report)

- **Proyecto:** Huancayo GreenRoute Logistics (HGR) — Plataforma web con Algoritmo Genético para optimizar rutas sostenibles de última milla en Huancayo (sistema DistriRapido)
- **Fecha de Corte:** 2026-12-02 (periodo actual: 2026-11-08 a 2026-12-02; periodo anterior: hasta el cierre del Sprint 3, 2026-11-07)
- **Versión:** 1.0.0

## 1. Información de Alcance

- **Logros completados:** en el periodo se integraron en `main` las seis historias del Sprint 4 (US-018 a US-023, 30 SP) y US-024 (5 SP, [PR #38](https://github.com/RicardoF1/DistriRapido/pull/38), 2026-12-01). El sistema está desplegado en https://distrirapido.onrender.com. Acumulado: **105 de 118 SP** de la línea base integrados (89.0 %), frente a 75 SP al cierre del periodo anterior.
- **Cambios al alcance (adiciones, eliminaciones o modificaciones):**
  - **Adición:** US-024 «Reprogramar y replanificar pedidos no entregados» (HGR-43, 5 SP), originada como deuda del Sprint 3. El alcance pasa de 118 a 123 SP. No tiene presupuesto adicional, por lo que no modifica el BAC.
  - **No entregado:** US-012 «Optimizar rutas» (HGR-31, 13 SP). El código no contiene algoritmo genético ni selección automática de la mejor alternativa, aunque en Jira figura como Finalizada.
- **Información de calidad (defectos o incidentes detectados):** al 2026-12-01, 673 pruebas de backend, 170 de integración y 481 de frontend aprobadas ([informe US-024](../otros/soporte-sprint-04/07%20US-024%20Reprogramar%20pedidos%20no%20entregados%20V_1_0_0.md)). El 2026-12-02 se detectó con `npm audit` un aviso **alto** en `ws` (frontend, dependencia de desarrollo), corregido el mismo día con el [PR #40](https://github.com/RicardoF1/DistriRapido/pull/40). Sobre `fa9680b` quedan 0 avisos altos, 7 moderados en frontend y 24 en backend.

## 2. Información de Cronograma

- **Actividades/Hitos planificados pero no completados:** EP-03 (fin planificado 2026-10-27) queda en 23 de 36 SP por US-012. El cierre de HGR-43 en Jira sigue pendiente.
- **Causa raíz de las desviaciones:** el [diseño de rutas](../otros/superpowers/specs/2026-10-29-routing-osrm-design.md) exigía aprobar la función objetivo y los parámetros antes de habilitar el algoritmo genético, y esa aprobación no consta en el repositorio. De ahí se deduce que el trabajo avanzó con OSRM y heurísticas (causa por validar con el equipo). Además, las historias se integraron agrupadas al final de cada periodo.
- **Impacto en próximos hitos o en la ruta crítica:** no bloquea la demostración, porque la planificación funciona con órdenes heurísticos y métricas de OSRM. Sí impide acreditar el objetivo 6.2 del Acta (algoritmo genético).
- **Acciones correctivas o preventivas planificadas:** declarar US-012 como variación de alcance; cerrar HGR-43 en Jira (equipo). La corrección de `ws` ya está integrada ([PR #40](https://github.com/RicardoF1/DistriRapido/pull/40)).

## 3. Información de Costos

- **Fondos ejecutados en este periodo:** ⏳ PENDIENTE (faltan las horas reales por integrante y sprint, y confirmar el gasto en hosting y dominio). Como referencia, el valor ganado del periodo es S/ 4,418.41.
- **Causa raíz de la variación (mano de obra, materiales o estimaciones):** ⏳ PENDIENTE (depende del costo real). Hallazgo ya confirmado: el equipo no registró horas en Jira; los 31 elementos del proyecto tienen 0 registros de trabajo.
- **Impacto en el presupuesto general o reserva de contingencia:** ⏳ PENDIENTE (depende del costo real). La reserva de S/ 2,085.49 se controla aparte del BAC de S/ 17,379.09.
- **Acciones correctivas o preventivas planificadas:** reconstruir las horas con cada integrante, declarando que se recogen al cierre, y valorarlas con las tarifas del [presupuesto](../02%20Planificaci%C3%B3n/04%20Presupuesto%20del%20proyecto%20V_1_0_0.md).

## 4. Proyección (Look Ahead)

- **Logros/Entregables planificados para el próximo periodo (hasta el 2026-12-04):** siete documentos de cierre, versionado de documentos previos, video de 5 minutos y sustentación de 20 minutos.
- **Costos planificados para el próximo periodo:** S/ 0.00 en la línea base (el PV ya es el 100 % del BAC). Las horas de cierre se suman al costo real: ⏳ PENDIENTE.

## 5. Riesgos, Incidentes y Comentarios

- **Nuevos riesgos identificados:** el arranque en frío de Render durante la demostración (el plan gratuito duerme los servicios tras 15 minutos sin tráfico) y el bloqueo de la CI por avisos altos nuevos en dependencias, ya que `ci.yml` exige `npm audit --audit-level=high`. El caso de `ws` está corregido; el riesgo sigue, porque se publican avisos nuevos.
- **Nuevos incidentes (Issues) surgidos:** dos ejecuciones fallidas de «DistriRapido deploy» durante la puesta en marcha, corregidas con los PR [#33](https://github.com/RicardoF1/DistriRapido/pull/33) y [#34](https://github.com/RicardoF1/DistriRapido/pull/34).
- **Comentarios relevantes:** Jira informa 118 SP finalizados; el código respalda 105 de esos 118. Este cierre usa el código integrado en `main` como fuente del valor ganado.

---

| Versión | Fecha | Cambio |
|---|---|---|
| V_1_0_0 | 2026-12-02 | Versión inicial. |
