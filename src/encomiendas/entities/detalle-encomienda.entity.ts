import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Encomienda } from './encomienda.entity';
import { TipoPaquete } from '../../tipos-paquete/entities/tipo-paquete.entity';

@Entity('detalle_encomienda')
export class DetalleEncomienda {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'encomienda_id', nullable: true })
  encomiendaId: number;

  @ManyToOne(() => Encomienda, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'encomienda_id' })
  encomienda: Encomienda;

  @Column({ name: 'tipo_id', nullable: true })
  tipoId: number;

  @ManyToOne(() => TipoPaquete)
  @JoinColumn({ name: 'tipo_id' })
  tipo: TipoPaquete;

  @Column({ nullable: true })
  cantidad: number;

  @Column({ type: 'text', nullable: true })
  observaciones: string;
}
