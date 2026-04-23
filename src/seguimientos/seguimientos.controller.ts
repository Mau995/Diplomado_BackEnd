import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { SeguimientosService } from './seguimientos.service';
import { CreateSeguimientoDto } from './dto/create-seguimiento.dto';
import { UpdateSeguimientoDto } from './dto/update-seguimiento.dto';

@ApiTags('Seguimientos')
@Controller('seguimientos')
export class SeguimientosController {
  constructor(private readonly seguimientosService: SeguimientosService) {}

  @Post()
  @ApiOperation({ summary: 'Registrar evento de seguimiento' })
  create(@Body() dto: CreateSeguimientoDto) {
    return this.seguimientosService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los seguimientos' })
  findAll() {
    return this.seguimientosService.findAll();
  }

  @Get('envio/:envioId')
  @ApiOperation({ summary: 'Historial de seguimiento de un envío' })
  findByEnvio(@Param('envioId', ParseIntPipe) envioId: number) {
    return this.seguimientosService.findByEnvio(envioId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener seguimiento por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.seguimientosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar seguimiento' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSeguimientoDto) {
    return this.seguimientosService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar seguimiento' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.seguimientosService.remove(id);
  }
}
