[⬅️ Volver al README Principal](../../README.md)

# Reporte Final de Lecciones Aprendidas (Final Lessons Learned Report)

- **Proyecto:** Huancayo GreenRoute Logistics (HGR) — sistema DistriRapido | **Fecha de Reunión de Cierre:** ⏳ PENDIENTE (la confirma el equipo) | **Versión:** 1.0.0

Esta matriz se basa en las cuatro retrospectivas, los registros de impedimentos y los datos de Git y Jira al 2026-12-02. El equipo debe validarla en la reunión de cierre.

## 1. Matriz Consolidada de Aprendizajes

| Categoría de Gestión | Prácticas Efectivas (Qué mantener) | Oportunidades de Mejora (Qué evitar/ajustar) | Recomendación para Futuros Equipos |
|---|---|---|---|
| **Desempeño del Equipo (Dinámica ágil y general)** | Una rama y un PR por historia en el Sprint 4; informe técnico por historia. | La implementación de las seis historias del Sprint 4 recayó en un integrante. En Jira, US-022 y US-023 figuran a nombre de otras dos personas. | Asignar en Jira a quien implementa y exigir que al menos tres personas integren código en cada sprint. |
| **Evolución y Control del Alcance (Predictivo vs. Adaptativo)** | La deuda de entregas no realizadas se registró como HGR-43 y se entregó como US-024. | US-012 (13 SP) se marcó como Finalizada sin optimizador. El Acta siguió prometiendo el algoritmo genético sin un cambio aprobado. | Cerrar una historia solo con PR fusionado y prueba por criterio. Aprobar por escrito todo recorte de un objetivo del Acta. |
| **Desempeño e Integración del Cronograma Híbrido** | Las fechas de las épicas permitieron calcular el PV al cierre. | Cierre tardío y en bloque en Jira: 26 SP el 09/10, 23 SP el 07/11 y 30 SP entre el 18 y el 20/11. US-004 y US-005 se resolvieron 7 días después de cerrar el Sprint 1. | Mover cada historia el día en que se fusiona y comparar Jira con `main` una vez por semana. |
| **Gestión del Presupuesto y Costos** | Herramientas de código abierto y planes gratuitos; licencias presupuestadas en S/ 0.00. | No se registró ninguna hora en Jira, por lo que el costo real no se pudo controlar durante el proyecto. | Registrar horas por historia desde el Sprint 1 y calcular el CPI en cada cierre. |
| **Técnicas de Estimación (Velocidad, duración, recursos)** | Puntos de Fibonacci en las 24 historias; velocidad media de 23 SP. | La propuesta inicial del Sprint 1 sumaba 45 SP y se completaron 21. Las fechas administrativas de los sprints distorsionan la velocidad. Los enablers (70 SP) no se llevaron a Jira. | Dimensionar con la velocidad real del sprint anterior e incluir los enablers en el tablero. |
| **Procesos de Aseguramiento de Calidad** | Cobertura de ramas superior al 80 %, pruebas de integración con PostgreSQL aislado y E2E en tres navegadores. | Los E2E en la CI y el despliegue llegaron en los últimos días. El 27 % de las ejecuciones de «checks» falló. No consta que SonarQube se repitiera sobre el código final. | Tener CI completa y despliegue desde el Sprint 1, y usar en local la misma versión de Node que la CI (24). |
| **Involucramiento de Interesados (Stakeholders)** | Evaluación SUS con 10 participantes, que originó una mejora ya aplicada en el tipo de incidencia. | No hay actas de demostración ni aceptación formal de los Sprints 1 y 2. Los participantes de la SUS son cercanos al equipo. | Levantar un acta breve en cada revisión y probar con usuarios de una distribuidora. |
| **Gestión de Riesgos, Incidentes e Impedimentos** | RSK-01 anticipó la dificultad del algoritmo y previó una heurística temporal; US-011 ofrece órdenes heurísticos. | El contenido del registro de riesgos no cambió entre el 17/09 y la V_1_1_0 del 02/12, hecha al cierre. Los impedimentos de los Sprints 1 y 2 se reconstruyeron después, sin fechas ni responsables. | Revisar los riesgos en cada planificación y registrar los impedimentos el día en que aparecen. |

## 2. Conclusiones de la Retrospectiva de Cierre

A partir de los datos, pendientes de validación en la reunión de cierre:

1. **El código es la fuente del avance.** Jira informa 118 SP finalizados, pero `main` respalda 105 de ellos. Sin contrastarlos, el proyecto parecería completo.
2. **El mayor riesgo técnico se dejó para después.** El optimizador, que da nombre al proyecto, necesitaba un prototipo temprano y una función objetivo aprobada.
3. **La calidad automatizada fue el punto fuerte**, con pruebas en todos los niveles y despliegue continuo, aunque llegó tarde.
4. **Sin horas registradas no hay control de costos.** Reconstruirlas al cierre es menos fiable que anotarlas cada semana.

Conclusiones y acuerdos propios de la reunión de cierre: ⏳ PENDIENTE.

---

| Versión | Fecha | Cambio |
|---|---|---|
| V_1_0_0 | 2026-12-02 | Versión inicial. |
