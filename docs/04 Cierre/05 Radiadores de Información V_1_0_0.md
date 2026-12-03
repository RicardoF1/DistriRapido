[⬅️ Volver al README Principal](../../README.md)

# Radiadores de Información (Information Radiators)

- **Proyecto:** Huancayo GreenRoute Logistics (HGR) — sistema DistriRapido | **Marco Ágil Utilizado:** Scrum, con tablero en Jira, dentro de un enfoque híbrido con predominio adaptativo | **Versión:** 1.0.0

## 1. Burndown Chart (Trabajo Restante)

![Burndown Chart](img/burndown.svg)

**Análisis de velocidad y tasa de finalización:** la velocidad según Jira fue de 21, 18, 23 y 30 SP (media 23). Según Jira no queda trabajo; según `main` quedan 13 SP (US-012).

**Limitación:** el gráfico se reconstruyó con las fechas de resolución de Jira y las de integración en Git. Las historias se cerraron en bloque, por lo que las líneas bajan en escalones y no muestran el avance diario.

## 2. Burnup Chart (Trabajo Completado y Cambios de Alcance)

![Burnup Chart](img/burnup.svg)

**Análisis de crecimiento de alcance vs. trabajo aceptado:** el alcance creció de 118 a 123 SP el 2026-11-07, con US-024. `main` contiene 110 SP y Jira da por finalizados 118, con US-012 incluida y US-024 no.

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
