# US-024: Reprogramar pedidos no entregados

Versión documental: V_1_0_0. Fecha: 2026-12-01, America/Lima. Rama: `feature/us-024-reprogramar-pedidos`, creada desde `main` (`18200bd`). Estado: implementado y verificado en el entorno local; pendiente de revisión del equipo y de su cierre en Jira.

Es **mantenimiento posterior al Sprint 4**: la historia salió como deuda del Sprint 3 y no formó parte de ningún sprint. Por eso su informe se guarda aquí y no se reabren los entregables del Sprint 4.

## 1. Historia y trazabilidad

| Elemento | Valor |
|---|---|
| Historia | HGR-43 · US-024 Reprogramar y replanificar pedidos no entregados |
| Origen | Deuda registrada al cerrar US-017 en el Sprint 3, vinculada con HGR-36 en Jira |
| Requisitos | RF-014 Actualizar el estado de una entrega (ruta feliz: entrega no completada) y RF-004 Consultar y gestionar pedidos |
| Puntos de historia y subtarea | Sin definir en el repositorio; los registra el equipo en Jira |
| Actor | Administrador y Operador / Técnico |

> Como **Operador o Administrador**, quiero **reprogramar un pedido que no se pudo entregar**, con una nueva ventana de entrega, para **volver a incluirlo en una ruta sin perder el registro del intento fallido**.

| Criterio | Implementación | Evidencia automatizada |
|---|---|---|
| Escenario 1: un pedido no entregado se reprograma con una ventana futura válida, vuelve a Pendiente y aparece como candidato de planificación | `PATCH /orders/:id/reschedule` y el panel «Reprogramar entrega» en el detalle del pedido | `order-reschedule.spec.ts`, `order-reschedule.integration.ts` (incluye `GET /planning/candidates`), `RescheduleOrderPanel.test.tsx`, E2E `order-reschedule.spec.ts` |
| Escenario 2: con una ventana pasada, invertida o fuera de horario, o un pedido que no está «No entregado», se rechaza con un mensaje claro y no cambia nada | Validación en el navegador y en el servidor (400 y 409) | Mismas pruebas |
| Trazabilidad: cada reprogramación conserva el intento, la causa, la ventana anterior y la nueva, quién y cuándo | Tabla `reprogramaciones_pedido`; sección «Reprogramaciones» del detalle del pedido y del Historial | `order-reschedule.integration.ts`, `history.spec.ts`, `HistoryPage.test.tsx` |
| Permisos: el Conductor no reprograma | `OrderConsultationGuard`, `JwtAuthGuard` y `RequestOriginGuard` | `order-reschedule.integration.ts` (403 a Conductor y Auditor, 401 sin sesión, 403 con origen ajeno) |

## 2. Decisiones del incremento

El equipo eligió las opciones recomendadas el 2026-12-01:

- **Quién reprograma.** Administrador y Operador / Técnico, los mismos roles que consultan y gestionan pedidos.
- **Estado nuevo `NO_ENTREGADO`.** Al registrar una entrega como «No entregada», el pedido pasa a «No entregado» si estaba Pendiente, En preparación o En ruta. Si ya estaba Entregado o Cancelado, no cambia. Antes de US-024 el pedido se quedaba en su estado anterior, con la ventana vencida y sin forma de volver a planificarse.
- **Reprogramar.** Se elige una fecha y un horario nuevos en America/Lima, dentro del horario de atención (7:00–13:00 y 14:00–20:00), que empiecen en el futuro. Las observaciones son opcionales. El pedido vuelve a Pendiente con la ventana nueva y aparece solo en «Preparar recorrido» de ese día.
- **Sin límite de intentos.** Cada reprogramación queda numerada (intento 1, 2…). Si el cliente ya no quiere el pedido, a mano solo se permite **cancelarlo**. Pasar a Pendiente exige reprogramar con una ventana nueva, nunca un cambio de estado suelto.
- **Una reprogramación por entrega fallida.** La reprogramación se asocia a la parada que falló, con índice único. Si dos personas reprograman a la vez, la segunda recibe 409.
- **Pedidos que fallaron antes de US-024.** La migración los pasa a «No entregado» si su última entrega vigente es `NO_ENTREGADA` y no están en otra ruta activa. Así también se pueden reprogramar.
- **Filtro del listado.** «Consultar pedidos» ya mostraba todos los estados en el filtro, pero el servidor solo aceptaba «Pendiente». Ahora acepta cualquier estado, incluido «No entregado», para encontrar los pedidos por reprogramar.

## 3. Cambios

### Base de datos

- Migración aditiva `202612010001_us024_reprogramar_pedidos`: tabla `reprogramaciones_pedido` con sus restricciones, claves foráneas e índices, y la actualización de los pedidos que ya habían fallado. Detalle en [Base de datos V_1_3_0](../../01%20Inicio/11.%20Base%20de%20datos%20V_1_3_0.md).

### Backend

- `order-status.ts`: estado `NO_ENTREGADO`; a mano solo admite pasar a `CANCELADO`.
- `order-window.ts`: validación compartida de la ventana de entrega (fin posterior al inicio y horario de atención), usada al registrar y al reprogramar.
- `PATCH /orders/:id/reschedule` (`RescheduleOrderDto`): bloquea el pedido (`FOR UPDATE`), comprueba que esté `NO_ENTREGADO` y que tenga una entrega fallida sin reprogramar, guarda la reprogramación y devuelve el pedido a `PENDIENTE` en una sola transacción.
- `GET /orders/:id` añade `reprogramaciones` y `ultimo_intento_fallido`.
- `driver-profile.service.ts`: una entrega `NO_ENTREGADA` deja el pedido en `NO_ENTREGADO`.
- `history.service.ts`: cada entrega del detalle incluye su `reprogramacion`, o `null`.

### Frontend

- `RescheduleOrderPanel`: formulario con la causa del último intento, nueva fecha, hora de inicio y de fin con AM/PM, y observaciones. Valida antes de enviar y muestra el mensaje del servidor si la reprogramación se rechaza.
- `OrderDetailPage`: muestra el panel en los pedidos «No entregado», solo ofrece «Cancelado» como cambio de estado manual y lista las reprogramaciones.
- Estado «No entregado» con su color en el listado y en el detalle; el historial indica «Reprogramada (intento N) para el…».
- Accesibilidad: etiquetas en todos los campos, errores enlazados con `aria-describedby`, foco en el primer campo con error y mensajes con `role="status"` y `role="alert"`. Sin desbordamiento horizontal a 390 px.

## 4. Verificaciones ejecutadas

| Comando o verificación | Resultado |
|---|---|
| Backend `tsc --noEmit`, `npm run lint` y `npm run build` | Aprobados |
| Backend `npm run test:coverage` | 673 pruebas aprobadas en 53 suites (38 nuevas o ampliadas); statements 91.9 %, branches 83.82 %, functions 87.21 %, lines 94.94 %. `orders.service.ts` con 100 % de líneas |
| Backend `npm run test:integration` (PostgreSQL 16 aislado en Docker, con las 14 migraciones aplicadas) | 170 pruebas aprobadas en 12 suites, incluida la nueva `order-reschedule.integration.ts` (6 pruebas: reprogramar y volver a ser candidato, intentos numerados, rechazos 400/404/409 sin cambios, permisos y origen, filtro y cancelación, actualización de pedidos anteriores por la migración) |
| Frontend `npm run typecheck`, `npm run lint` y `npm run build` | Aprobados |
| Frontend `vitest run --coverage` | 481 pruebas aprobadas en 48 archivos; statements 89.6 %, branches 83.71 %, functions 86.77 %, lines 93.75 % |
| E2E `order-reschedule.spec.ts` (`playwright.ci.config.ts`) | 4 de 4 en Chromium y en WebKit. Firefox no se puede lanzar en este equipo Windows; se ejecuta en GitHub Actions con `tests.yml` |
| E2E suite simulada completa en Chromium | 102 de 102, sin fallos en los specs anteriores |
| `npm audit --audit-level=high` | Sin cambios en los lockfiles; sigue el aviso de `picomatch` ya registrado en el Sprint 4 |

**Nota del entorno local:** con Node 26 las pruebas del frontend se ejecutaron con `NODE_OPTIONS=--localstorage-file=<archivo temporal>`, porque Node 26 deja `localStorage` sin definir. La CI usa Node 24.

## 5. Despliegue

Al fusionar la rama en `main`, `tests.yml` vuelve a correr todas las pruebas y, si quedan en verde, `deploy-production.yml` aplica la migración en la base de producción y publica la versión nueva en Render, sin pasos manuales.

## 6. Pendientes

- Revisión del equipo y cierre de HGR-43 en Jira, con sus puntos de historia.
- Validación manual en producción: registrar una entrega «No entregada», reprogramar el pedido y volver a planificarlo.

[← Volver al README principal](../../../README.md)
