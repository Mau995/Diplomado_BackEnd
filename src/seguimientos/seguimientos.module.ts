import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeguimientosService } from './seguimientos.service';
import { SeguimientosController } from './seguimientos.controller';
import { Seguimiento } from './entities/seguimiento.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Seguimiento])],
  controllers: [SeguimientosController],
  providers: [SeguimientosService],
  exports: [TypeOrmModule],
})
export class SeguimientosModule {}
