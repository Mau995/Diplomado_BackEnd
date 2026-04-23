import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TiposPaqueteService } from './tipos-paquete.service';
import { TiposPaqueteController } from './tipos-paquete.controller';
import { TipoPaquete } from './entities/tipo-paquete.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TipoPaquete])],
  controllers: [TiposPaqueteController],
  providers: [TiposPaqueteService],
  exports: [TypeOrmModule],
})
export class TiposPaqueteModule {}
