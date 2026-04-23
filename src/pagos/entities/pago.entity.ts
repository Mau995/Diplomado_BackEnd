import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Envio } from '../../envios/entities/envio.entity';

@Entity('pago')
export class Pago {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'envio_id', nullable: true })
  envioId: number;

  @ManyToOne(() => Envio)
  @JoinColumn({ name: 'envio_id' })
  envio: Envio;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  monto: number;

  @Column({ length: 50, nullable: true })
  metodo: string;

  @CreateDateColumn()
  fecha: Date;
}
