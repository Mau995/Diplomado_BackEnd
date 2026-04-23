import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { EnviosService } from './envios.service';
import { CreateEnvioDto } from './dto/create-envio.dto';
import { UpdateEnvioDto } from './dto/update-envio.dto';

@ApiTags('Envíos')
@Controller('envios')
export class EnviosController {
  constructor(private readonly enviosService: EnviosService) {}

  @Post()
  @ApiOperation({ summary: 'Crear envío' })
  create(@Body() dto: CreateEnvioDto) {
    return this.enviosService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los envíos' })
  findAll() {
    return this.enviosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener envío por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.enviosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar envío (cambiar estado, etc.)' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEnvioDto) {
    return this.enviosService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar envío' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.enviosService.remove(id);
  }
}
