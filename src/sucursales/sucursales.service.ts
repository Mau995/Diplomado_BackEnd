import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sucursal } from './entities/sucursal.entity';
import { CreateSucursalDto } from './dto/create-sucursal.dto';
import { UpdateSucursalDto } from './dto/update-sucursal.dto';

@Injectable()
export class SucursalesService {
  constructor(
    @InjectRepository(Sucursal)
    private readonly sucursalRepo: Repository<Sucursal>,
  ) {}

  create(dto: CreateSucursalDto) {
    const sucursal = this.sucursalRepo.create(dto);
    return this.sucursalRepo.save(sucursal);
  }

  findAll() {
    return this.sucursalRepo.find();
  }

  async findOne(id: number) {
    const sucursal = await this.sucursalRepo.findOneBy({ id });
    if (!sucursal) throw new NotFoundException(`Sucursal #${id} no encontrada`);
    return sucursal;
  }

  async update(id: number, dto: UpdateSucursalDto) {
    await this.findOne(id);
    await this.sucursalRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const sucursal = await this.findOne(id);
    return this.sucursalRepo.remove(sucursal);
  }
}
