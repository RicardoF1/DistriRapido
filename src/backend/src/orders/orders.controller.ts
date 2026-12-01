import { Body, Controller, Get, Header, Param, ParseUUIDPipe, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBadRequestResponse, ApiBearerAuth, ApiConflictResponse, ApiCookieAuth, ApiCreatedResponse, ApiForbiddenResponse, ApiNotFoundResponse, ApiOkResponse, ApiServiceUnavailableResponse, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { OrderConsultationGuard } from './order-consultation.guard';
import { OrderQueryDto, OrderReadDto, OrderPageDto } from './order-query.dto';
import { SkipThrottle } from '@nestjs/throttler';
import { JwtAuthGuard, type AuthRequest } from '../auth/jwt-auth.guard';
import { RequestOriginGuard } from '../common/request-origin';
import { OrderRegistrationGuard } from './order-registration.guard';
import { CreateOrderDto, RegisteredOrderDto, RescheduleOrderDto, UpdateOrderStatusDto } from './order.dto';
import { OrdersService } from './orders.service';
@ApiTags('Pedidos — US-004 / US-005 / US-024') @ApiBearerAuth() @ApiCookieAuth('session')
@ApiUnauthorizedResponse({ description: 'Sesión ausente, inválida o expirada.' })
@ApiForbiddenResponse({ description: 'Solo Administrador y Operador / Técnico; origen ajeno rechazado.' })
@UseGuards(JwtAuthGuard, RequestOriginGuard) @SkipThrottle()
@Controller('orders')
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}
  @Get() @UseGuards(OrderConsultationGuard) @Header('Cache-Control', 'no-store') @ApiOkResponse({ type: OrderPageDto }) @ApiBadRequestResponse()
  list(@Query() query: OrderQueryDto) { return this.orders.list(query); }
  @Get(':id') @UseGuards(OrderConsultationGuard) @Header('Cache-Control', 'no-store') @ApiOkResponse({ type: OrderReadDto }) @ApiBadRequestResponse() @ApiNotFoundResponse()
  get(@Param('id', ParseUUIDPipe) id: string) { return this.orders.get(id); }
  @Patch(':id/status') @UseGuards(OrderConsultationGuard) @Header('Cache-Control', 'no-store') @ApiOkResponse({ type: OrderReadDto }) @ApiBadRequestResponse() @ApiNotFoundResponse()
  updateStatus(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateOrderStatusDto) { return this.orders.updateStatus(id, dto.estado); }
  /** US-024: reprogramar un pedido NO_ENTREGADO (Administrador y Operador / Técnico). */
  @Patch(':id/reschedule') @UseGuards(OrderConsultationGuard) @Header('Cache-Control', 'no-store') @ApiOkResponse({ type: OrderReadDto })
  @ApiBadRequestResponse({ description: 'Ventana inválida, pasada o fuera del horario de atención; observaciones demasiado largas.' })
  @ApiNotFoundResponse() @ApiConflictResponse({ description: 'El pedido no está NO_ENTREGADO, no tiene un intento fallido pendiente o ya se reprogramó.' })
  reschedule(@Param('id', ParseUUIDPipe) id: string, @Body() dto: RescheduleOrderDto, @Req() req: AuthRequest) { return this.orders.reschedule(id, dto, req.user.usuario_id); }
  @Post() @UseGuards(OrderRegistrationGuard) @Header('Cache-Control', 'no-store') @ApiCreatedResponse({ type: RegisteredOrderDto })
  @ApiBadRequestResponse({ description: 'Campos obligatorios, formatos, precisión/rangos o punto fuera de cobertura, enumeraciones o ventana de entrega inválidos; atributos no permitidos.' })
  @ApiServiceUnavailableResponse({ description: 'Cobertura ausente, corrupta o incompatible; no se inicia transacción.' })
  create(@Body() dto: CreateOrderDto) { return this.orders.create(dto); }
}
