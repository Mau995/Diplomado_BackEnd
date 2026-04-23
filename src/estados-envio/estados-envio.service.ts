import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EstadoEnvio } from './entities/estado-envio.entity';
import { CreateEstadoEnvioDto } from './dto/create-estado-envio.dto';
import { UpdateEstadoEnvioDto } from './dto/update-estado-envio.dto';

@Injectable()
export class EstadosEnvioService {
  constructor(
    @InjectRepository(EstadoEnvio)
    private readonly estadoRepo: Repository<EstadoEnvio>,
  ) {}

  create(dto: CreateEstadoEnvioDto) {
    const estado = this.estadoRepo.create(dto);
    return this.estadoRepo.save(estado);
  }

  findAll() {
    return this.estadoRepo.find();
  }

  async findOne(id: number) {
    const estado = await this.estadoRepo.findOneBy({ id });
    if (!estado) throw new NotFoundException(`Estado #${id} no encontrado`);
    return estado;
  }

  async update(id: number, dto: UpdateEstadoEnvioDto) {
    await this.findOne(id);
    await this.estadoRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const estado = await this.findOne(id);
    return this.estadoRepo.remove(estado);
  }
}
