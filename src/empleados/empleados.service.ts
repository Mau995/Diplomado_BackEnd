import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Empleado } from './entities/empleado.entity';
import { CreateEmpleadoDto } from './dto/create-empleado.dto';
import { UpdateEmpleadoDto } from './dto/update-empleado.dto';

@Injectable()
export class EmpleadosService {
  constructor(
    @InjectRepository(Empleado)
    private readonly empleadoRepo: Repository<Empleado>,
  ) {}

  create(dto: CreateEmpleadoDto) {
    const empleado = this.empleadoRepo.create(dto);
    return this.empleadoRepo.save(empleado);
  }

  findAll() {
    return this.empleadoRepo.find({ relations: ['sucursal'] });
  }

  async findOne(id: number) {
    const empleado = await this.empleadoRepo.findOne({
      where: { id },
      relations: ['sucursal'],
    });
    if (!empleado) throw new NotFoundException(`Empleado #${id} no encontrado`);
    return empleado;
  }

  async update(id: number, dto: UpdateEmpleadoDto) {
    await this.findOne(id);
    await this.empleadoRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const empleado = await this.findOne(id);
    return this.empleadoRepo.remove(empleado);
  }
}
