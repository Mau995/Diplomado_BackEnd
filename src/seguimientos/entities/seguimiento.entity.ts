import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Envio } from '../../envios/entities/envio.entity';
import { EstadoEnvio } from '../../estados-envio/entities/estado-envio.entity';

@Entity('seguimiento')
export class Seguimiento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'envio_id', nullable: true })
  envioId: number;

  @ManyToOne(() => Envio, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'envio_id' })
  envio: Envio;

  @Column({ name: 'estado_id', nullable: true })
  estadoId: number;

  @ManyToOne(() => EstadoEnvio)
  @JoinColumn({ name: 'estado_id' })
  estado: EstadoEnvio;

  @Column({ type: 'text', nullable: true })
  ubicacion: string;

  @CreateDateColumn()
  fecha: Date;

  @Column({ type: 'text', nullable: true })
  observaciones: string;
}
