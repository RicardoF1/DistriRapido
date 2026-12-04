[⬅️ Volver al README Principal](../../README.md)

# Reporte Final de Lecciones Aprendidas (Final Lessons Learned Report)

- **Proyecto:** DistriRapido · EcoRuta Huancayo (clave HGR en Jira) | **Fecha de Reunión de Cierre:** 2026-12-03, de 14:00 a 14:20, por Google Meet (5 integrantes) | **Versión:** 1.0.0

Esta matriz combina las cuatro retrospectivas, los registros de impedimentos y los datos de Git y Jira al 2026-12-02 con la retrospectiva final del equipo (marcada como *Retrospectiva final*), validada por los 5 integrantes el 2026-12-03 ([tabla completa](05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_0.md)).

## 1. Matriz Consolidada de Aprendizajes

| Categoría de Gestión | Prácticas Efectivas (Qué mantener) | Oportunidades de Mejora (Qué evitar/ajustar) | Recomendación para Futuros Equipos |
|---|---|---|---|
| **Desempeño del Equipo (Dinámica ágil y general)** | Una rama y un PR por historia en el Sprint 4; informe técnico por historia. *Retrospectiva final:* comunicación y trabajo colaborativo (Rosalyn); colaboración para resolver problemas técnicos (Carlos). | La implementación de las seis historias del Sprint 4 recayó en un integrante. En Jira, US-022 y US-023 figuran a nombre de otras dos personas. *Retrospectiva final:* distribución de la carga de trabajo (Carlos). | Asignar en Jira a quien implementa y exigir que al menos tres personas integren código en cada sprint. *Retrospectiva final:* asignar responsabilidades según las capacidades del equipo (Carlos). |
| **Evolución y Control del Alcance (Predictivo vs. Adaptativo)** | La deuda de entregas no realizadas se registró como HGR-43 y se entregó como US-024. *Retrospectiva final:* integración tecnológica y arquitectura del sistema (Clinton). | US-012 (13 SP) se marcó como Finalizada sin optimizador. El Acta siguió prometiendo el algoritmo genético sin un cambio aprobado hasta que se registró al cierre en su [V_1_1_0](../01%20Inicio/02.%20Acta%20de%20Constituci%C3%B3n%20V_1_1_0.md). | Cerrar una historia solo con PR fusionado y prueba por criterio. Aprobar por escrito todo recorte de un objetivo del Acta. *Retrospectiva final:* definir la arquitectura desde el primer sprint (Clinton). |
| **Desempeño e Integración del Cronograma Híbrido** | Las fechas de las épicas permitieron calcular el PV al cierre. | Cierre tardío y en bloque en Jira: 26 SP el 09/10, 23 SP el 07/11 y 30 SP entre el 18 y el 20/11. US-004 y US-005 se resolvieron 7 días después de cerrar el Sprint 1. *Retrospectiva final:* seguimiento oportuno de las actividades (Rosalyn). | Mover cada historia el día en que se fusiona y comparar Jira con `main` una vez por semana. *Retrospectiva final:* mantener reuniones periódicas (Rosalyn). |
| **Gestión del Presupuesto y Costos** | Herramientas de código abierto y planes gratuitos; licencias presupuestadas en S/ 0.00. | No se registró ninguna hora en Jira, por lo que el costo real no se pudo controlar durante el proyecto. Las 446 h se reconstruyeron de memoria al cierre. | Registrar horas por historia desde el Sprint 1 y calcular el CPI en cada cierre. |
| **Técnicas de Estimación (Velocidad, duración, recursos)** | Puntos de Fibonacci en las 24 historias; velocidad media de 23 SP. | La propuesta inicial del Sprint 1 sumaba 45 SP y se completaron 21. Las fechas administrativas de los sprints distorsionan la velocidad. Los enablers (70 SP) no se llevaron a Jira. *Retrospectiva final:* planificación de los tiempos de desarrollo (Clinton). | Dimensionar con la velocidad real del sprint anterior e incluir los enablers en el tablero. |
| **Procesos de Aseguramiento de Calidad** | Cobertura de ramas superior al 80 %, pruebas de integración con PostgreSQL aislado y E2E en tres navegadores. *Retrospectiva final:* implementación de funcionalidades y pruebas (Ricardo). | Los E2E en la CI y el despliegue llegaron en los últimos días. El 27 % de las ejecuciones de «checks» falló. No consta que SonarQube se repitiera sobre el código final. *Retrospectiva final:* cobertura de pruebas del sistema (Ricardo). | Tener CI completa y despliegue desde el Sprint 1, y usar en local la misma versión de Node que la CI (24). *Retrospectiva final:* realizar pruebas desde el inicio (Ricardo). |
| **Involucramiento de Interesados (Stakeholders)** | Evaluación SUS con 10 participantes, que originó una mejora ya aplicada en el tipo de incidencia. | No hay actas de demostración ni aceptación formal de los Sprints 1 y 2. Con n = 10, el intervalo de confianza de la SUS (61,2 a 82,8) no permite afirmar que la media supere 68. | Levantar un acta breve en cada revisión y probar con usuarios de una distribuidora. |
| **Gestión de Riesgos, Incidentes e Impedimentos** | RSK-01 anticipó la dificultad del algoritmo y previó una heurística temporal; US-011 ofrece órdenes heurísticos. *Retrospectiva final:* integración de los componentes (José). | El contenido del registro de riesgos no cambió entre el 17/09 y la V_1_1_0 del 02/12, hecha al cierre. Los impedimentos de los Sprints 1 y 2 se reconstruyeron después, sin fechas ni responsables. *Retrospectiva final:* coordinación de las dependencias técnicas (José). | Revisar los riesgos en cada planificación y registrar los impedimentos el día en que aparecen. *Retrospectiva final:* documentar los cambios continuamente (José). |

## 2. Conclusiones de la Retrospectiva de Cierre

A partir de los datos de Git, Jira y GitHub Actions:

1. **El código es la fuente del avance.** Jira informa 118 SP finalizados, pero `main` respalda 105 de ellos. Sin contrastarlos, el proyecto parecería completo.
2. **El mayor riesgo técnico se dejó para después.** El optimizador, que da nombre al proyecto, necesitaba un prototipo temprano y una función objetivo aprobada.
3. **La calidad automatizada fue el punto fuerte**, con pruebas en todos los niveles y despliegue continuo, aunque llegó tarde.
4. **Sin horas registradas no hay control de costos.** Reconstruirlas al cierre es menos fiable que anotarlas cada semana.

**Reunión de cierre:** realizada el 2026-12-03, de 14:00 a 14:20, por Google Meet. Asistieron Clinton Janampa, Rosalyn Rupay, Ricardo Flores, José Albornoz y Carlos Véliz. El equipo aceptó el PMV desplegado en https://distrirapido.onrender.com.

**Acuerdos:**

1. Cerrar HGR-43 en Jira el 2026-12-03, tras revisar las evidencias: [PR #38](https://github.com/RicardoF1/DistriRapido/pull/38), commit `05d7cdb` y despliegue del 2026-12-01. La cerró Clinton Janampa, persona asignada, ese mismo día.
2. Sustentación: Rosalyn Rupay expone la gestión y el cierre; Ricardo Flores hace la demostración; José Albornoz y Carlos Véliz explican la integración y las funcionalidades del sistema.
3. Ensayo final el 2026-12-03 a las 20:00, por Google Meet.
4. El video MP4 se sube el 2026-12-03 a `docs/05 Video proyecto`.

**Decisiones y aportes del equipo, validados el 2026-12-03:**

- US-012 se declara no cumplida: se priorizó OSRM como alternativa funcional por la complejidad del algoritmo genético y el tiempo disponible; el algoritmo queda como mejora futura.
- Recomendaciones para futuros equipos: definir la arquitectura desde el primer sprint, mantener reuniones periódicas, realizar pruebas desde el inicio, documentar los cambios continuamente y asignar responsabilidades según las capacidades del equipo.
- Satisfacción final media del equipo: 4.6 sobre 5.

---

| Versión | Fecha | Cambio |
|---|---|---|
| V_1_0_0 | 2026-12-02 | Versión inicial. |
| V_1_0_0 (actualización) | 2026-12-03 | Reunión de cierre realizada, aceptación del PMV, acuerdos, retrospectiva final del equipo en la matriz y decisiones del equipo. |
| V_1_0_0 (actualización) | 2026-12-03 | Acuerdo 1: HGR-43 cerrada por Clinton Janampa el 2026-12-03. |
| V_1_0_0 (actualización) | 2026-12-04 | Cambio de alcance registrado en el Acta V_1_1_0, conclusión de la SUS según su informe; nombre del proyecto unificado. |
