import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { EncomiendasService } from './encomiendas.service';
import { CreateEncomiendaDto } from './dto/create-encomienda.dto';
import { UpdateEncomiendaDto } from './dto/update-encomienda.dto';

@ApiTags('Encomiendas')
@Controller('encomiendas')
export class EncomiendasController {
  constructor(private readonly encomiendasService: EncomiendasService) {}

  @Post()
  @ApiOperation({ summary: 'Registrar encomienda' })
  create(@Body() dto: CreateEncomiendaDto) {
    return this.encomiendasService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las encomiendas' })
  findAll() {
    return this.encomiendasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener encomienda por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.encomiendasService.findOne(id);
  }

  @Get('codigo/:codigo')
  @ApiOperation({ summary: 'Buscar encomienda por código' })
  findByCodigo(@Param('codigo') codigo: string) {
    return this.encomiendasService.findByCodigo(codigo);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar encomienda' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEncomiendaDto) {
    return this.encomiendasService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar encomienda' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.encomiendasService.remove(id);
  }
}
