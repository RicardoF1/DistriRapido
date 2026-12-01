-- US-024 / HGR-43: reprogramar pedidos no entregados.
-- Migracion aditiva: crea la tabla de reprogramaciones y no elimina datos.
-- El nuevo estado de pedido NO_ENTREGADO no necesita cambio de esquema (pedidos.estado es VARCHAR sin CHECK).

CREATE TABLE "reprogramaciones_pedido" (
    "reprogramacion_id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "pedido_id" UUID NOT NULL,
    "parada_id" UUID NOT NULL,
    "intento" INTEGER NOT NULL,
    "causa_no_entrega" VARCHAR(255) NOT NULL,
    "ventana_anterior_inicio" TIMESTAMPTZ(6) NOT NULL,
    "ventana_anterior_fin" TIMESTAMPTZ(6) NOT NULL,
    "ventana_nueva_inicio" TIMESTAMPTZ(6) NOT NULL,
    "ventana_nueva_fin" TIMESTAMPTZ(6) NOT NULL,
    "observaciones" VARCHAR(500),
    "reprogramado_por" UUID NOT NULL,
    "reprogramado_en" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "reprogramaciones_pedido_pkey" PRIMARY KEY ("reprogramacion_id")
);

ALTER TABLE "reprogramaciones_pedido"
    ADD CONSTRAINT "chk_reprogramaciones_intento" CHECK ("intento" >= 1);

ALTER TABLE "reprogramaciones_pedido"
    ADD CONSTRAINT "chk_reprogramaciones_ventana_nueva" CHECK ("ventana_nueva_fin" > "ventana_nueva_inicio");

ALTER TABLE "reprogramaciones_pedido"
    ADD CONSTRAINT "chk_reprogramaciones_observaciones"
    CHECK ("observaciones" IS NULL OR char_length(trim("observaciones")) BETWEEN 1 AND 500);

ALTER TABLE "reprogramaciones_pedido"
    ADD CONSTRAINT "reprogramaciones_pedido_pedido_id_fkey"
    FOREIGN KEY ("pedido_id") REFERENCES "pedidos"("pedido_id")
    ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "reprogramaciones_pedido"
    ADD CONSTRAINT "reprogramaciones_pedido_parada_id_fkey"
    FOREIGN KEY ("parada_id") REFERENCES "paradas_ruta"("parada_id")
    ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "reprogramaciones_pedido"
    ADD CONSTRAINT "reprogramaciones_pedido_reprogramado_por_fkey"
    FOREIGN KEY ("reprogramado_por") REFERENCES "usuarios"("usuario_id")
    ON DELETE RESTRICT ON UPDATE CASCADE;

-- Un intento fallido se reprograma una sola vez, y los intentos de un pedido no se repiten.
CREATE UNIQUE INDEX "reprogramaciones_pedido_parada_id_key" ON "reprogramaciones_pedido"("parada_id");
CREATE UNIQUE INDEX "reprogramaciones_pedido_pedido_id_intento_key" ON "reprogramaciones_pedido"("pedido_id", "intento");
CREATE INDEX "idx_reprogramaciones_usuario" ON "reprogramaciones_pedido"("reprogramado_por");

-- Pedidos que ya quedaron sin entregar antes de US-024: su ultima entrega vigente es NO_ENTREGADA
-- y no estan en otra ruta activa. Pasan a NO_ENTREGADO para poder reprogramarlos.
UPDATE "pedidos" AS p
SET "estado" = 'NO_ENTREGADO'
WHERE p."estado" IN ('PENDIENTE', 'EN_PREPARACION', 'EN_RUTA')
  AND EXISTS (
    SELECT 1
    FROM "paradas_ruta" pr
    JOIN "rutas_versiones" rv ON rv."ruta_version_id" = pr."ruta_version_id"
    JOIN "rutas" r ON r."ruta_id" = rv."ruta_id"
    WHERE pr."pedido_id" = p."pedido_id"
      AND pr."estado_entrega" = 'NO_ENTREGADA'
      AND rv."numero" = r."current_version"
  )
  AND NOT EXISTS (
    SELECT 1
    FROM "paradas_ruta" pr
    JOIN "rutas_versiones" rv ON rv."ruta_version_id" = pr."ruta_version_id"
    JOIN "rutas" r ON r."ruta_id" = rv."ruta_id"
    WHERE pr."pedido_id" = p."pedido_id"
      AND pr."estado_entrega" = 'PENDIENTE'
      AND rv."numero" = r."current_version"
      AND r."estado" IN ('CONFIRMADA', 'ASIGNADA', 'EN_CURSO')
  );
