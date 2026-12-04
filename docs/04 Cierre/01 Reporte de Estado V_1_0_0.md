[⬅️ Volver al README Principal](../../README.md)

# Reporte de Estado del Proyecto (Status Report)

- **Proyecto:** DistriRapido · EcoRuta Huancayo — Plataforma web con Algoritmo Genético para optimizar rutas sostenibles de última milla en Huancayo (clave HGR en Jira)
- **Fecha de Corte:** 2026-12-02 (periodo actual: 2026-11-08 a 2026-12-02; periodo anterior: hasta el cierre del Sprint 3, 2026-11-07)
- **Versión:** 1.0.0

## 1. Información de Alcance

- **Logros completados:** en el periodo se integraron en `main` las seis historias del Sprint 4 (US-018 a US-023, 30 SP) y US-024 (5 SP, [PR #38](https://github.com/RicardoF1/DistriRapido/pull/38), 2026-12-01). El sistema está desplegado en https://distrirapido.onrender.com. Acumulado: **105 de 118 SP** de la línea base integrados (89.0 %), frente a 75 SP al cierre del periodo anterior.
- **Cambios al alcance (adiciones, eliminaciones o modificaciones):**
  - **Adición:** US-024 «Reprogramar y replanificar pedidos no entregados» (HGR-43, 5 SP), originada como deuda del Sprint 3. El alcance pasa de 118 a 123 SP. No tiene presupuesto adicional, por lo que no modifica el BAC.
  - **No entregado:** US-012 «Optimizar rutas» (HGR-31, 13 SP). El código no contiene algoritmo genético ni selección automática de la mejor alternativa, aunque en Jira figura como Finalizada. El equipo la declaró no cumplida el 2026-12-03.
- **Información de calidad (defectos o incidentes detectados):** al 2026-12-01, 673 pruebas de backend, 170 de integración y 481 de frontend aprobadas ([informe US-024](../otros/soporte-sprint-04/07%20US-024%20Reprogramar%20pedidos%20no%20entregados%20V_1_0_0.md)). El 2026-12-02 se detectó con `npm audit` un aviso **alto** en `ws` (frontend, dependencia de desarrollo), corregido el mismo día con el [PR #40](https://github.com/RicardoF1/DistriRapido/pull/40). Sobre `fa9680b` quedan 0 avisos altos, 7 moderados en frontend y 24 en backend.

## 2. Información de Cronograma

- **Actividades/Hitos planificados pero no completados:** EP-03 (fin planificado 2026-10-27) queda en 23 de 36 SP por US-012. HGR-43 se cerró en Jira el 2026-12-03 (Finalizada).
- **Causa raíz de las desviaciones:** el [diseño de rutas](../otros/superpowers/specs/2026-10-29-routing-osrm-design.md) exigía aprobar la función objetivo y los parámetros antes de habilitar el algoritmo genético, y esa aprobación no consta en el repositorio. El equipo confirmó el 2026-12-03 que se priorizó OSRM como alternativa funcional por la complejidad del algoritmo genético y el tiempo disponible; el algoritmo queda como mejora futura. Además, las historias se integraron agrupadas al final de cada periodo.
- **Impacto en próximos hitos o en la ruta crítica:** no bloquea la demostración, porque la planificación funciona con órdenes heurísticos y métricas de OSRM. Sí impide acreditar el objetivo 6.2 del Acta (algoritmo genético).
- **Acciones correctivas o preventivas planificadas:** declarar US-012 como variación de alcance; cerrar HGR-43 en Jira (hecho: cerrada el 2026-12-03 por Clinton Janampa, persona asignada). La corrección de `ws` ya está integrada ([PR #40](https://github.com/RicardoF1/DistriRapido/pull/40)).

## 3. Información de Costos

- **Fondos ejecutados en este periodo:** S/ 5,961.53: 168 h (144 h del Sprint 4 y 24 h de cierre) valoradas con las tarifas del presupuesto, y S/ 0.00 en hosting, dominio y servicios externos. Las horas son una estimación retrospectiva de memoria, validada por los 5 integrantes el 2026-12-03; Jira no tiene registros de trabajo. El valor ganado del periodo es S/ 4,418.41.
- **Causa raíz de la variación (mano de obra, materiales o estimaciones):** mano de obra. El CPI del periodo es 0.741: se recuperaron 30 SP de retraso (SPI 2.000), pero el AC del periodo incluye horas sin valor ganado de la línea base, como US-024 (alcance añadido) y las 24 h de cierre. Hallazgo ya confirmado: el equipo no registró horas en Jira; los 31 elementos del proyecto tienen 0 registros de trabajo.
- **Impacto en el presupuesto general o reserva de contingencia:** acumulado AC S/ 15,788.45, CV −S/ 324.01 y CPI 0.979. Al cierre no se usa la reserva de S/ 2,085.49, que se controla aparte del BAC de S/ 17,379.09. Completar US-012 con el desempeño actual costaría S/ 17,985.23 (EAC): S/ 606.14 sobre el BAC, dentro de la reserva.
- **Acciones correctivas o preventivas planificadas:** hecho el 2026-12-03: horas reconstruidas con los 5 integrantes y valoradas con las tarifas del [presupuesto](../02%20Planificaci%C3%B3n/04%20Presupuesto%20del%20proyecto%20V_1_0_0.md); la asignación de roles está en el [reporte EVM](03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md). En adelante, registrar horas por historia en Jira.

## 4. Proyección (Look Ahead)

- **Logros/Entregables planificados para el próximo periodo (hasta el 2026-12-04):** siete documentos de cierre, versionado de documentos previos, video de 5 minutos (entregado el 2026-12-04) y sustentación de 20 minutos.
- **Costos planificados para el próximo periodo:** S/ 0.00 en la línea base (el PV ya es el 100 % del BAC). Las 24 h de cierre declaradas por el equipo ya están en el AC.

## 5. Riesgos, Incidentes y Comentarios

- **Nuevos riesgos identificados:** el arranque en frío de Render durante la demostración (el plan gratuito duerme los servicios tras 15 minutos sin tráfico) y el bloqueo de la CI por avisos altos nuevos en dependencias, ya que `ci.yml` exige `npm audit --audit-level=high`. El caso de `ws` está corregido; el riesgo sigue, porque se publican avisos nuevos.
- **Nuevos incidentes (Issues) surgidos:** dos ejecuciones fallidas de «DistriRapido deploy» durante la puesta en marcha, corregidas con los PR [#33](https://github.com/RicardoF1/DistriRapido/pull/33) y [#34](https://github.com/RicardoF1/DistriRapido/pull/34).
- **Comentarios relevantes:** Jira informa 118 SP finalizados; el código respalda 105 de esos 118. Este cierre usa el código integrado en `main` como fuente del valor ganado.

---

| Versión | Fecha | Cambio |
|---|---|---|
| V_1_0_0 | 2026-12-02 | Versión inicial. |
| V_1_0_0 (actualización) | 2026-12-03 | Costos del periodo con las horas del equipo; causa de US-012 confirmada por el equipo; responsable del cierre de HGR-43. |
| V_1_0_0 (actualización) | 2026-12-03 | HGR-43 cerrada en Jira el 2026-12-03. |
| V_1_0_0 (actualización) | 2026-12-03 | Video del proyecto entregado el 2026-12-03. |
| V_1_0_0 (actualización) | 2026-12-04 | Nombre del proyecto unificado: DistriRapido · EcoRuta Huancayo. |
| V_1_0_0 (actualización) | 2026-12-04 | Video del proyecto reemplazado y entregado el 2026-12-04. |
