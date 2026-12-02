[⬅️ Volver al README Principal](../../README.md)

# Reporte de Análisis de Valor Ganado - EVM (Earned Value Analysis Report)

- **Proyecto:** Huancayo GreenRoute Logistics (HGR) — sistema DistriRapido | **Presupuesto hasta la Conclusión (BAC):** S/ 17,379.09 (contingencia de S/ 2,085.49 aparte) | **Estado General:** 🟡 retrasado en alcance (SPI 0.890); costo ⏳ PENDIENTE | **Versión:** 1.0.0

**Supuestos del equipo (método de EVM).** Corte: 2026-12-02. Periodo actual: 2026-11-08 a 2026-12-02. Periodo anterior: acumulado al 2026-11-07. El BAC se reparte entre los 118 SP de la línea base: 17,379.09 / 118 = **S/ 147.2804 por SP**. El PV se reconoce en la fecha de fin planificada de cada épica (regla 0/100) y el EV, cuando la historia está integrada en `main`.

## 1. Métricas de Desempeño EVM

| Métrica / Indicador | Periodo Actual | Acumulado Periodo Actual | Acumulado Periodo Anterior |
|---|---:|---:|---:|
| **Valor Planificado (PV)** | S/ 2,209.21 (15 SP) | S/ 17,379.09 (118 SP) | S/ 15,169.88 (103 SP) |
| **Valor Ganado (EV)** | S/ 4,418.41 (30 SP) | S/ 15,464.44 (105 SP) | S/ 11,046.03 (75 SP) |
| **Costo Real (AC)** | ⏳ PENDIENTE | ⏳ PENDIENTE | ⏳ PENDIENTE |
| **Variación del Cronograma (SV = EV - PV)** | +S/ 2,209.21 | −S/ 1,914.65 | −S/ 4,123.85 |
| **Variación del Costo (CV = EV - AC)** | ⏳ PENDIENTE | ⏳ PENDIENTE | ⏳ PENDIENTE |
| **Índice de Desempeño del Cronograma (SPI = EV / PV)** | 2.000 | 0.890 | 0.728 |
| **Índice de Desempeño del Costo (CPI = EV / AC)** | ⏳ PENDIENTE | ⏳ PENDIENTE | ⏳ PENDIENTE |

Los importes se calculan sin redondeos intermedios, por lo que puede haber diferencias de S/ 0.01.

## 2. Porcentajes de Avance Acumulado (Respecto al BAC)

- **Porcentaje Planificado (PV / BAC):** 100.00 %
- **Porcentaje Ganado (EV / BAC):** 88.98 %
- **Porcentaje Gastado (AC / BAC):** ⏳ PENDIENTE

## 3. Análisis de Desviaciones

- **Causa raíz de la variación del cronograma:** US-012 (13 SP) no tiene optimizador. El código ofrece tres órdenes de paradas (confirmado, ventana más próxima y vecino más cercano), que corresponden a US-011 y ya suman sus 8 SP. Las rutas se guardan con `optimized: false` y OSRM se usa con `/route`, que calcula un orden dado. RF-010 exige seleccionar una solución según criterios, y eso no existe.
- **Impacto en el cronograma:** faltan S/ 1,914.65 de valor, que corresponden exactamente a los 13 SP de US-012. El SPI subió de 0.728 a 0.890 porque el periodo actual recuperó los 28 SP de retraso acumulado salvo esos 13.
- **Causa raíz de la variación del costo:** ⏳ PENDIENTE (no se registraron horas durante el proyecto).
- **Impacto en el presupuesto:** ⏳ PENDIENTE.

## 4. Estimaciones a la Conclusión (EAC)

Con BAC = 17,379.09, EV = 15,464.44 y SPI = 0.8898, solo falta el AC:

- **Fórmula 1 (EAC = BAC / CPI):** ⏳ PENDIENTE
- **Fórmula 2 (EAC = BAC / (CPI × SPI)):** ⏳ PENDIENTE
- **Fórmula 3 (EAC = AC + [(BAC - EV) / (CPI × SPI)]):** ⏳ PENDIENTE
- **EAC Seleccionado, Justificación y Explicación:** ⏳ PENDIENTE (se elegirá al conocer el AC, según si el desempeño del costo y del cronograma afecta al trabajo restante).

## 5. Alcance del análisis y limitaciones

- **Solo historias de usuario.** Los 12 enablers del backlog inicial (70 SP) no están en Jira y quedan fuera del EVM.
- **US-024 (5 SP)** es alcance añadido sin presupuesto propio. No cambia el BAC ni entra en el EV de la línea base. Con ella, el avance físico sería 110 de 123 SP (89.43 %).
- **Todos los SP valen lo mismo.** El presupuesto está por roles, no por historias, así que el reparto por SP es una aproximación.
- **Fechas planificadas:** se usan las de las épicas en Jira; no existe un cronograma aprobado como documento propio.
- **US-015:** su código llegó a `main` el 30/10, pero la asignación desde la interfaz se habilitó el 06/11 (`7745ef3`). Ambas fechas caen en el periodo anterior, así que las cifras no cambian.
- **Jira frente a Git:** según Jira el EV sería el 100 % del BAC. Se descarta porque US-012 no está en el código (ver [Reporte de Variación](02%20Reporte%20de%20Variaci%C3%B3n%20V_1_0_0.md), V-01).

---

| Versión | Fecha | Cambio |
|---|---|---|
| V_1_0_0 | 2026-12-02 | Versión inicial. |
