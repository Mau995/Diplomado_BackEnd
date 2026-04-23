import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { TiposPaqueteService } from './tipos-paquete.service';
import { CreateTipoPaqueteDto } from './dto/create-tipo-paquete.dto';
import { UpdateTipoPaqueteDto } from './dto/update-tipo-paquete.dto';

@ApiTags('Tipos de Paquete')
@Controller('tipos-paquete')
export class TiposPaqueteController {
  constructor(private readonly tiposPaqueteService: TiposPaqueteService) {}

  @Post()
  @ApiOperation({ summary: 'Crear tipo de paquete' })
  create(@Body() dto: CreateTipoPaqueteDto) {
    return this.tiposPaqueteService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar tipos de paquete' })
  findAll() {
    return this.tiposPaqueteService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener tipo de paquete por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tiposPaqueteService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar tipo de paquete' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTipoPaqueteDto) {
    return this.tiposPaqueteService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar tipo de paquete' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.tiposPaqueteService.remove(id);
  }
}
