import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { Encomienda } from './encomienda.entity';

@Entity('seguro')
export class Seguro {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'encomienda_id', nullable: true })
  encomiendaId: number;

  @OneToOne(() => Encomienda, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'encomienda_id' })
  encomienda: Encomienda;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  monto: number;

  @Column({ type: 'text', nullable: true })
  descripcion: string;
}
