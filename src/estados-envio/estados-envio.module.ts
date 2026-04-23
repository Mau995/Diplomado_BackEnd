import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstadosEnvioService } from './estados-envio.service';
import { EstadosEnvioController } from './estados-envio.controller';
import { EstadoEnvio } from './entities/estado-envio.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EstadoEnvio])],
  controllers: [EstadosEnvioController],
  providers: [EstadosEnvioService],
  exports: [TypeOrmModule],
})
export class EstadosEnvioModule {}
