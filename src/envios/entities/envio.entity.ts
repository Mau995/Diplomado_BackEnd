import { Entity, PrimaryGeneratedColumn, Column, OneToOne, ManyToOne, JoinColumn } from 'typeorm';
import { Encomienda } from '../../encomiendas/entities/encomienda.entity';
import { Sucursal } from '../../sucursales/entities/sucursal.entity';
import { EstadoEnvio } from '../../estados-envio/entities/estado-envio.entity';

@Entity('envio')
export class Envio {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'encomienda_id', nullable: true })
  encomiendaId: number;

  @OneToOne(() => Encomienda)
  @JoinColumn({ name: 'encomienda_id' })
  encomienda: Encomienda;

  @Column({ name: 'sucursal_origen_id', nullable: true })
  sucursalOrigenId: number;

  @ManyToOne(() => Sucursal)
  @JoinColumn({ name: 'sucursal_origen_id' })
  sucursalOrigen: Sucursal;

  @Column({ name: 'sucursal_destino_id', nullable: true })
  sucursalDestinoId: number;

  @ManyToOne(() => Sucursal)
  @JoinColumn({ name: 'sucursal_destino_id' })
  sucursalDestino: Sucursal;

  @Column({ name: 'fecha_envio', type: 'timestamp', nullable: true })
  fechaEnvio: Date;

  @Column({ name: 'fecha_estimada', type: 'timestamp', nullable: true })
  fechaEstimada: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  costo: number;

  @Column({ name: 'estado_id', nullable: true })
  estadoId: number;

  @ManyToOne(() => EstadoEnvio)
  @JoinColumn({ name: 'estado_id' })
  estado: EstadoEnvio;
}
