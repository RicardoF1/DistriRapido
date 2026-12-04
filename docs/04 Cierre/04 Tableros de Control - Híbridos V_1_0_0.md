[⬅️ Volver al README Principal](../../README.md)

# Tableros de Control Híbridos (Hybrid Dashboards)

- **Proyecto:** DistriRapido · EcoRuta Huancayo (clave HGR en Jira) | **Frecuencia de Actualización:** por cierre de sprint; este tablero es el corte final del 2026-12-02 | **Versión:** 1.0.0

## 1. Justificación de Métricas (Principio Less is More)

- **Necesidades de los interesados:** el docente necesita ver el cumplimiento frente a la línea base; el equipo, qué quedó sin terminar y por qué; DistriRápido S.A.C. (organización beneficiaria del Acta), si el producto es utilizable.
- **Criterios de selección de KPIs:** solo métricas con fuente verificable (Git, Jira o GitHub Actions) y que lleven a una decisión: SPI, CPI y EV (predictivo), puntos por épica y flujo acumulado (adaptativo), cobertura y seguridad de dependencias (calidad). Se descartan commits y líneas de código, porque no miden valor.

## 2. Tabla Semáforo (RAG Chart) por Componente

**Supuesto del equipo (umbrales):** 🟢 ≥ 95 % de lo planificado; 🟡 entre 85 % y 95 %; 🔴 menos del 85 % o requisito obligatorio sin cumplir.

| Componente / Entregable | Enfoque (Predictivo/Adaptativo) | Estado (🟢 Verde / 🟡 Ámbar / 🔴 Rojo) | Observación / Umbral |
|---|---|---|---|
| Cronograma global | Predictivo | 🟡 Ámbar | SPI 0.890 |
| Costo global | Predictivo | 🟢 Verde | CPI 0.979 (97.9 %); AC S/ 15,788.45 frente a un BAC de S/ 17,379.09 |
| EP-01 Usuarios y acceso | Adaptativo | 🟢 Verde | 13 de 13 SP |
| EP-02 Pedidos y recursos | Adaptativo | 🟢 Verde | 26 de 26 SP |
| EP-03 Generación y optimización de rutas | Adaptativo | 🔴 Rojo | 23 de 36 SP (64 %): falta US-012 (algoritmo genético). Alternativa operativa en producción: hasta 3 rutas con heurísticas + OSRM. Mejora futura. |
| EP-04 Operación de entregas | Adaptativo | 🟢 Verde | 28 de 28 SP, con 15 días de retraso; US-024 añadida e integrada |
| EP-05 Sostenibilidad e indicadores | Adaptativo | 🟢 Verde | 10 de 10 SP |
| EP-06 Historial y trazabilidad | Adaptativo | 🟢 Verde | 5 de 5 SP |
| Cobertura de pruebas | Adaptativo | 🟢 Verde | Ramas 83.82 % y 83.71 %; mínimo 80 % |
| Seguridad de dependencias | Adaptativo | 🟢 Verde | 0 avisos altos sobre `60085ed`; máximo 0. Estuvo en rojo el 2026-12-02 por `ws`, hasta el [PR #40](https://github.com/RicardoF1/DistriRapido/pull/40). Quedan 31 moderados |
| Despliegue en Render | Predictivo | 🟢 Verde | Último deploy en verde el 2026-12-02 (`60085ed`) |

## 3. Gráficos de Desempeño Predictivo y Ágil

### 3.1 Tendencias de Variación y Valor Ganado (Líneas)

![Gráfico EVM](img/evm-pv-ev.svg)

**Interpretación:** el EV igualó al PV el 10/10 y el 30/10, quedó por debajo desde el 03/11 y cerró S/ 1,914.65 por debajo, el valor de US-012. El AC, con las horas estimadas por el equipo y sumadas al fin de cada sprint, quedó por debajo del EV desde el 09/10. Lo superó al sumar las 24 h de cierre: S/ 15,788.45 frente a S/ 15,464.44 (CPI 0.979).

### 3.2 Flujo Acumulado / Áreas Apiladas

![Flujo Acumulado](img/flujo-acumulado.svg)

**Interpretación:** la franja «Cerrado en Jira sin integrar» aparece el 09/10 con 26 SP y no llega a desaparecer, porque US-012 sigue sin código. La franja «Integrado sin cerrar en Jira» muestra el retraso administrativo: 23 SP esperaron del 30/10 al 07/11.

### 3.3 Relación Costo-Cronograma (SPI vs. CPI con tamaño CSI)

![Relación SPI vs. CPI](img/burbujas-spi-cpi.svg)

**Interpretación:** al 07/11 el proyecto iba atrasado, pero por debajo del costo (SPI 0.728, CPI 1.124). En el periodo final recuperó el retraso (SPI 2.000) a costa de más horas por punto (CPI 0.741). El acumulado al 02/12 queda con los dos índices por debajo de 1 (SPI 0.890, CPI 0.979, CSI 0.872): la desviación de cronograma, US-012, pesa más que la de costo.

### 3.4 Medidores de Estado (Gauges) / Gráficos de Barras

![Medidores y Barras](img/avance-epicas.svg)

![Velocidad por sprint](img/velocidad.svg)

**Interpretación:** cinco de las seis épicas están completas; toda la brecha está en EP-03. La velocidad media fue de 23 SP, con un máximo de 30 en el Sprint 4, cuyo trabajo se concentró en sus últimos días.

---

| Versión | Fecha | Cambio |
|---|---|---|
| V_1_0_0 | 2026-12-02 | Versión inicial. |
| V_1_0_0 (actualización) | 2026-12-03 | Semáforo de costo, línea de AC y gráfico de burbujas SPI frente a CPI con las horas del equipo; versión desplegada `60085ed`. |
| V_1_0_0 (actualización) | 2026-12-03 | Observación de EP-03: alternativa operativa en producción y algoritmo genético como mejora futura. |
| V_1_0_0 (actualización) | 2026-12-04 | Nombre del proyecto unificado: DistriRapido · EcoRuta Huancayo. |
