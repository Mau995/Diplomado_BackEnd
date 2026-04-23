import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EnviosService } from './envios.service';
import { EnviosController } from './envios.controller';
import { Envio } from './entities/envio.entity';
import { Entrega } from './entities/entrega.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Envio, Entrega])],
  controllers: [EnviosController],
  providers: [EnviosService],
  exports: [TypeOrmModule],
})
export class EnviosModule {}
