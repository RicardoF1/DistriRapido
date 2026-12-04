[⬅️ Volver al README Principal](../../README.md)

# Reporte de Análisis de Valor Ganado - EVM (Earned Value Analysis Report)

- **Proyecto:** DistriRapido · EcoRuta Huancayo (clave HGR en Jira) | **Presupuesto hasta la Conclusión (BAC):** S/ 17,379.09 (contingencia de S/ 2,085.49 aparte) | **Estado General:** 🟡 retrasado en alcance (SPI 0.890); costo ligeramente por encima del valor ganado (CPI 0.979) | **Versión:** 1.0.0

**Supuestos del equipo (método de EVM).** Corte: 2026-12-02. Periodo actual: 2026-11-08 a 2026-12-02. Periodo anterior: acumulado al 2026-11-07. El BAC se reparte entre los 118 SP de la línea base: 17,379.09 / 118 = **S/ 147.2804 por SP**. El PV se reconoce en la fecha de fin planificada de cada épica (regla 0/100) y el EV, cuando la historia está integrada en `main`.

**Costo real (AC).** Horas por integrante y sprint: estimación retrospectiva de memoria, validada por los 5 integrantes el 2026-12-03. Jira no tiene registros de trabajo. Se valoran con las tarifas del [presupuesto](../02%20Planificaci%C3%B3n/04%20Presupuesto%20del%20proyecto%20V_1_0_0.md) (sección 5.1). Hosting, dominio y servicios externos: S/ 0.00, porque solo se usaron planes gratuitos. El AC al 07/11 suma los Sprints 1 a 3; el del periodo actual, el Sprint 4 y el cierre.

Los roles declarados por el equipo no coinciden con los del presupuesto. Cada uno se asignó al rol cuya descripción (sección 5.2) corresponde a su especialidad: arquitectura a Software Architect, pruebas a QA Engineer, gestión a Project Manager / Scrum Master, e integración y soporte a Junior Developer, cuya descripción incluye la integración. Todas las horas de cada persona se valoran con una sola tarifa, porque no se registró cuántas dedicó a cada actividad.

| Integrante | Rol declarado | Rol del presupuesto (tarifa) | S1 | S2 | S3 | S4 | Cierre | Horas | Costo |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| Janampa Navarro, Clinton | Desarrollo y arquitectura | Software Architect (S/ 50.55) | 24 | 8 | 30 | 32 | 6 | 100 | S/ 5,055.00 |
| Rupay Chira, Rosalyn Exkra | Gestión y documentación | Project Manager / Scrum Master (S/ 40.44) | 20 | 6 | 24 | 26 | 5 | 81 | S/ 3,275.64 |
| Flores Toribio, Ricardo Miguel | Desarrollo y pruebas | QA Engineer (S/ 30.33) | 22 | 8 | 28 | 30 | 5 | 93 | S/ 2,820.69 |
| Albornoz Quiliano, José Antonio | Desarrollo e integración | Junior Developer (S/ 26.96) | 22 | 7 | 26 | 28 | 4 | 87 | S/ 2,345.52 |
| Veliz De La Cruz, Carlos Adrián | Desarrollo y soporte | Junior Developer (S/ 26.96) | 20 | 7 | 26 | 28 | 4 | 85 | S/ 2,291.60 |
| **Total horas** | | | **108** | **36** | **134** | **144** | **24** | **446** | **S/ 15,788.45** |
| **Costo por sprint** | | | S/ 3,821.58 | S/ 1,267.12 | S/ 4,738.22 | S/ 5,088.70 | S/ 872.83 | | |

**Sensibilidad.** Si los cuatro roles «Desarrollo y …» se valoraran como Junior Developer, el AC sería S/ 13,116.04 y el CPI 1.179. La asignación elegida es la más conservadora, porque no presenta el costo por debajo de lo que pudo ser.

## 1. Métricas de Desempeño EVM

| Métrica / Indicador | Periodo Actual | Acumulado Periodo Actual | Acumulado Periodo Anterior |
|---|---:|---:|---:|
| **Valor Planificado (PV)** | S/ 2,209.21 (15 SP) | S/ 17,379.09 (118 SP) | S/ 15,169.88 (103 SP) |
| **Valor Ganado (EV)** | S/ 4,418.41 (30 SP) | S/ 15,464.44 (105 SP) | S/ 11,046.03 (75 SP) |
| **Costo Real (AC)** | S/ 5,961.53 (168 h) | S/ 15,788.45 (446 h) | S/ 9,826.92 (278 h) |
| **Variación del Cronograma (SV = EV - PV)** | +S/ 2,209.21 | −S/ 1,914.65 | −S/ 4,123.85 |
| **Variación del Costo (CV = EV - AC)** | −S/ 1,543.12 | −S/ 324.01 | +S/ 1,219.11 |
| **Índice de Desempeño del Cronograma (SPI = EV / PV)** | 2.000 | 0.890 | 0.728 |
| **Índice de Desempeño del Costo (CPI = EV / AC)** | 0.741 | 0.979 | 1.124 |
| **Índice Costo-Cronograma (CSI = CPI × SPI)** | 1.482 | 0.872 | 0.818 |

Los importes se calculan sin redondeos intermedios, por lo que puede haber diferencias de S/ 0.01.

## 2. Porcentajes de Avance Acumulado (Respecto al BAC)

- **Porcentaje Planificado (PV / BAC):** 100.00 %
- **Porcentaje Ganado (EV / BAC):** 88.98 %
- **Porcentaje Gastado (AC / BAC):** 90.85 % (S/ 15,788.45 de S/ 17,379.09)

## 3. Análisis de Desviaciones

- **Causa raíz de la variación del cronograma:** US-012 (13 SP) no tiene optimizador. El código ofrece tres órdenes de paradas (confirmado, ventana más próxima y vecino más cercano), que corresponden a US-011 y ya suman sus 8 SP. Las rutas se guardan con `optimized: false` y OSRM se usa con `/route`, que calcula un orden dado. RF-010 exige seleccionar una solución según criterios, y eso no existe. Según el equipo (2026-12-03), se priorizó OSRM como alternativa funcional por la complejidad del algoritmo genético y el tiempo disponible; el algoritmo queda como mejora futura.
- **Impacto en el cronograma:** faltan S/ 1,914.65 de valor, que corresponden exactamente a los 13 SP de US-012. El SPI subió de 0.728 a 0.890 porque el periodo actual recuperó los 28 SP de retraso acumulado salvo esos 13.
- **Causa raíz de la variación del costo:** el CPI acumulado es 0.979: por cada sol gastado se obtuvieron S/ 0.98 de valor. El AC es menor que el BAC porque se usaron 446 h de las 520 presupuestadas y S/ 0 de infraestructura frente a S/ 394.29. Aun así, supera al EV, que no incluye US-012. El periodo actual tiene un CPI de 0.741: 168 h para 30 SP, con horas sin valor ganado de la línea base, como US-024 (alcance añadido) y el cierre. Al 07/11 el CPI era 1.124.
- **Impacto en el presupuesto:** al cierre, el costo real queda S/ 1,590.64 por debajo del BAC y no se usó la contingencia (S/ 2,085.49). Completar US-012 con el desempeño actual llevaría el costo a S/ 17,985.23 (EAC, fórmula 3), S/ 606.14 sobre el BAC y dentro de la reserva.

## 4. Estimaciones a la Conclusión (EAC)

Con BAC = 17,379.09, EV = 15,464.44, AC = 15,788.45, SPI = 0.8898 y CPI = 0.9795 (CPI × SPI = 0.8716):

- **Fórmula 1 (EAC = BAC / CPI):** 17,379.09 / 0.9795 = **S/ 17,743.22**
- **Fórmula 2 (EAC = BAC / (CPI × SPI)):** 17,379.09 / 0.8716 = **S/ 19,940.00**
- **Fórmula 3 (EAC = AC + [(BAC - EV) / (CPI × SPI)]):** 15,788.45 + 1,914.65 / 0.8716 = **S/ 17,985.23** (ETC S/ 2,196.78; VAC −S/ 606.14)
- **EAC Seleccionado, Justificación y Explicación:** **fórmula 3, S/ 17,985.23.** Parte del costo ya incurrido y solo proyecta lo que falta, US-012 (S/ 1,914.65 de valor). Lo proyecta con CPI × SPI porque es la historia más compleja y la que arrastra el retraso, así que es razonable esperar en ella la misma desviación de costo y cronograma. Las fórmulas 1 y 2 vuelven a proyectar todo el BAC, aunque el 89 % ya está hecho con costo conocido; la 2, además, aplica el retraso a ese trabajo terminado. Como el equipo dejó US-012 como mejora futura, el costo final del proyecto cerrado es el AC, S/ 15,788.45. La EAC indica cuánto costaría cumplir el alcance original.

## 5. Alcance del análisis y limitaciones

- **Solo historias de usuario.** Los 12 enablers del backlog inicial (70 SP) no están en Jira y quedan fuera del EVM.
- **US-024 (5 SP)** es alcance añadido sin presupuesto propio. No cambia el BAC ni entra en el EV de la línea base, pero sus horas sí están en el AC, que incluye todas las horas declaradas por el equipo. Con ella, el avance físico sería 110 de 123 SP (89.43 %).
- **Todos los SP valen lo mismo.** El presupuesto está por roles, no por historias, así que el reparto por SP es una aproximación.
- **Fechas planificadas:** se usan las de las épicas en Jira; no existe un cronograma aprobado como documento propio.
- **US-015:** su código llegó a `main` el 30/10, pero la asignación desde la interfaz se habilitó el 06/11 (`7745ef3`). Ambas fechas caen en el periodo anterior, así que las cifras no cambian.
- **Horas estimadas de memoria.** No hay un registro hecho durante el proyecto que respalde las horas, así que el AC, el CPI y la EAC comparten su incertidumbre.
- **Colaborador externo.** Luisalcedo97 aportó un commit puntual a `main` (`36f3ff9`, 2026-10-02, US-005). Es externo al equipo: no tiene horas en el AC y no cambia el EV, que se mide por historia integrada.
- **Jira frente a Git:** según Jira el EV sería el 100 % del BAC. Se descarta porque US-012 no está en el código (ver [Reporte de Variación](02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_0.md), V-01).

---

| Versión | Fecha | Cambio |
|---|---|---|
| V_1_0_0 | 2026-12-02 | Versión inicial. |
| V_1_0_0 (actualización) | 2026-12-03 | Costo real con las horas del equipo: AC, CV, CPI, CSI, porcentaje gastado y EAC. Causa de US-012 confirmada por el equipo. |
| V_1_0_0 (actualización) | 2026-12-04 | Nombre del proyecto unificado: DistriRapido · EcoRuta Huancayo. |
