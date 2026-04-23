import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { EstadosEnvioService } from './estados-envio.service';
import { CreateEstadoEnvioDto } from './dto/create-estado-envio.dto';
import { UpdateEstadoEnvioDto } from './dto/update-estado-envio.dto';

@ApiTags('Estados de Envío')
@Controller('estados-envio')
export class EstadosEnvioController {
  constructor(private readonly estadosEnvioService: EstadosEnvioService) {}

  @Post()
  @ApiOperation({ summary: 'Crear estado de envío' })
  create(@Body() dto: CreateEstadoEnvioDto) {
    return this.estadosEnvioService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar estados de envío' })
  findAll() {
    return this.estadosEnvioService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener estado por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.estadosEnvioService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar estado de envío' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEstadoEnvioDto) {
    return this.estadosEnvioService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar estado de envío' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.estadosEnvioService.remove(id);
  }
}
