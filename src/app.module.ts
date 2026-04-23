import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientesModule } from './clientes/clientes.module';
import { SucursalesModule } from './sucursales/sucursales.module';
import { TiposPaqueteModule } from './tipos-paquete/tipos-paquete.module';
import { EncomiendasModule } from './encomiendas/encomiendas.module';
import { EstadosEnvioModule } from './estados-envio/estados-envio.module';
import { EnviosModule } from './envios/envios.module';
import { SeguimientosModule } from './seguimientos/seguimientos.module';
import { PagosModule } from './pagos/pagos.module';
import { FacturasModule } from './facturas/facturas.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { EmpleadosModule } from './empleados/empleados.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'backend',
      autoLoadEntities: true,
      synchronize: false,
    }),
    ClientesModule,
    SucursalesModule,
    TiposPaqueteModule,
    EncomiendasModule,
    EstadosEnvioModule,
    EnviosModule,
    SeguimientosModule,
    PagosModule,
    FacturasModule,
    UsuariosModule,
    EmpleadosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
