import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Encomienda } from './entities/encomienda.entity';
import { CreateEncomiendaDto } from './dto/create-encomienda.dto';
import { UpdateEncomiendaDto } from './dto/update-encomienda.dto';

@Injectable()
export class EncomiendasService {
  constructor(
    @InjectRepository(Encomienda)
    private readonly encomiendaRepo: Repository<Encomienda>,
  ) {}

  create(dto: CreateEncomiendaDto) {
    const encomienda = this.encomiendaRepo.create(dto);
    return this.encomiendaRepo.save(encomienda);
  }

  findAll() {
    return this.encomiendaRepo.find({
      relations: ['remitente', 'destinatario'],
    });
  }

  async findOne(id: number) {
    const encomienda = await this.encomiendaRepo.findOne({
      where: { id },
      relations: ['remitente', 'destinatario'],
    });
    if (!encomienda) throw new NotFoundException(`Encomienda #${id} no encontrada`);
    return encomienda;
  }

  async findByCodigo(codigo: string) {
    const encomienda = await this.encomiendaRepo.findOne({
      where: { codigo },
      relations: ['remitente', 'destinatario'],
    });
    if (!encomienda) throw new NotFoundException(`Encomienda con código ${codigo} no encontrada`);
    return encomienda;
  }

  async update(id: number, dto: UpdateEncomiendaDto) {
    await this.findOne(id);
    await this.encomiendaRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const encomienda = await this.findOne(id);
    return this.encomiendaRepo.remove(encomienda);
  }
}
