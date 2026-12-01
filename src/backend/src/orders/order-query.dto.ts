import { Transform, Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ORDER_PRIORITIES, PRODUCT_TYPES, RegisteredOrderDto } from './order.dto';
import { DEFAULT_PAGE_SIZE } from '../common/pagination';
import { ORDER_STATES } from './order-status';
export class OrderQueryDto {
  @ApiPropertyOptional({ description: 'Nombre de cliente, dirección o UUID exacto del pedido.', maxLength: 255 })
  @IsOptional() @Transform(({ value }: { value: unknown }) => typeof value === 'string' ? value.trim() : value) @IsString() @MaxLength(255) search?: string;
  @ApiPropertyOptional({ enum: ORDER_STATES }) @IsOptional() @IsIn(ORDER_STATES) estado?: string;
  @ApiPropertyOptional({ enum: ORDER_PRIORITIES }) @IsOptional() @IsIn(ORDER_PRIORITIES) prioridad?: string;
  @ApiPropertyOptional({ enum: PRODUCT_TYPES }) @IsOptional() @IsIn(PRODUCT_TYPES) tipo_producto?: string;
  @ApiPropertyOptional({ default: 1, minimum: 1, maximum: 100000 }) @Type(() => Number) @IsInt() @Min(1) @Max(100000) page = 1;
  @ApiPropertyOptional({ default: DEFAULT_PAGE_SIZE, minimum: 1, maximum: 100 }) @Type(() => Number) @IsInt() @Min(1) @Max(100) pageSize = DEFAULT_PAGE_SIZE;
}
export class OrderReadClientDto {
  @ApiProperty({ format: 'uuid' }) cliente_id!: string;
  @ApiProperty() nombre!: string;
  @ApiProperty({ type: String, nullable: true }) telefono!: string | null;
  @ApiProperty({ type: String, nullable: true }) email!: string | null;
  @ApiProperty() direccion!: string;
  @ApiProperty({ type: String, nullable: true }) referencia!: string | null;
  @ApiProperty({ type: String }) latitud!: string;
  @ApiProperty({ type: String }) longitud!: string;
  @ApiProperty() estado!: string;
}
/** US-024: último intento de entrega fallido del pedido. */
export class OrderFailedAttemptDto {
  @ApiProperty({ format: 'uuid' }) parada_id!: string;
  @ApiProperty({ format: 'uuid' }) ruta_id!: string;
  @ApiProperty() causa_no_entrega!: string;
  @ApiProperty({ format: 'date-time', type: String, nullable: true }) atendido_en!: Date | null;
}
/** US-024: reprogramación registrada sobre un intento fallido. */
export class OrderRescheduleDto {
  @ApiProperty({ format: 'uuid' }) reprogramacion_id!: string;
  @ApiProperty() intento!: number;
  @ApiProperty() causa_no_entrega!: string;
  @ApiProperty({ format: 'date-time' }) ventana_anterior_inicio!: Date;
  @ApiProperty({ format: 'date-time' }) ventana_anterior_fin!: Date;
  @ApiProperty({ format: 'date-time' }) ventana_nueva_inicio!: Date;
  @ApiProperty({ format: 'date-time' }) ventana_nueva_fin!: Date;
  @ApiProperty({ type: String, nullable: true }) observaciones!: string | null;
  @ApiProperty({ format: 'date-time' }) reprogramado_en!: Date;
  @ApiProperty({ type: String, nullable: true, description: 'Correo de quien reprogramó.' }) reprogramado_por!: string | null;
}
export class OrderReadDto extends RegisteredOrderDto {
  @ApiProperty({ type: OrderReadClientDto }) cliente!: OrderReadClientDto;
  @ApiProperty({ type: [OrderRescheduleDto], description: 'US-024: reprogramaciones en orden de intento.' }) reprogramaciones!: OrderRescheduleDto[];
  @ApiProperty({ type: OrderFailedAttemptDto, nullable: true, description: 'US-024: último intento fallido, o null si nunca falló.' }) ultimo_intento_fallido!: OrderFailedAttemptDto | null;
}
export class OrderPageDto {
  @ApiProperty({ type: [OrderReadDto] }) items!: OrderReadDto[];
  @ApiProperty() total!: number;
  @ApiProperty() page!: number;
  @ApiProperty() pageSize!: number;
}
