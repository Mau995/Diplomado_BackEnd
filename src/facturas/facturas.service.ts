import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Factura } from './entities/factura.entity';
import { CreateFacturaDto } from './dto/create-factura.dto';
import { UpdateFacturaDto } from './dto/update-factura.dto';

@Injectable()
export class FacturasService {
  constructor(
    @InjectRepository(Factura)
    private readonly facturaRepo: Repository<Factura>,
  ) {}

  create(dto: CreateFacturaDto) {
    const factura = this.facturaRepo.create(dto);
    return this.facturaRepo.save(factura);
  }

  findAll() {
    return this.facturaRepo.find({ relations: ['pago'] });
  }

  async findOne(id: number) {
    const factura = await this.facturaRepo.findOne({
      where: { id },
      relations: ['pago'],
    });
    if (!factura) throw new NotFoundException(`Factura #${id} no encontrada`);
    return factura;
  }

  async update(id: number, dto: UpdateFacturaDto) {
    await this.findOne(id);
    await this.facturaRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const factura = await this.findOne(id);
    return this.facturaRepo.remove(factura);
  }
}
