[⬅️ Volver al README Principal](../../README.md)

# Reporte de Variación (Variance Report)

- **Proyecto:** DistriRapido · EcoRuta Huancayo (clave HGR en Jira) | **Periodo Reportado:** 2026-09-11 a 2026-12-02 | **Fecha de Corte:** 2026-12-02 | **Versión:** 1.0.0

## 1. Variación de Cronograma

| Métrica / Aspecto | Detalle |
|---|---|
| **Resultados Planificados** | 118 SP en seis épicas, con fin planificado en Jira: EP-01 25/09, EP-02 10/10, EP-03 27/10, EP-04 03/11, EP-05 17/11 y EP-06 24/11. PV al corte: S/ 17,379.09. |
| **Resultados Reales** | 105 SP integrados en `main`. Última integración: EP-01 02/10, EP-02 09/10, EP-03 30/10 (incompleta, 23 de 36 SP), EP-04 18/11, EP-05 19/11 y EP-06 19/11. EV al corte: S/ 15,464.44. |
| **Variación Obtenida** | SV = **−S/ 1,914.65**; SPI = **0.890**. En días: EP-01 +7, EP-02 −1, EP-03 sin completar, EP-04 +15, EP-05 +2 y EP-06 −5. Los 13 SP que faltan son US-012. |
| **Causa Raíz** | (1) El optimizador de US-012 no se construyó: el [diseño de rutas](../otros/superpowers/specs/2026-10-29-routing-osrm-design.md) exigía aprobar antes la función objetivo y los parámetros, y esa aprobación no consta. Según el equipo (2026-12-03), se priorizó OSRM como alternativa funcional por la complejidad del algoritmo genético y el tiempo disponible; el algoritmo queda como mejora futura. (2) El trabajo se concentró al final de los periodos: el 30/10 se integraron 36 SP, y entre el 18 y el 19/11, 30 SP. (3) Jira se actualizó tarde y en bloque, y no alertó de los retrasos (ver hallazgos V-01 a V-03). |
| **Respuesta Planificada** | Declarar US-012 como variación de alcance con EV = 0; usar Git como fuente del avance; actualizar Jira al fusionar cada PR; dejar US-012 como trabajo futuro con función objetivo acordada. |

## 2. Variación de Costo

| Métrica / Aspecto | Detalle |
|---|---|
| **Resultados Planificados** | BAC S/ 17,379.09: recursos humanos S/ 16,984.80 (520 h) e infraestructura S/ 394.29. Contingencia aparte: S/ 2,085.49. |
| **Resultados Reales** | AC S/ 15,788.45: 446 h del equipo valoradas con las tarifas del presupuesto (estimación retrospectiva de memoria, validada por los 5 integrantes el 2026-12-03) y S/ 0.00 en hosting, dominio y servicios externos (solo planes gratuitos). |
| **Variación Obtenida** | CV = **−S/ 324.01**; CPI = **0.979**; CSI = 0.872. Frente al presupuesto se usaron 74 h menos (446 de 520) y S/ 394.29 menos de infraestructura, pero la hora media costó S/ 35.40, frente a S/ 32.66 presupuestados. |
| **Causa Raíz** | De la falta de dato: no se registraron horas (0 registros de trabajo en los 31 elementos de Jira), aunque el presupuesto pedía comparar costos en cada sprint (sección 15). De la variación: el EV no incluye US-012 (S/ 1,914.65), mientras que el AC incluye horas sin valor ganado de la línea base, como US-024 y el cierre. Además, las horas de arquitectura y de pruebas se valoran con tarifas más altas que las de desarrollo. |
| **Respuesta Planificada** | Hecho el 2026-12-03: horas reconstruidas con el equipo y CV, CPI y EAC recalculados en el [reporte EVM](03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md). Para futuros proyectos: registrar horas por historia en Jira desde el Sprint 1. |

## 3. Variación de Calidad

| Métrica / Aspecto | Detalle |
|---|---|
| **Resultados Planificados (Métricas/Criterios)** | Cobertura de ramas ≥ 80 %; Quality Gate de SonarQube en OK; `npm audit` sin avisos altos; SUS ≥ 68; historias aceptadas según sus criterios. |
| **Resultados Reales (Defectos/Pruebas)** | Ramas 83.82 % (backend) y 83.71 % (frontend), con 673, 170 y 481 pruebas aprobadas al 2026-12-01. SonarQube OK el 2026-11-07 sobre `33e7601`, no sobre el código actual. Un aviso alto (`ws`) detectado y corregido el 2026-12-02 ([PR #40](https://github.com/RicardoF1/DistriRapido/pull/40)); quedan 0 altos y 31 moderados (7 en frontend y 24 en backend). SUS 72,0 con n = 10 (intervalo de confianza del 95 %: 61,2 a 82,8); El responsable de la prueba confirmó el entorno (Render) y la hora (2026-11-19, de 21:15 a 21:49); el CSV de respuestas no tiene marcas de hora. «DistriRapido checks», hasta antes del PR #40: 140 ejecuciones en verde y 52 fallidas. |
| **Variación Obtenida** | Cobertura: +3.82 y +3.71 puntos. SUS: +4,0 puntos, aunque el intervalo incluye valores por debajo de 68. Seguridad de dependencias: 0 avisos altos frente a 0, tras corregir `ws`. Aceptación: US-012 no cumple RF-010. El 27 % de las ejecuciones de «checks» falló (52 de 192). |
| **Causa Raíz** | Los fallos de «checks» se concentran en tres momentos: 10 en ramas de US-008 y US-009 el 09/10, 9 en ramas del Sprint 3 entre el 29 y el 30/10 y 20 en `main` entre el 06 y el 08/11 (hora de Lima), coincidiendo con integraciones agrupadas y el cierre del Sprint 3. No se analizó el motivo de cada fallo. En aceptación, la historia US-012 se cerró en Jira sin contrastar el código. |
| **Respuesta Planificada** | Actualizar `ws` en una rama aparte (hecho, PR #40); exigir la CI en verde antes de fusionar; añadir a la definición de terminado el enlace al PR y a la prueba de cada criterio. |

## 4. Hallazgos de trazabilidad entre Jira, Git y la documentación

| ID | Hallazgo verificado | Efecto | Respuesta |
|---|---|---|---|
| V-01 | US-010, US-011 y US-012 (26 SP) se cerraron a la vez en Jira el 2026-10-09 a las 13:50 y sin sprint. El código de US-010 y US-011 llegó a `main` el 30/10; el de US-012 no existe. | Jira adelantó 26 SP de avance. | EV según Git; US-012 = 0 de 13 SP. |
| V-02 | Cierre en bloque: Sprint 3 el 07/11 a las 22:31 (23 SP) y cerrado a las 22:32; Sprint 4 el 18/11 a las 18:04 (20 SP) y el 20/11 a las 18:29 (10 SP). | El burndown de Jira sale plano y cae al final. | Mover cada historia al fusionar su PR. |
| V-03 | US-004 y US-005 figuran resueltas el 2026-10-09, siete días después del cierre del Sprint 1 (02/10). | La velocidad del Sprint 1 no coincide con sus fechas de cierre. | Revisar el tablero antes de cerrar el sprint. |
| V-04 | US-006 y US-007 se cerraron en Jira el 09/10 a las 14:03; su [PR #7](https://github.com/RicardoF1/DistriRapido/pull/7) se fusionó a las 15:03. | Historia cerrada antes de integrarse. | Cerrar solo tras la fusión. |
| V-05 | La retrospectiva del Sprint 4 da por cumplido el 19/11 el cierre de US-022 y US-023; Jira lo registra el 20/11 a las 18:29. Jira las asigna a Rupay Chira y a Albornoz Quiliano; la retrospectiva indica que las implementó Flores Toribio. | Fecha y autoría incoherentes entre fuentes. | Registrar responsable y fecha reales en Jira. |
| V-06 | US-024 está en producción desde el 01/12, pero HGR-43 siguió en «Tareas por hacer» hasta el 03/12. | Durante dos días Jira no reflejó 5 SP entregados. | Cerrada el 2026-12-03 por Clinton Janampa, persona asignada (Finalizada). |

**Fuentes:** Jira HGR, consultado en solo lectura el 2026-12-02; Git y GitHub Actions del repositorio. No se pudo obtener el historial de cambios de Jira, así que las fechas son las de resolución.

---

| Versión | Fecha | Cambio |
|---|---|---|
| V_1_0_0 | 2026-12-02 | Versión inicial. |
| V_1_0_0 (actualización) | 2026-12-03 | Variación de costo con las horas del equipo; causa de US-012 y sesión SUS confirmadas por el equipo. |
| V_1_0_0 (actualización) | 2026-12-03 | HGR-43 cerrada en Jira el 2026-12-03 (hallazgo V-06). |
| V_1_0_0 (actualización) | 2026-12-04 | Nombre del proyecto unificado: DistriRapido · EcoRuta Huancayo. |
