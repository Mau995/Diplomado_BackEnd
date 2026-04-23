import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Envio } from './entities/envio.entity';
import { CreateEnvioDto } from './dto/create-envio.dto';
import { UpdateEnvioDto } from './dto/update-envio.dto';

@Injectable()
export class EnviosService {
  constructor(
    @InjectRepository(Envio)
    private readonly envioRepo: Repository<Envio>,
  ) {}

  create(dto: CreateEnvioDto) {
    const envio = this.envioRepo.create(dto);
    return this.envioRepo.save(envio);
  }

  findAll() {
    return this.envioRepo.find({
      relations: ['encomienda', 'sucursalOrigen', 'sucursalDestino', 'estado'],
    });
  }

  async findOne(id: number) {
    const envio = await this.envioRepo.findOne({
      where: { id },
      relations: ['encomienda', 'sucursalOrigen', 'sucursalDestino', 'estado'],
    });
    if (!envio) throw new NotFoundException(`Envío #${id} no encontrado`);
    return envio;
  }

  async update(id: number, dto: UpdateEnvioDto) {
    await this.findOne(id);
    await this.envioRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const envio = await this.findOne(id);
    return this.envioRepo.remove(envio);
  }
}
