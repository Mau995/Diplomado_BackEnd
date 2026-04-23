import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Cliente } from '../../clientes/entities/cliente.entity';

@Entity('encomienda')
export class Encomienda {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true })
  codigo: string;

  @Column({ name: 'remitente_id', nullable: true })
  remitenteId: number;

  @ManyToOne(() => Cliente)
  @JoinColumn({ name: 'remitente_id' })
  remitente: Cliente;

  @Column({ name: 'destinatario_id', nullable: true })
  destinatarioId: number;

  @ManyToOne(() => Cliente)
  @JoinColumn({ name: 'destinatario_id' })
  destinatario: Cliente;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  peso: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  volumen: number;

  @Column({ name: 'valor_declarado', type: 'decimal', precision: 10, scale: 2, nullable: true })
  valorDeclarado: number;

  @CreateDateColumn({ name: 'fecha_registro' })
  fechaRegistro: Date;
}
