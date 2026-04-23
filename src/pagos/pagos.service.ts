import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pago } from './entities/pago.entity';
import { CreatePagoDto } from './dto/create-pago.dto';
import { UpdatePagoDto } from './dto/update-pago.dto';

@Injectable()
export class PagosService {
  constructor(
    @InjectRepository(Pago)
    private readonly pagoRepo: Repository<Pago>,
  ) {}

  create(dto: CreatePagoDto) {
    const pago = this.pagoRepo.create(dto);
    return this.pagoRepo.save(pago);
  }

  findAll() {
    return this.pagoRepo.find({ relations: ['envio'] });
  }

  async findOne(id: number) {
    const pago = await this.pagoRepo.findOne({
      where: { id },
      relations: ['envio'],
    });
    if (!pago) throw new NotFoundException(`Pago #${id} no encontrado`);
    return pago;
  }

  async update(id: number, dto: UpdatePagoDto) {
    await this.findOne(id);
    await this.pagoRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const pago = await this.findOne(id);
    return this.pagoRepo.remove(pago);
  }
}
