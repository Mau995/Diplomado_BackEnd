import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TipoPaquete } from './entities/tipo-paquete.entity';
import { CreateTipoPaqueteDto } from './dto/create-tipo-paquete.dto';
import { UpdateTipoPaqueteDto } from './dto/update-tipo-paquete.dto';

@Injectable()
export class TiposPaqueteService {
  constructor(
    @InjectRepository(TipoPaquete)
    private readonly tipoRepo: Repository<TipoPaquete>,
  ) {}

  create(dto: CreateTipoPaqueteDto) {
    const tipo = this.tipoRepo.create(dto);
    return this.tipoRepo.save(tipo);
  }

  findAll() {
    return this.tipoRepo.find();
  }

  async findOne(id: number) {
    const tipo = await this.tipoRepo.findOneBy({ id });
    if (!tipo) throw new NotFoundException(`Tipo de paquete #${id} no encontrado`);
    return tipo;
  }

  async update(id: number, dto: UpdateTipoPaqueteDto) {
    await this.findOne(id);
    await this.tipoRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const tipo = await this.findOne(id);
    return this.tipoRepo.remove(tipo);
  }
}
