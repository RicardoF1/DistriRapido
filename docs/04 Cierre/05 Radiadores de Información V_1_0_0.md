[⬅️ Volver al README Principal](../../README.md)

# Radiadores de Información (Information Radiators)

- **Proyecto:** DistriRapido · EcoRuta Huancayo (clave HGR en Jira) | **Marco Ágil Utilizado:** Scrum, con tablero en Jira, dentro de un enfoque híbrido con predominio adaptativo | **Versión:** 1.0.0

## 1. Burndown Chart (Trabajo Restante)

![Burndown Chart](img/burndown.svg)

**Análisis de velocidad y tasa de finalización:** la velocidad según Jira fue de 21, 18, 23 y 30 SP (media 23). Según Jira no queda trabajo; según `main` quedan 13 SP (US-012).

**Limitación:** el gráfico se reconstruyó con las fechas de resolución de Jira y las de integración en Git. Las historias se cerraron en bloque, por lo que las líneas bajan en escalones y no muestran el avance diario. La línea de `main` usa la fecha de fusión de cada PR en `main`, en hora de Lima; US-018 y US-019 se integraron el 12/11 con el [PR #16](https://github.com/RicardoF1/DistriRapido/pull/16).

### 1.1 Burndown por sprint: registro en Jira frente a avance real

Para cada sprint se muestran dos evidencias: la **captura real** del informe «Gráfica de trabajo pendiente en el sprint» de Jira (tomada el 2026-12-04, estimación en puntos de historia) y el **burndown y burnup reconstruidos** con la fecha en que cada historia se integró en `main`. En los gráficos reconstruidos, la línea azul es el avance real en `main`, la naranja el registro en Jira y la gris discontinua la línea ideal. El contraste explica los hallazgos V-02 a V-04 del [Reporte de Variación](02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_0.md).

#### Sprint 1 (11/09 – 25/09, 21 SP)

![Burndown de Jira, Sprint 1](img/jira-burndown-sprint-1.jpg)

![Avance real del Sprint 1](img/avance-real-sprint-1.png)

En Jira la línea empieza en 0 y sube a 21 SP el 13/09, cuando se estimaron las historias ya iniciado el sprint; por eso no hay línea guía útil. Queda plana hasta después del fin planificado y baja el 01/10 y el 02/10. El código confirma el retraso: US-001 a US-005 llegaron a `main` el 02/10 con el [PR #2](https://github.com/RicardoF1/DistriRapido/pull/2), una semana después del fin planificado.

#### Sprint 2 (07/10 – 14/10, 18 SP)

![Burndown de Jira, Sprint 2](img/jira-burndown-sprint-2.jpg)

![Avance real del Sprint 2](img/avance-real-sprint-2.png)

Jira y el código coinciden: los 18 SP se completaron el 09/10, tercer día del sprint (PR #5, #6 y #7), y el sprint se cerró ese mismo día. Los picos verticales de la captura de Jira (hasta 26 SP) son historias reabiertas, añadidas y retiradas del sprint en minutos durante la reorganización del tablero del 09/10.

#### Sprint 3 (15/10 – 07/11, 23 SP)

![Burndown de Jira, Sprint 3](img/jira-burndown-sprint-3.jpg)

![Avance real del Sprint 3](img/avance-real-sprint-3.png)

Es el caso más claro de cierre en bloque. En Jira el trabajo restante queda en 23 SP todo el sprint y cae a 0 el 07/11, en un minuto. En el código, US-013 a US-017 llegaron a `main` el 30/10 (PR #9, #11 y #12), ocho días antes; la interfaz de asignación de US-015 se completó el 06/11 (`7745ef3`). Durante una semana Jira no reflejó 23 SP terminados.

#### Sprint 4 (09/11 – 20/11, 30 SP)

![Burndown de Jira, Sprint 4](img/jira-burndown-sprint-4.jpg)

![Avance real del Sprint 4](img/avance-real-sprint-4.png)

En Jira la línea está en 0 casi todo el sprint porque las historias se añadieron después de iniciado: HGR-37 a HGR-40 el 18/11, con alta y cierre en el mismo minuto (pico de 20 SP), y HGR-41 y HGR-42 el 20/11 (pico de 10 SP). Sin alcance al inicio, Jira no dibuja línea guía. La marca de 5 SP posterior al fin corresponde a la corrección del 30/11: HGR-43 se registró con 5 SP y volvió al backlog antes del cierre administrativo del sprint. En el código el avance fue escalonado: US-018 y US-019 llegaron a `main` el 12/11 (PR #16), US-020 y US-021 el 18/11 (PR #22) y US-022 y US-023 el 19/11 (PR #31).

**Conclusión:** salvo en el Sprint 2, el burndown de Jira no sirvió como radiador diario, porque las historias se movieron a Finalizada al cierre y no al integrarse. El avance real existió y fue más temprano o más escalonado de lo que muestra Jira. Lección para futuros proyectos: estimar las historias antes de iniciar el sprint y moverlas en Jira al fusionar su PR.

## 2. Burnup Chart (Trabajo Completado y Cambios de Alcance)

![Burnup Chart](img/burnup.svg)

**Análisis de crecimiento de alcance vs. trabajo aceptado:** el alcance creció de 118 a 123 SP con US-024 (HGR-43), creada en Jira el 2026-11-07 como deuda del Sprint 3; sus 5 SP se registraron el 2026-11-30 y la historia se integró en `main` el 2026-12-01 ([PR #38](https://github.com/RicardoF1/DistriRapido/pull/38)). Al corte del 2026-12-02, `main` contiene 110 SP y Jira daba por finalizados 118, con US-012 incluida y US-024 no. Desde el cierre de HGR-43 en Jira, el 2026-12-03, Jira suma 123 SP finalizados, mientras que `main` respalda 110: la diferencia son los 13 SP de US-012.

Captura real del informe de Jira del Sprint 3, añadida al repositorio el 2026-11-07: el trabajo completado se mantiene en 0 hasta el 07/11 a las 22:31 y sube a 23 SP en un minuto. Confirma el cierre en bloque.

![Informe de trabajo completado del Sprint 3 en Jira](../otros/soporte-sprint-03/evidencias/jira/01-sprint-3-cerrado.png)

## 3. Task Board / Tablero Kanban

![Task Board](../02%20Planificaci%C3%B3n/Evidencia4_TableroScrum.png)

**Análisis de flujo y cuellos de botella identificados:** captura real del Sprint 1, publicada en [Artefactos Jira](../02%20Planificaci%C3%B3n/02%20Artefactos%20Jira%20V_1_1_0.md) el 2026-09-17: 2 historias en To Do, 2 en In Progress, 1 en In Review/QA y 0 en Done. El cuello de botella estuvo en el paso a Done: las historias terminadas esperaban al cierre del sprint para moverse (23 SP del 30/10 al 07/11).

## 4. Mood Chart (Estado de Ánimo del Equipo)

No se midió el estado de ánimo durante los sprints. Los valores son una estimación retrospectiva de memoria, validada por los 5 integrantes el 2026-12-03. Escala de 1 (peor) a 5 (mejor).

| Integrante / Rol | Sprint 1 | Sprint 2 | Sprint 3 | Sprint Final |
|---|---|---|---|---|
| Rupay Chira, Rosalyn Exkra — Líder / Scrum Master | 4 | 4 | 4 | 5 |
| Flores Toribio, Ricardo Miguel — Desarrollador | 4 | 3 | 4 | 5 |
| Janampa Navarro, Clinton — Desarrollador (DevOps y calidad) | 4 | 4 | 3 | 5 |
| Albornoz Quiliano, José Antonio — Desarrollador (calidad y usabilidad) | 4 | 4 | 3 | 4 |
| Veliz De La Cruz, Carlos Adrián — Desarrollador (calidad y usabilidad) | 4 | 3 | 4 | 5 |
| **Media del equipo** | **4.0** | **3.6** | **3.6** | **4.8** |

**Interpretación del clima laboral:** todos empezaron en 4. La media bajó a 3.6 en los Sprints 2 y 3, con dos integrantes en 3 en cada uno, y cerró en 4.8, su valor más alto. Nadie marcó menos de 3. Las bajadas coinciden con los cierres en bloque del 09/10 y del 07/11; no se registró su causa.

## 5. Tableros de Retrospectiva

- **Evidencia:** retrospectivas documentadas del [Sprint 1](../03%20Implementaci%C3%B3n/Sprint%2001/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md), [Sprint 2](../03%20Implementaci%C3%B3n/Sprint%2002/04%20Retrospectiva%20del%20Sprint%20V_1_1_0.md), [Sprint 3](../03%20Implementaci%C3%B3n/Sprint%2003/02%20Retrospectiva%20del%20Sprint%20V_1_1_0.md) y [Sprint 4](../03%20Implementaci%C3%B3n/Sprint%2004/02%20Retrospectiva%20del%20Sprint%20V_1_0_0.md). Las de los Sprints 1 y 2 se elaboraron a partir de evidencias y no acreditan una reunión. Retrospectiva final: respuestas de los 5 integrantes, validadas el 2026-12-03. La imagen es una tabla generada con esas respuestas, no la captura de una herramienta de retrospectiva.

![Retrospectiva](img/retrospectiva-final.svg)

- **Lo que funcionó bien:** integración mediante ramas y PR; pruebas automatizadas con cobertura de ramas superior al 80 %; informe técnico por historia en el Sprint 4. *Retrospectiva final:* integración tecnológica y arquitectura del sistema; comunicación y trabajo colaborativo; implementación de funcionalidades y pruebas; integración de los componentes; colaboración para resolver problemas técnicos.
- **Oportunidades de mejora:** actualizar Jira a diario; repartir la implementación, concentrada en un integrante en el Sprint 4; no acumular las integraciones al final. *Retrospectiva final:* planificación de los tiempos de desarrollo; seguimiento oportuno de las actividades; cobertura de pruebas del sistema; coordinación de las dependencias técnicas; distribución de la carga de trabajo.
- **Acciones implementadas:** E2E en tres navegadores con `tests.yml`; despliegue continuo con `deploy-production.yml`; roles del equipo en el README; US-024 para la deuda de entregas no realizadas.
- **Acciones acordadas en la retrospectiva final:** definir la arquitectura desde el primer sprint; mantener reuniones periódicas; realizar pruebas desde el inicio; documentar los cambios continuamente; asignar responsabilidades según las capacidades del equipo.

---

| Versión | Fecha | Cambio |
|---|---|---|
| V_1_0_0 | 2026-12-02 | Versión inicial. |
| V_1_0_0 (actualización) | 2026-12-03 | Mood chart y retrospectiva final con las respuestas del equipo (03/12), con imagen de la tabla. |
| V_1_0_0 (actualización) | 2026-12-04 | Sección 1.1: capturas reales del burndown de Jira de los Sprints 1 a 4, con burndown y burnup reconstruidos con las fechas de integración en `main`. En `burndown.svg` y `burnup.svg`, US-018 y US-019 pasan al 12/11 (PR #16). Análisis de alcance actualizado con las fechas de US-024 y el cierre de HGR-43. |
| V_1_0_0 (actualización) | 2026-12-04 | Nombre del proyecto unificado: DistriRapido · EcoRuta Huancayo. |
