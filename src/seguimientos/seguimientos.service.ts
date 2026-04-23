import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seguimiento } from './entities/seguimiento.entity';
import { CreateSeguimientoDto } from './dto/create-seguimiento.dto';
import { UpdateSeguimientoDto } from './dto/update-seguimiento.dto';

@Injectable()
export class SeguimientosService {
  constructor(
    @InjectRepository(Seguimiento)
    private readonly seguimientoRepo: Repository<Seguimiento>,
  ) {}

  create(dto: CreateSeguimientoDto) {
    const seguimiento = this.seguimientoRepo.create(dto);
    return this.seguimientoRepo.save(seguimiento);
  }

  findAll() {
    return this.seguimientoRepo.find({
      relations: ['envio', 'estado'],
    });
  }

  async findOne(id: number) {
    const seguimiento = await this.seguimientoRepo.findOne({
      where: { id },
      relations: ['envio', 'estado'],
    });
    if (!seguimiento) throw new NotFoundException(`Seguimiento #${id} no encontrado`);
    return seguimiento;
  }

  findByEnvio(envioId: number) {
    return this.seguimientoRepo.find({
      where: { envioId },
      relations: ['estado'],
      order: { fecha: 'ASC' },
    });
  }

  async update(id: number, dto: UpdateSeguimientoDto) {
    await this.findOne(id);
    await this.seguimientoRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const seguimiento = await this.findOne(id);
    return this.seguimientoRepo.remove(seguimiento);
  }
}
